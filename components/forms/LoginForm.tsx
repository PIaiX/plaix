"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, Loader2, LockKeyhole, LogIn } from "lucide-react";
import { loginAction, type LoginState } from "@/app/login/actions";
import { SITE } from "@/lib/content";

const initialState: LoginState = {};

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [state, formAction, pending] = useActionState(loginAction, initialState);

  return (
    <form className="auth-form" action={formAction} noValidate>
      {state.error && <div className="form-alert" role="alert">{state.error}</div>}

      <label className="field">
        <span>Email</span>
        <input
          type="email"
          name="email"
          autoComplete="email"
          placeholder="client@company.ru"
          required
        />
      </label>

      <label className="field">
        <span>Пароль</span>
        <span className="password-field">
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            autoComplete="current-password"
            placeholder="Введите пароль"
            required
          />
          <button
            type="button"
            className="password-toggle"
            onClick={() => setShowPassword((value) => !value)}
            aria-label={showPassword ? "Скрыть пароль" : "Показать пароль"}
          >
            {showPassword ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
          </button>
        </span>
      </label>

      <button type="submit" className="btn btn--blue auth-form__submit" disabled={pending}>
        {pending ? <Loader2 className="spin" aria-hidden="true" /> : <LogIn aria-hidden="true" />}
        {pending ? "Проверяем…" : "Войти в кабинет"}
      </button>

      <div className="auth-form__note">
        <LockKeyhole aria-hidden="true" />
        <span>Защищённое соединение. Сессия действует 7 дней.</span>
      </div>

      <details className="auth-help">
        <summary>Забыли пароль?</summary>
        <p>
          Напишите нам в <a href={SITE.telegram} target="_blank" rel="noopener noreferrer">Telegram</a> или на{" "}
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a> с тем же email. Мы проверим доступ и пришлём
          одноразовую ссылку для смены пароля.
        </p>
      </details>

      <div className="auth-form__footer">
        <span>Ещё не работаете с нами?</span>
        <Link href="/brief">Оставить заявку</Link>
      </div>
    </form>
  );
}
