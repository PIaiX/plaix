"use server";

import { consumePasswordReset } from "@/lib/db";
import { getValidReset, setNewPassword } from "@/lib/auth";
import { cleanText, validatePassword } from "@/lib/validation";

export type ResetState = { error?: string; success?: boolean };

export async function resetPasswordAction(_previousState: ResetState, formData: FormData): Promise<ResetState> {
  const token = cleanText(formData.get("token"), 200);
  const password = cleanText(formData.get("password"), 200);
  const confirm = cleanText(formData.get("confirm"), 200);

  const record = token ? getValidReset(token) : null;
  if (!record) {
    return { error: "Ссылка недействительна или срок её действия истёк. Запросите новую у менеджера." };
  }

  const passwordError = validatePassword(password);
  if (passwordError) return { error: passwordError };
  if (password !== confirm) return { error: "Пароли не совпадают" };

  setNewPassword(record.user_id, password);
  consumePasswordReset(record.id);
  return { success: true };
}
