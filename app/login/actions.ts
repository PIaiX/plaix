"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { startSession, verifyCredentials } from "@/lib/auth";
import { checkRateLimit, clearRateLimit } from "@/lib/rate-limit";
import { cleanText } from "@/lib/validation";

export type LoginState = { error?: string };

export async function loginAction(_previousState: LoginState, formData: FormData): Promise<LoginState> {
  const email = cleanText(formData.get("email"), 180).toLowerCase();
  const password = cleanText(formData.get("password"), 200);

  if (!email || !password) {
    return { error: "Введите email и пароль" };
  }

  const requestHeaders = await headers();
  const forwarded = requestHeaders.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() || requestHeaders.get("x-real-ip") || "unknown";
  const key = `login:${ip}:${email}`;
  const limit = checkRateLimit(key, 8, 15 * 60 * 1000);
  if (!limit.allowed) {
    return {
      error: `Слишком много попыток входа. Попробуйте снова через ${Math.ceil(limit.retryAfterSeconds / 60)} мин.`,
    };
  }

  const user = verifyCredentials(email, password);
  if (!user) {
    return { error: "Неверный email или пароль" };
  }

  await startSession(user.id);
  clearRateLimit(key);
  redirect(user.role === "admin" ? "/admin" : "/cabinet");
}
