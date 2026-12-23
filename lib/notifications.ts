import dns from "node:dns/promises";
import nodemailer from "nodemailer";
import { SITE } from "@/lib/content";
import { serviceLabel } from "@/lib/format";
import { isEmail } from "@/lib/validation";

export type LeadNotificationData = {
  id: number;
  publicId: string;
  name: string;
  contact: string;
  company?: string | null;
  service: string;
  message?: string | null;
  source: string;
  createdAt: string;
};

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function oneLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").replace(/\s+/g, " ").trim();
}

function sourceLabel(source: string): string {
  if (source === "cabinet") return "Личный кабинет клиента";
  if (source === "contacts") return "Страница контактов";
  return "Сайт / бриф";
}

function fromAddress(from: string): string {
  const match = from.match(/<([^>]+)>/);
  return (match?.[1] || from).trim();
}

async function resolveMailHost(domain: string): Promise<string> {
  try {
    const records = await dns.resolveMx(domain);
    if (records.length > 0) {
      records.sort((a, b) => a.priority - b.priority);
      return records[0].exchange;
    }
  } catch (error) {
    console.warn("[lead-notify] MX lookup failed, falling back to domain", domain, error instanceof Error ? error.message : error);
  }
  return domain;
}

function buildMessage(lead: LeadNotificationData) {
  const adminUrl = `${SITE.url}/admin/leads/${lead.id}`;
  const lines = [
    "Новая заявка с сайта Plaix",
    "",
    `Номер: ${lead.publicId}`,
    `Направление: ${serviceLabel(lead.service)}`,
    `Имя: ${lead.name}`,
    `Контакт: ${lead.contact}`,
    lead.company ? `Компания: ${lead.company}` : null,
    `Источник: ${sourceLabel(lead.source)}`,
    `Создана: ${new Date(lead.createdAt).toLocaleString("ru-RU", { timeZone: "Europe/Moscow" })} (МСК)`,
    "",
    "Сообщение:",
    lead.message || "— клиент не оставил описание задачи —",
    "",
    `Открыть в админке: ${adminUrl}`,
  ].filter((line): line is string => line !== null);
  const text = lines.join("\n");

  const rows: Array<[string, string]> = [
    ["Номер", lead.publicId],
    ["Направление", serviceLabel(lead.service)],
    ["Имя", lead.name],
    ["Контакт", lead.contact],
  ];
  if (lead.company) rows.push(["Компания", lead.company]);
  rows.push(["Источник", sourceLabel(lead.source)]);
  rows.push([
    "Создана",
    new Date(lead.createdAt).toLocaleString("ru-RU", { timeZone: "Europe/Moscow" }),
  ]);

  const html = `
    <div style="background:#111111;padding:28px;font-family:Arial,Helvetica,sans-serif;color:#f5f5f5">
      <div style="max-width:620px;margin:0 auto;background:#181a1f;border:1px solid #2c3039;border-radius:18px;padding:28px">
        <p style="margin:0 0 6px;color:#cfff83;font-size:12px;letter-spacing:.04em">PLAIX · НОВАЯ ЗАЯВКА</p>
        <h1 style="margin:0 0 20px;font-size:26px;line-height:1.2;color:#ffffff">${escapeHtml(oneLine(lead.name))}</h1>
        <table style="width:100%;border-collapse:collapse;font-size:14px;line-height:1.5">
          ${rows
            .map(
              ([label, value]) =>
                `<tr><td style="padding:7px 14px 7px 0;color:#98a3b5;white-space:nowrap;vertical-align:top">${escapeHtml(label)}</td><td style="padding:7px 0;color:#ffffff;vertical-align:top">${escapeHtml(value)}</td></tr>`,
            )
            .join("")}
        </table>
        <div style="margin-top:18px;padding:16px 18px;background:#111318;border:1px solid #2a2f39;border-radius:12px;font-size:15px;line-height:1.6;white-space:pre-wrap;color:#e1e6ef">${escapeHtml(lead.message || "Клиент не оставил описание задачи")}</div>
        <p style="margin:22px 0 0"><a href="${adminUrl}" style="display:inline-block;padding:11px 18px;border-radius:999px;background:#cfff83;color:#111111;text-decoration:none;font-weight:bold">Открыть заявку в админке</a></p>
      </div>
    </div>`;

  return { text, html, adminUrl };
}

