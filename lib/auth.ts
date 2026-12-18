import { createHash, randomBytes } from "node:crypto";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  createPasswordReset,
  createSession,
  deleteSession,
  deleteSessionsForUser,
  findPasswordReset,
  findSessionUser,
  findUserByEmail,
  updateUserPassword,
  type UserRow,
} from "@/lib/db";
import { hashPassword, verifyPassword } from "@/lib/password";

export const SESSION_COOKIE = "plaix_session";
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;
export const RESET_TTL_MS = 2 * 60 * 60 * 1000;

function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

function secureCookies(): boolean {
  if (process.env.PLAIX_COOKIE_SECURE === "false") return false;
  return process.env.NODE_ENV === "production";
}

export function verifyCredentials(email: string, password: string): UserRow | null {
  const user = findUserByEmail(email);
  if (!user) {
    // Keep a comparable cost for unknown emails to reduce account enumeration timing differences.
    verifyPassword(password, "scrypt$00$00");
    return null;
  }
  return verifyPassword(password, user.password_hash) ? user : null;
}

export async function startSession(userId: number): Promise<void> {
  const token = randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + SESSION_TTL_MS);
  createSession(userId, hashToken(token), expiresAt.toISOString());
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: secureCookies(),
    path: "/",
    expires: expiresAt,
  });
}

export async function endSession(): Promise<void> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (token) deleteSession(hashToken(token));
  cookieStore.set(SESSION_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: secureCookies(),
    path: "/",
    maxAge: 0,
  });
}

export const getSessionUser = cache(async (): Promise<UserRow | null> => {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  const user = findSessionUser(hashToken(token));
  return user ?? null;
});

export async function requireUser(): Promise<UserRow> {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  return user;
}

export async function requireAdmin(): Promise<UserRow> {
  const user = await requireUser();
  if (user.role !== "admin") redirect("/cabinet");
  return user;
}

export function createResetLinkToken(userId: number): { token: string; expiresAt: string } {
  const token = randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + RESET_TTL_MS).toISOString();
  createPasswordReset(userId, hashToken(token), expiresAt);
  return { token, expiresAt };
}

export function getValidReset(token: string) {
  const record = findPasswordReset(hashToken(token));
  if (!record || record.used_at) return null;
  if (new Date(record.expires_at).getTime() <= Date.now()) return null;
  return record;
}

export function setNewPassword(userId: number, password: string) {
  updateUserPassword(userId, hashPassword(password));
  deleteSessionsForUser(userId);
}
