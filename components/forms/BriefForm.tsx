"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Loader2,
  LockKeyhole,
  Send,
} from "lucide-react";
import { submitLead, type LeadFormState } from "@/app/brief/actions";
import { services, SITE } from "@/lib/content";

const initialState: LeadFormState = { status: "idle" };
const SERVICE_OPTIONS = services.map(({ slug, title }) => ({ slug, title }));

export function BriefForm({
  initialService = "",
  source = "website",
}: {
  initialService?: string;
  source?: "website" | "contacts";
}) {
  const [step, setStep] = useState(1);
  const [service, setService] = useState(
    SERVICE_OPTIONS.some((option) => option.slug === initialService) ? initialService : "",
  );
  const [serviceError, setServiceError] = useState("");
  const [state, formAction, pending] = useActionState(submitLead, initialState);
  const selected = SERVICE_OPTIONS.find((option) => option.slug === service);
  const errors = state.errors ?? {};

  if (state.status === "success") {
    return (
      <div className="form-card form-success" role="status">
        <span className="form-success__icon"><CheckCircle2 aria-hidden="true" /></span>
        <p className="eyebrow">Заявка отправлена</p>
        <h2>Спасибо! Уже смотрим вашу задачу</h2>
        <p>
          Заявка сохранена. Мы вернёмся с ответом в рабочее время. Если хотите ускорить
          разговор — напишите нам в Telegram или позвоните.
        </p>
        {state.leadId && state.leadId !== "PLX-OK" && (
          <p className="form-success__id">Номер обращения: <strong>{state.leadId}</strong></p>
        )}
        <div className="form-success__actions">
          <Link className="btn btn--lime" href="/">На главную</Link>
          <a className="btn btn--ghost" href={SITE.telegram} target="_blank" rel="noopener noreferrer">
            Написать в Telegram
          </a>
        </div>
      </div>
    );
  }

  const goNext = () => {
    if (!service) {
      setServiceError("Выберите направление — это поможет быстрее передать задачу нужному специалисту");
      return;
    }
    setServiceError("");
    setStep(2);
  };

  return (
    <div className="form-card">
      <div className="form-progress" aria-label={`Шаг ${step} из 2`}>
        <div className="form-progress__labels">
          <span className={step === 1 ? "is-active" : ""}>1. Направление</span>
          <span className={step === 2 ? "is-active" : ""}>2. Контакты и задача</span>
        </div>
        <div className="form-progress__bar"><i style={{ width: `${step * 50}%` }} /></div>
      </div>

      <form action={formAction} noValidate>
        <input type="hidden" name="service" value={service} />
        <input type="hidden" name="source" value={source} />
        <div className="form-honeypot" aria-hidden="true">
          <label>
            Не заполняйте это поле
            <input type="text" name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        {step === 1 ? (
          <>
            <div className="form-heading">
              <p className="eyebrow">Шаг 1 из 2</p>
              <h2>С чего начнём?</h2>
              <p>Выберите направление. Если сомневаетесь — подойдёт «Web-разработка» или «IT-субподряд».</p>
            </div>

            <fieldset className="form-services">
              <legend className="sr-only">Направление проекта</legend>
              {SERVICE_OPTIONS.map((option) => (
                <label
                  key={option.slug}
                  className={`form-service ${service === option.slug ? "is-selected" : ""}`}
                >
                  <input
                    type="radio"
                    name="service-choice"
                    value={option.slug}
                    checked={service === option.slug}
                    onChange={() => {
                      setService(option.slug);
                      setServiceError("");
                    }}
                  />
                  <span className="form-service__radio" aria-hidden="true" />
                  <span>{option.title}</span>
                </label>
              ))}
            </fieldset>
            {serviceError && <p className="form-error" role="alert">{serviceError}</p>}

            <div className="form-actions">
              <span className="form-hint">Без обязательств и звонков-автоответчиков</span>
              <button type="button" className="btn btn--blue" onClick={goNext}>
                Продолжить
                <ArrowRight aria-hidden="true" />
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="form-heading">
              <p className="eyebrow">Шаг 2 из 2</p>
              <h2>Расскажите о задаче</h2>
              <p>
                Направление: <strong>{selected?.title}</strong>{" "}
                <button
                  type="button"
                  className="form-change"
                  onClick={() => {
                    setStep(1);
                    setServiceError("");
                  }}
                >
                  изменить
                </button>
              </p>
            </div>

            {(state.message || errors.service) && (
              <div className="form-alert" role="alert">
                {errors.service || state.message}
              </div>
            )}

            <div className="form-grid">
              <label className="field">
                <span>Имя <i>*</i></span>
                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  placeholder="Как к вам обращаться"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "brief-name-error" : undefined}
                />
                {errors.name && <small id="brief-name-error" className="form-error">{errors.name}</small>}
              </label>

              <label className="field">
                <span>Телефон или email <i>*</i></span>
                <input
                  type="text"
                  name="contact"
                  autoComplete="tel"
                  placeholder="+7 900 000-00-00 или name@mail.ru"
                  aria-invalid={Boolean(errors.contact)}
                  aria-describedby={errors.contact ? "brief-contact-error" : undefined}
                />
                {errors.contact && <small id="brief-contact-error" className="form-error">{errors.contact}</small>}
              </label>

              <label className="field field--wide">
                <span>Компания или проект <em>— необязательно</em></span>
                <input
                  type="text"
                  name="company"
                  autoComplete="organization"
                  placeholder="Название компании, сайта или продукта"
                  aria-invalid={Boolean(errors.company)}
                />
                {errors.company && <small className="form-error">{errors.company}</small>}
              </label>

              <label className="field field--wide">
                <span>Что нужно сделать? <em>— необязательно</em></span>
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Например: нужен новый сайт, приложение или доработка существующего сервиса. Опишите задачу своими словами."
                  aria-invalid={Boolean(errors.message)}
                />
                {errors.message && <small className="form-error">{errors.message}</small>}
              </label>
            </div>

            <label className="checkbox-field">
              <input type="checkbox" name="consent" aria-invalid={Boolean(errors.consent)} />
              <span>
                Согласен с обработкой персональных данных и{" "}
                <Link href="/privacy" target="_blank">политикой конфиденциальности</Link>, а также с{" "}
                <Link href="/consent" target="_blank">условиями согласия</Link>.
              </span>
            </label>
            {errors.consent && <p className="form-error">{errors.consent}</p>}

            <div className="form-actions">
              <button type="button" className="btn btn--ghost" onClick={() => setStep(1)}>
                <ArrowLeft aria-hidden="true" />
                Назад
              </button>
              <button type="submit" className="btn btn--blue" disabled={pending}>
                {pending ? <Loader2 className="spin" aria-hidden="true" /> : <Send aria-hidden="true" />}
                {pending ? "Отправляем…" : "Отправить заявку"}
              </button>
            </div>
            <p className="form-privacy-note">
              <LockKeyhole aria-hidden="true" />
              Данные используем только для ответа на обращение.
            </p>
          </>
        )}
      </form>
    </div>
  );
}