async function sendEmail(lead: LeadNotificationData): Promise<string> {
  const to = process.env.PLAIX_NOTIFY_EMAIL?.trim() || SITE.email;
  const from = process.env.PLAIX_MAIL_FROM?.trim() || `Plaix <${SITE.email}>`;
  const configuredHost = process.env.PLAIX_SMTP_HOST?.trim();
  const domain = to.split("@")[1] || "plaix.ru";
  const host = configuredHost || (await resolveMailHost(domain));
  const port = Number(process.env.PLAIX_SMTP_PORT || (configuredHost ? 587 : 25));
  const secure = process.env.PLAIX_SMTP_SECURE === "true" || port === 465;
  const user = process.env.PLAIX_SMTP_USER?.trim();
  const pass = process.env.PLAIX_SMTP_PASSWORD || "";

  const transport = nodemailer.createTransport({
    host,
    port,
    secure,
    name: process.env.PLAIX_MAIL_HELO || "plaix.ru",
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 20000,
    ...(user ? { auth: { user, pass } } : {}),
  });

  const { text, html } = buildMessage(lead);
  try {
    const info = await transport.sendMail({
      from,
      to,
      replyTo: isEmail(lead.contact) ? lead.contact : undefined,
      subject: `Новая заявка: ${serviceLabel(lead.service)} — ${oneLine(lead.name)} (${lead.publicId})`,
      text,
      html,
    });
    const accepted = (info.accepted || []).join(", ");
    const rejected = (info.rejected || []).join(", ");
    if (!info.accepted?.length) {
      throw new Error(`SMTP rejected the message: ${rejected || info.response || "no details"}`);
    }
    console.log(`[lead-notify] email accepted for ${lead.publicId}: ${accepted}; response=${info.response}`);
    return info.messageId;
  } finally {
    transport.close();
  }
}

async function sendTelegram(lead: LeadNotificationData): Promise<string | null> {
  const token = process.env.PLAIX_TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.PLAIX_TELEGRAM_CHAT_ID?.trim();
  if (!token || !chatId) return null;

  const text = [
    "#заявка_plaix",
    `Номер: ${lead.publicId}`,
    `Направление: ${serviceLabel(lead.service)}`,
    `Имя: ${lead.name}`,
    `Контакт: ${lead.contact}`,
    lead.company ? `Компания: ${lead.company}` : null,
    lead.message ? `Задача: ${lead.message}` : null,
    `Источник: ${sourceLabel(lead.source)}`,
    `Админка: ${SITE.url}/admin/leads/${lead.id}`,
  ]
    .filter((line): line is string => Boolean(line))
    .join("\n");

  const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text, disable_web_page_preview: true }),
    signal: AbortSignal.timeout(8000),
  });
  const result = (await response.json().catch(() => ({}))) as { ok?: boolean; description?: string; result?: { message_id?: number } };
  if (!response.ok || !result.ok) {
    throw new Error(`Telegram API error: ${result.description || response.status}`);
  }
  console.log(`[lead-notify] telegram sent for ${lead.publicId}: message_id=${result.result?.message_id ?? "?"}`);
  return "telegram";
}

/**
 * Fire-and-forget notification for a lead saved to the database.
 * Never throws: the lead is already stored and visible in /admin/leads.
 */
export async function notifyNewLead(lead: LeadNotificationData): Promise<void> {
  if (process.env.PLAIX_NOTIFICATIONS_DISABLED === "true") {
    console.log(`[lead-notify] notifications disabled; lead ${lead.publicId} saved only in admin`);
    return;
  }

  const channels: Array<Promise<string | null>> = [sendEmail(lead), sendTelegram(lead)];
  const results = await Promise.allSettled(channels);
  const names = ["email", "telegram"];
  results.forEach((result, index) => {
    if (result.status === "rejected") {
      console.error(`[lead-notify] ${names[index]} failed for ${lead.publicId}:`, result.reason instanceof Error ? result.reason.message : result.reason);
    }
  });
}
