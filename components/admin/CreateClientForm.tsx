"use client";

import { useActionState } from "react";
import { CheckCircle2, Loader2, UserPlus } from "lucide-react";
import { createClientAction, type CreateClientState } from "@/app/admin/actions";

const initialState: CreateClientState = {};

export function CreateClientForm() {
  const [state, formAction, pending] = useActionState(createClientAction, initialState);

  return (
    <div className="panel admin-create-client">
      <div className="panel__head">
        <h2>Новый клиент</h2>
        <UserPlus aria-hidden="true" />
      </div>
      <p className="panel__lead">
        Создайте учётную запись клиента. Пароль можно задать вручную или оставить поле
        пустым — система сгенерирует временный пароль и покажет его один раз.
      </p>

      {state.error && <div className="form-alert" role="alert">{state.error}</div>}
      {state.success && (
        <div className="credentials-box" role="status">
          <CheckCircle2 aria-hidden="true" />
          <div>
            <strong>Клиент создан. Передайте данные для входа:</strong>
            <span>Email: <code>{state.email}</code></span>
            <span>Временный пароль: <code>{state.tempPassword}</code></span>
            <small>Пароль показывается один раз. Клиент сможет сменить его в профиле.</small>
          </div>
        </div>
      )}

      <form action={formAction} className="admin-inline-form" noValidate>
        <label className="field">
          <span>Имя клиента</span>
          <input type="text" name="name" placeholder="Например, Анна" required />
        </label>
        <label className="field">
          <span>Email</span>
          <input type="email" name="email" placeholder="client@company.ru" required />
        </label>
        <label className="field">
          <span>Пароль <em>— необязательно</em></span>
          <input type="text" name="password" placeholder="Оставьте пустым для автогенерации" autoComplete="off" />
        </label>
        <button type="submit" className="btn btn--blue" disabled={pending}>
          {pending ? <Loader2 className="spin" aria-hidden="true" /> : <UserPlus aria-hidden="true" />}
          {pending ? "Создаём…" : "Создать клиента"}
        </button>
      </form>
    </div>
  );
}
