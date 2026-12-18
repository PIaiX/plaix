"use client";

import { useActionState } from "react";
import Link from "next/link";
import { CheckCircle2, KeyRound, Loader2 } from "lucide-react";
import { resetPasswordAction, type ResetState } from "@/app/reset-password/actions";

const initialState: ResetState = {};

export function ResetPasswordForm({ token }: { token: string }) {
  const [state, formAction, pending] = useActionState(resetPasswordAction, initialState);

  if (state.success) {
    return (
      <div className="auth-form">
        <div className="form-success__icon"><CheckCircle2 aria-hidden="true" /></div>
        <h2>Пароль изменён</h2>
        <p>Теперь можно войти в личный кабинет с новым паролем.</p>
        <Link className="btn btn--blue auth-form__submit" href="/login">Перейти ко входу</Link>
      </div>
    );
  }

  return (
    <form className="auth-form" action={formAction} noValidate>
      <input type="hidden" name="token" value={token} />
      {state.error && <div className="form-alert" role="alert">{state.error}</div>}
      <label className="field">
        <span>Новый пароль</span>
        <input type="password" name="password" autoComplete="new-password" placeholder="Минимум 8 символов, буквы и цифры" required />
      </label>
      <label className="field">
        <span>Повторите пароль</span>
        <input type="password" name="confirm" autoComplete="new-password" placeholder="Ещё раз" required />
      </label>
      <button type="submit" className="btn btn--blue auth-form__submit" disabled={pending}>
        {pending ? <Loader2 className="spin" aria-hidden="true" /> : <KeyRound aria-hidden="true" />}
        {pending ? "Сохраняем…" : "Сохранить новый пароль"}
      </button>
    </form>
  );
}
