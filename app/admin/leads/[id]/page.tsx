import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Mail, Phone, UserRound } from "lucide-react";
import { Notice } from "@/components/admin/Notice";
import { requireAdmin } from "@/lib/auth";
import { getLead } from "@/lib/db";
import {
  formatDateTime,
  LEAD_STATUS_LABELS,
  LEAD_STATUS_OPTIONS,
  serviceLabel,
} from "@/lib/format";
import { updateLeadAction } from "@/app/admin/actions";

export default async function AdminLeadPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ ok?: string | string[]; error?: string | string[] }>;
}) {
  await requireAdmin();
  const { id } = await params;
  const leadId = Number(id);
  if (!Number.isInteger(leadId) || leadId <= 0) notFound();
  const lead = getLead(leadId);
  if (!lead) notFound();

  const query = await searchParams;
  const ok = typeof query.ok === "string" ? query.ok : undefined;
  const error = typeof query.error === "string" ? query.error : undefined;

  return (
    <>
      <Link href="/admin/leads" className="text-link dashboard-back">
        <ArrowLeft aria-hidden="true" />
        Ко всем заявкам
      </Link>

      <div className="dashboard-heading">
        <div>
          <p className="eyebrow">Заявка {lead.public_id}</p>
          <h1>{lead.name}</h1>
          <p>Создана {formatDateTime(lead.created_at)} · источник: {lead.source}</p>
        </div>
        <span className={`status-badge status-badge--${lead.status}`}>{LEAD_STATUS_LABELS[lead.status]}</span>
      </div>

      <Notice ok={ok} error={error} />

      <div className="admin-lead-layout">
        <div className="admin-lead-main">
          <section className="panel">
            <h2>Контакт</h2>
            <div className="lead-contact-list">
              <div><Phone aria-hidden="true" /><span>{lead.contact}</span></div>
              {lead.company && <div><UserRound aria-hidden="true" /><span>{lead.company}</span></div>}
              {lead.user_id && (
                <div>
                  <Mail aria-hidden="true" />
                  <Link className="text-link" href={`/admin/clients/${lead.user_id}`}>
                    Профиль клиента: {lead.user_email} ({lead.user_name})
                  </Link>
                </div>
              )}
              <div><UserRound aria-hidden="true" /><span>Направление: {serviceLabel(lead.service)}</span></div>
            </div>
          </section>

          <section className="panel">
            <h2>Задача</h2>
            {lead.message ? (
              <p className="lead-message">{lead.message}</p>
            ) : (
              <p className="panel__lead">Клиент не описал задачу. Свяжитесь с ним, чтобы уточнить детали.</p>
            )}
          </section>

          <section className="panel">
            <h2>Ход работы</h2>
            <form className="panel-form" action={updateLeadAction}>
              <input type="hidden" name="leadId" value={lead.id} />
              <label className="field">
                <span>Статус</span>
                <select name="status" defaultValue={lead.status}>
                  {LEAD_STATUS_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                  ))}
                </select>
              </label>
              <label className="field">
                <span>Заметка для команды <em>— не видна клиенту</em></span>
                <textarea
                  name="adminNote"
                  rows={5}
                  defaultValue={lead.admin_note ?? ""}
                  placeholder="Договорились о созвоне, ждём ТЗ, отправили предложение…"
                />
              </label>
              <button className="btn btn--blue" type="submit">Сохранить изменения</button>
            </form>
          </section>
        </div>

        <aside className="admin-lead-aside">
          <section className="panel">
            <h2>Детали</h2>
            <dl className="profile-facts">
              <div><dt>Номер</dt><dd>{lead.public_id}</dd></div>
              <div><dt>Источник</dt><dd>{lead.source === "cabinet" ? "Личный кабинет" : lead.source === "contacts" ? "Страница контактов" : "Сайт / бриф"}</dd></div>
              <div><dt>Согласие</dt><dd>{lead.consent ? "Получено" : "Нет"}</dd></div>
              <div><dt>Создана</dt><dd>{formatDateTime(lead.created_at)}</dd></div>
              <div><dt>Обновлена</dt><dd>{formatDateTime(lead.updated_at)}</dd></div>
            </dl>
          </section>
          {lead.user_id && (
            <Link className="btn btn--lime" href={`/admin/clients/${lead.user_id}`}>Открыть клиента</Link>
          )}
        </aside>
      </div>
    </>
  );
}
