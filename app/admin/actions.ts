"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin, createResetLinkToken } from "@/lib/auth";
import {
  createDocument,
  createMilestone,
  createProject,
  createUser,
  deleteDocument,
  deleteMilestone,
  findUserById,
  getProject,
  toggleMilestone,
  updateLead,
  updateProject,
} from "@/lib/db";
import {
  isLeadStatus,
  STAGE_OPTIONS,
} from "@/lib/format";
import { hashPassword, generateTempPassword } from "@/lib/password";
import {
  cleanText,
  isEmail,
  validatePassword,
} from "@/lib/validation";

export type CreateClientState = {
  error?: string;
  success?: boolean;
  email?: string;
  tempPassword?: string;
};

export type ResetLinkState = { error?: string; url?: string };

function withMessage(path: string, key: "ok" | "error", message: string): string {
  return `${path}?${key}=${encodeURIComponent(message)}`;
}

function parseId(value: FormDataEntryValue | null): number | null {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}

function isHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export async function createClientAction(
  _previousState: CreateClientState,
  formData: FormData,
): Promise<CreateClientState> {
  await requireAdmin();
  const name = cleanText(formData.get("name"), 120);
  const email = cleanText(formData.get("email"), 180).toLowerCase();
  const requestedPassword = cleanText(formData.get("password"), 200);

  if (name.length < 2) return { error: "Укажите имя клиента" };
  if (!isEmail(email)) return { error: "Укажите корректный email" };
  if (requestedPassword) {
    const passwordError = validatePassword(requestedPassword);
    if (passwordError) return { error: passwordError };
  }

  const tempPassword = requestedPassword || generateTempPassword(14);
  try {
    createUser({
      email,
      name,
      passwordHash: hashPassword(tempPassword),
      role: "client",
    });
    revalidatePath("/admin/clients");
    revalidatePath("/admin");
    return { success: true, email, tempPassword };
  } catch (error) {
    console.error("Failed to create client", error);
    return { error: "Не удалось создать клиента. Возможно, такой email уже используется." };
  }
}

export async function createPasswordResetLinkAction(
  _previousState: ResetLinkState,
  formData: FormData,
): Promise<ResetLinkState> {
  await requireAdmin();
  const userId = parseId(formData.get("userId"));
  if (!userId) return { error: "Клиент не найден" };
  const user = findUserById(userId);
  if (!user) return { error: "Клиент не найден" };

  const { token } = createResetLinkToken(userId);
  const base = (process.env.PLAIX_PUBLIC_URL || "https://plaix.ru").replace(/\/$/, "");
  return { url: `${base}/reset-password?token=${token}` };
}

export async function createProjectAction(formData: FormData): Promise<void> {
  await requireAdmin();
  const userId = parseId(formData.get("userId"));
  if (!userId) redirect(withMessage("/admin/clients", "error", "Клиент не найден"));
  const user = findUserById(userId);
  if (!user || user.role !== "client") {
    redirect(withMessage("/admin/clients", "error", "Клиент не найден"));
  }

  const back = `/admin/clients/${userId}`;
  const name = cleanText(formData.get("name"), 160);
  if (name.length < 2) redirect(withMessage(back, "error", "Укажите название проекта"));
  const progressRaw = Number(cleanText(formData.get("progress"), 5) || "0");
  const progress = Number.isFinite(progressRaw) ? Math.max(0, Math.min(100, progressRaw)) : 0;

  const projectId = createProject({
    userId,
    name,
    summary: cleanText(formData.get("summary"), 1000),
    stage: cleanText(formData.get("stage"), 80) || STAGE_OPTIONS[0],
    progress,
    nextStep: cleanText(formData.get("nextStep"), 500),
    managerName: cleanText(formData.get("managerName"), 120),
    managerContact: cleanText(formData.get("managerContact"), 200),
  });
  revalidatePath("/admin");
  revalidatePath("/admin/projects");
  revalidatePath("/cabinet", "layout");
  redirect(withMessage(`/admin/projects/${projectId}`, "ok", "Проект создан"));
}

export async function updateProjectAction(formData: FormData): Promise<void> {
  await requireAdmin();
  const projectId = parseId(formData.get("projectId"));
  if (!projectId) redirect(withMessage("/admin/projects", "error", "Проект не найден"));
  if (!getProject(projectId)) {
    redirect(withMessage("/admin/projects", "error", "Проект не найден"));
  }

  const back = `/admin/projects/${projectId}`;
  const name = cleanText(formData.get("name"), 160);
  if (name.length < 2) redirect(withMessage(back, "error", "Укажите название проекта"));
  const progressRaw = Number(cleanText(formData.get("progress"), 5) || "0");
  if (!Number.isFinite(progressRaw)) redirect(withMessage(back, "error", "Прогресс должен быть числом от 0 до 100"));
  const status = cleanText(formData.get("status"), 20);
  if (!["active", "paused", "done"].includes(status)) {
    redirect(withMessage(back, "error", "Некорректный статус проекта"));
  }

  updateProject(projectId, {
    name,
    summary: cleanText(formData.get("summary"), 1000),
    stage: cleanText(formData.get("stage"), 80) || STAGE_OPTIONS[0],
    progress: Math.max(0, Math.min(100, progressRaw)),
    nextStep: cleanText(formData.get("nextStep"), 500),
    managerName: cleanText(formData.get("managerName"), 120),
    managerContact: cleanText(formData.get("managerContact"), 200),
    status: status as "active" | "paused" | "done",
  });
  revalidatePath("/admin/projects");
  revalidatePath(`/admin/projects/${projectId}`);
  revalidatePath("/cabinet", "layout");
  redirect(withMessage(back, "ok", "Проект обновлён"));
}

