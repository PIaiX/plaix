"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { after } from "next/server";
import { createLead } from "@/lib/db";
import { notifyNewLead } from "@/lib/notifications";
import { checkRateLimit } from "@/lib/rate-limit";
import { cleanText, validateLead, type FieldErrors } from "@/lib/validation";

export type LeadFormState = {
  status: "idle" | "error" | "success";
  message?: string;
  errors?: FieldErrors;
  leadId?: string;
};

const ALLOWED_SOURCES = new Set(["website", "contacts"]);

export async function submitLead(
  _previousState: LeadFormState,
  formData: FormData,
): Promise<LeadFormState> {
  // Honeypot: real visitors never see or fill this field.
  if (cleanText(formData.get("website"), 200)) {
    return { status: "success", leadId: "PLX-OK" };
  }

  const requestHeaders = await headers();
  const forwarded = requestHeaders.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() || requestHeaders.get("x-real-ip") || "unknown";
  const rate = checkRateLimit(`lead:${ip}`, 8, 10 * 60 * 1000);
  if (!rate.allowed) {
    return {
      status: "error",
      message: `Слишком много заявок подряд. Попробуйте ещё раз через ${Math.ceil(rate.retryAfterSeconds / 60)} мин. или напишите нам в Telegram.`,
    };
  }

  const input = {
    service: cleanText(formData.get("service"), 40),
    name: cleanText(formData.get("name"), 120),
    contact: cleanText(formData.get("contact"), 200),
    company: cleanText(formData.get("company"), 160),
    message: cleanText(formData.get("message"), 4200),
    consent: formData.get("consent") === "on" || formData.get("consent") === "true",
  };

  const { errors, ok } = validateLead(input);
  if (!input.service) errors.service = "Выберите направление";
  if (!ok || Object.keys(errors).length > 0) {
    return { status: "error", message: "Проверьте выделенные поля", errors };
  }

  const rawSource = cleanText(formData.get("source"), 30);
  const source = ALLOWED_SOURCES.has(rawSource) ? rawSource : "website";

  try {
    const lead = createLead({
      service: input.service,
      name: input.name,
      contact: input.contact,
      company: input.company,
      message: input.message,
      source,
      consent: input.consent,
    });
    revalidatePath("/admin/leads");
    after(async () => {
      await notifyNewLead({
        id: lead.id,
        publicId: lead.publicId,
        name: input.name,
        contact: input.contact,
        company: input.company || null,
        service: input.service,
        message: input.message || null,
        source,
        createdAt: new Date().toISOString(),
      });
    });
    return {
      status: "success",
      leadId: lead.publicId,
      message: "Заявка отправлена. Спасибо!",
    };
  } catch (error) {
    console.error("Failed to create lead", error);
    return {
      status: "error",
      message: "Не удалось сохранить заявку. Попробуйте ещё раз или напишите нам в Telegram.",
    };
  }
}
