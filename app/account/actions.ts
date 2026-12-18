"use server";

import { revalidatePath } from "next/cache";
import {
  setNewPassword,
  startSession,
  requireUser,
} from "@/lib/auth";
import { updateUserName } from "@/lib/db";
import { verifyPassword } from "@/lib/password";
import { cleanText, validatePassword } from "@/lib/validation";

export type ProfileState = { error?: string; success?: string };

export async function updateNameAction(
  _previousState: ProfileState,
  formData: FormData,
): Promise<ProfileState> {
  const user = await requireUser();
  const name = cleanText(formData.get("name"), 120);
  if (name.length < 2) return { error: "Укажите имя — минимум 2 символа" };
  updateUserName(user.id, name);
  revalidatePath("/cabinet", "layout");
  revalidatePath("/admin", "layout");
  return { success: "Имя обновлено" };
}

export async function changePasswordAction(
  _previousState: ProfileState,
  formData: FormData,
): Promise<ProfileState> {
  const user = await requireUser();
  const current = cleanText(formData.get("current"), 200);
  const password = cleanText(formData.get("password"), 200);
  const confirm = cleanText(formData.get("confirm"), 200);

  if (!current || !verifyPassword(current, user.password_hash)) {
    return { error: "Текущий пароль указан неверно" };
  }
  const passwordError = validatePassword(password);
  if (passwordError) return { error: passwordError };
  if (password === current) return { error: "Новый пароль должен отличаться от текущего" };
  if (password !== confirm) return { error: "Новые пароли не совпадают" };

  setNewPassword(user.id, password);
  await startSession(user.id);
  revalidatePath("/cabinet", "layout");
  revalidatePath("/admin", "layout");
  return { success: "Пароль изменён. Остальные сессии завершены." };
}