export async function addMilestoneAction(formData: FormData): Promise<void> {
  await requireAdmin();
  const projectId = parseId(formData.get("projectId"));
  if (!projectId) redirect(withMessage("/admin/projects", "error", "Проект не найден"));
  const back = `/admin/projects/${projectId}`;
  const title = cleanText(formData.get("title"), 200);
  if (title.length < 2) redirect(withMessage(back, "error", "Укажите название этапа"));
  if (!getProject(projectId)) redirect(withMessage(back, "error", "Проект не найден"));
  const dueDate = cleanText(formData.get("dueDate"), 10);
  createMilestone(projectId, title, /^\d{4}-\d{2}-\d{2}$/.test(dueDate) ? dueDate : undefined);
  revalidatePath(back);
  revalidatePath("/cabinet", "layout");
  redirect(withMessage(back, "ok", "Этап добавлен"));
}

export async function toggleMilestoneAction(formData: FormData): Promise<void> {
  await requireAdmin();
  const projectId = parseId(formData.get("projectId"));
  const milestoneId = parseId(formData.get("milestoneId"));
  if (!projectId || !milestoneId) redirect(withMessage("/admin/projects", "error", "Этап не найден"));
  toggleMilestone(milestoneId, projectId);
  revalidatePath(`/admin/projects/${projectId}`);
  revalidatePath("/cabinet", "layout");
  redirect(`/admin/projects/${projectId}`);
}

export async function removeMilestoneAction(formData: FormData): Promise<void> {
  await requireAdmin();
  const projectId = parseId(formData.get("projectId"));
  const milestoneId = parseId(formData.get("milestoneId"));
  if (!projectId || !milestoneId) redirect(withMessage("/admin/projects", "error", "Этап не найден"));
  deleteMilestone(milestoneId, projectId);
  revalidatePath(`/admin/projects/${projectId}`);
  revalidatePath("/cabinet", "layout");
  redirect(withMessage(`/admin/projects/${projectId}`, "ok", "Этап удалён"));
}

export async function addDocumentAction(formData: FormData): Promise<void> {
  await requireAdmin();
  const projectId = parseId(formData.get("projectId"));
  if (!projectId) redirect(withMessage("/admin/projects", "error", "Проект не найден"));
  const back = `/admin/projects/${projectId}`;
  if (!getProject(projectId)) redirect(withMessage(back, "error", "Проект не найден"));
  const title = cleanText(formData.get("title"), 200);
  const url = cleanText(formData.get("url"), 1000);
  const note = cleanText(formData.get("note"), 500);
  if (title.length < 2) redirect(withMessage(back, "error", "Укажите название документа"));
  if (url && !isHttpUrl(url)) redirect(withMessage(back, "error", "Ссылка должна начинаться с http:// или https://"));
  createDocument(projectId, title, url, note);
  revalidatePath(back);
  revalidatePath("/cabinet", "layout");
  redirect(withMessage(back, "ok", "Документ добавлен"));
}

export async function removeDocumentAction(formData: FormData): Promise<void> {
  await requireAdmin();
  const projectId = parseId(formData.get("projectId"));
  const documentId = parseId(formData.get("documentId"));
  if (!projectId || !documentId) redirect(withMessage("/admin/projects", "error", "Документ не найден"));
  deleteDocument(documentId, projectId);
  revalidatePath(`/admin/projects/${projectId}`);
  revalidatePath("/cabinet", "layout");
  redirect(withMessage(`/admin/projects/${projectId}`, "ok", "Документ удалён"));
}

export async function updateLeadAction(formData: FormData): Promise<void> {
  await requireAdmin();
  const leadId = parseId(formData.get("leadId"));
  if (!leadId) redirect(withMessage("/admin/leads", "error", "Заявка не найдена"));
  const back = `/admin/leads/${leadId}`;
  const status = cleanText(formData.get("status"), 30);
  if (!isLeadStatus(status)) redirect(withMessage(back, "error", "Некорректный статус заявки"));
  const note = cleanText(formData.get("adminNote"), 3000);
  updateLead(leadId, status, note);
  revalidatePath("/admin/leads");
  revalidatePath(back);
  revalidatePath("/admin");
  redirect(withMessage(back, "ok", "Заявка обновлена"));
}
