"use server";

import { revalidatePath } from "next/cache";
import { after } from "next/server";
import { requireUser } from "@/lib/auth";
import { createLead } from "@/lib/db";
import { notifyNewLead } from "@/lib/notifications";
import { cleanText, isContact, SERVICE_SLUGS } from "@/lib/validation";

export type RequestFormState = { error?: string; successId?: string; success?: boolean };

export async function createRequestAction(
  _previousState: RequestFormState,
  formData: FormData,
): Promise<RequestFormState> {
  const user = await requireUser();
  const service = cleanText(formData.get("service"), 40);
  const message = cleanText(formData.get("message"), 4200);
  const contact = cleanText(formData.get("contact"), 200) || user.email;

  if (!SERVICE_SLUGS.includes(service)) return { error: "Выберите направление" };
  if (message.length < 10) return { error: "Опишите задачу хотя бы в двух предложениях" };
  if (!isContact(contact)) return { error: "Проверьте контакт для ответа" };
  if (formData.get("consent") !== "on") return { error: "Нужно согласие на обработку данных" };

  try {
    const lead = createLead({
      userId: user.id,
      service,
      name: user.name,
      contact,
      message,
      source: "cabinet",
      consent: true,
    });
    revalidatePath("/cabinet");
    revalidatePath("/cabinet/requests");
    revalidatePath("/admin/leads");
    after(async () => {
      await notifyNewLead({
        id: lead.id,
        publicId: lead.publicId,
        name: user.name,
        contact,
        service,
        message,
        source: "cabinet",
        createdAt: new Date().toISOString(),
      });
    });
    return { success: true, successId: lead.publicId };
  } catch (error) {
    console.error("Failed to create cabinet request", error);
    return { error: "Не удалось сохранить заявку. Попробуйте ещё раз." };
  }
}
