import { services } from "@/lib/content";

export const SERVICE_SLUGS = services.map((service) => service.slug);

export type FieldErrors = Record<string, string>;

export type LeadInput = {
  service: string;
  name: string;
  contact: string;
  company: string;
  message: string;
  consent: boolean;
};

export function cleanText(value: FormDataEntryValue | null | undefined, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/\r\n/g, "\n").trim().slice(0, max);
}

export function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(value.trim());
}

export function isPhone(value: string): boolean {
  return /^[+\d][\d\s()\-]{8,}$/.test(value.trim());
}

export function isContact(value: string): boolean {
  return isEmail(value) || isPhone(value);
}

export function validateLead(input: LeadInput): { errors: FieldErrors; ok: boolean } {
  const errors: FieldErrors = {};

  if (input.service && !SERVICE_SLUGS.includes(input.service)) {
    errors.service = "Выберите направление из списка";
  }
  if (input.name.length < 2) {
    errors.name = "Укажите имя — минимум 2 символа";
  } else if (input.name.length > 100) {
    errors.name = "Имя слишком длинное";
  }
  if (!input.contact) {
    errors.contact = "Оставьте телефон или email для ответа";
  } else if (input.contact.length > 180 || !isContact(input.contact)) {
    errors.contact = "Проверьте телефон или email";
  }
  if (input.company.length > 150) {
    errors.company = "Название компании слишком длинное";
  }
  if (input.message.length > 4000) {
    errors.message = "Сократите описание до 4000 символов";
  }
  if (!input.consent) {
    errors.consent = "Нужно согласие на обработку данных";
  }

  return { errors, ok: Object.keys(errors).length === 0 };
}

export function validatePassword(password: string): string | null {
  if (password.length < 8) return "Пароль должен содержать минимум 8 символов";
  if (password.length > 128) return "Пароль слишком длинный";
  if (!/[a-zA-Zа-яА-Я]/.test(password) || !/\d/.test(password)) {
    return "Добавьте в пароль хотя бы одну букву и одну цифру";
  }
  return null;
}
