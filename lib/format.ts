import type { LeadStatus } from "@/lib/db";

export const LEAD_STATUS_OPTIONS: Array<{ value: LeadStatus; label: string }> = [
  { value: "new", label: "Новая" },
  { value: "in_progress", label: "В работе" },
  { value: "qualified", label: "Квалифицирована" },
  { value: "won", label: "Клиент" },
  { value: "closed", label: "Закрыта" },
];

export const LEAD_STATUS_LABELS: Record<LeadStatus, string> = {
  new: "Новая",
  in_progress: "В работе",
  qualified: "Квалифицирована",
  won: "Клиент",
  closed: "Закрыта",
};

export const STAGE_OPTIONS = [
  "Погружение",
  "Проектирование",
  "Дизайн",
  "Разработка",
  "Запуск и развитие",
];

export const PROJECT_STATUS_LABELS: Record<string, string> = {
  active: "В работе",
  paused: "На паузе",
  done: "Завершён",
};

export function formatDate(dateIso: string, options?: { short?: boolean }): string {
  const date = new Date(dateIso);
  if (Number.isNaN(date.getTime())) return dateIso;
  if (options?.short) {
    return new Intl.DateTimeFormat("ru-RU", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    }).format(date);
  }
  return new Intl.DateTimeFormat("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export function formatDateTime(dateIso: string): string {
  const date = new Date(dateIso);
  if (Number.isNaN(date.getTime())) return dateIso;
  return new Intl.DateTimeFormat("ru-RU", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export function formatDateInput(dateIso: string | null | undefined): string {
  if (!dateIso) return "";
  return dateIso.slice(0, 10);
}

export function isLeadStatus(value: string): value is LeadStatus {
  return LEAD_STATUS_OPTIONS.some((option) => option.value === value);
}

export function serviceLabel(slug: string): string {
  const labels: Record<string, string> = {
    web: "Web-разработка",
    mobile: "Мобильные приложения",
    b2b: "B2B-продукты",
    design: "Дизайн и UX",
    growth: "Продвижение",
    subcontract: "IT-субподряд",
    "": "Не выбрано",
  };
  return labels[slug] ?? slug;
}
