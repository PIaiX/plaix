"use client";

import { useActionState } from "react";
import { Link2, Loader2 } from "lucide-react";
import { createPasswordResetLinkAction, type ResetLinkState } from "@/app/admin/actions";

const initialState: ResetLinkState = {};

export function ResetLinkForm({ userId }: { userId: number }) {
  const [state, formAction, pending] = useActionState(createPasswordResetLinkAction, initialState);

  return (
    <div className="reset-link-box">
      <form action={formAction}>
        <input type="hidden" name="userId" value={userId} />
        <button type="submit" className="btn btn--ghost" disabled={pending}>
          {pending ? <Loader2 className="spin" aria-hidden="true" /> : <Link2 aria-hidden="true" />}
          {pending ? "Создаём ссылку…" : "Ссылка для смены пароля"}
        </button>
      </form>
      {state.error && <p className="form-error">{state.error}</p>}
      {state.url && (
        <div className="reset-link-result">
          <label className="field">
            <span>Одноразовая ссылка — действует 2 часа</span>
            <input type="text" readOnly value={state.url} onFocus={(event) => event.currentTarget.select()} />
          </label>
          <small>Скопируйте и отправьте клиенту удобным способом. После смены пароля ссылка станет недействительной.</small>
        </div>
      )}
    </div>
  );
}
