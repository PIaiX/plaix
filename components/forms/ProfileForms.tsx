"use client";

import { useActionState } from "react";
import { KeyRound, Loader2, Save } from "lucide-react";
import {
  changePasswordAction,
  updateNameAction,
  type ProfileState,
} from "@/app/account/actions";

const initialState: ProfileState = {};

function FormMessage({ state }: { state: ProfileState }) {
  if (state.error) return <p className="form-alert" role="alert">{state.error}</p>;
  if (state.success) return <p className="form-success-inline" role="status">{state.success}</p>;
  return null;
}

export function ProfileNameForm({ name }: { name: string }) {
  const [state, formAction, pending] = useActionState(updateNameAction, initialState);

  return (
    <form className="panel-form" action={formAction}>
      <FormMessage state={state} />
      <label className="field">
        <span>Имя</span>
        <input type="text" name="name" defaultValue={name} autoComplete="name" required />
      </label>
      <button type="submit" className="btn btn--blue" disabled={pending}>
        {pending ? <Loader2 className="spin" aria-hidden="true" /> : <Save aria-hidden="true" />}
        {pending ? "Сохраняем…" : "Сохранить имя"}
      </button>
    </form>
  );
}

export function ChangePasswordForm() {
  const [state, formAction, pending] = useActionState(changePasswordAction, initialState);

  return (
    <form className="panel-form" action={formAction} noValidate>
      <FormMessage state={state} />
      <label className="field">
        <span>Текущий пароль</span>
        <input type="password" name="current" autoComplete="current-password" required />
      </label>
      <label className="field">
        <span>Новый пароль</span>
        <input type="password" name="password" autoComplete="new-password" placeholder="Минимум 8 символов, буквы и цифры" required />
      </label>
      <label className="field">
        <span>Повторите новый пароль</span>
        <input type="password" name="confirm" autoComplete="new-password" required />
      </label>
      <button type="submit" className="btn btn--blue" disabled={pending}>
        {pending ? <Loader2 className="spin" aria-hidden="true" /> : <KeyRound aria-hidden="true" />}
        {pending ? "Меняем…" : "Изменить пароль"}
      </button>
    </form>
  );
}
