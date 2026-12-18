"use client";

import { useActionState } from "react";
import Link from "next/link";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { createRequestAction, type RequestFormState } from "@/app/cabinet/actions";
import { services } from "@/lib/content";

const initialState: RequestFormState = {};

export function NewRequestForm({ defaultContact }: { defaultContact: string }) {
  const [state, formAction, pending] = useActionState(createRequestAction, initialState);

  if (state.success) {
    return (
      <div className="form-card form-success" role="status">
        <span className="form-success__icon"><CheckCircle2 aria-hidden="true" /></span>
        <p className="eyebrow">Заявка отправлена</p>
        <h2>Запрос у нас</h2>
        <p>Менеджер увидит обращение в рабочем кабинете и вернётся с ответом.</p>
        {state.successId && <p className="form-success__id">Номер обращения: <strong>{state.successId}</strong></p>}
        <div className="form-success__actions">
          <Link className="btn btn--blue" href="/cabinet/requests">К моим заявкам</Link>
          <Link className="btn btn--ghost" href="/cabinet">В кабинет</Link>
        </div>
      </div>
    );
  }

  return (
    <form className="form-card panel-form" action={formAction} noValidate>
      {state.error && <div className="form-alert" role="alert">{state.error}</div>}
      <label className="field">
        <span>Направление <i>*</i></span>
        <select name="service" defaultValue="" required>
          <option value="" disabled>Выберите направление</option>
          {services.map((service) => (
            <option key={service.slug} value={service.slug}>{service.title}</option>
          ))}
        </select>
      </label>
      <label className="field">
        <span>Задача <i>*</i></span>
        <textarea
          name="message"
          rows={5}
          placeholder="Опишите, что нужно сделать или что изменить в текущем проекте"
          required
        />
      </label>
      <label className="field">
        <span>Контакт для ответа</span>
        <input type="text" name="contact" defaultValue={defaultContact} autoComplete="email" />
      </label>
      <label className="checkbox-field">
        <input type="checkbox" name="consent" required />
        <span>
          Согласен с <Link href="/privacy" target="_blank">политикой конфиденциальности</Link> и{" "}
          <Link href="/consent" target="_blank">обработкой персональных данных</Link>.
        </span>
      </label>
      <button type="submit" className="btn btn--blue" disabled={pending}>
        {pending ? <Loader2 className="spin" aria-hidden="true" /> : <Send aria-hidden="true" />}
        {pending ? "Отправляем…" : "Отправить заявку"}
      </button>
    </form>
  );
}
