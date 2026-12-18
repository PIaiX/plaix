import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import { ResetPasswordForm } from "@/components/forms/ResetPasswordForm";
import { getValidReset } from "@/lib/auth";
import { SITE } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Смена пароля — Plaix",
  description: "Установка нового пароля для входа в личный кабинет Plaix по одноразовой ссылке.",
  path: "/reset-password",
  noIndex: true,
});

export const dynamic = "force-dynamic";

export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string | string[] }>;
}) {
  const params = await searchParams;
  const token = typeof params.token === "string" ? params.token : "";
  const record = token ? getValidReset(token) : null;

  return (
    <main id="main">
      <div className="container auth-page auth-page--single">
        <section className="auth-card" aria-labelledby="reset-title">
          <p className="eyebrow">Личный кабинет</p>
          <h2 id="reset-title">{record ? "Новый пароль" : "Ссылка недействительна"}</h2>
          {record ? (
            <>
              <p className="auth-card__lead">
                Придумайте новый пароль для аккаунта {record.email}. Ссылка одноразовая и
                действует ограниченное время.
              </p>
              <ResetPasswordForm token={token} />
            </>
          ) : (
            <>
              <div className="form-alert form-alert--with-icon">
                <AlertTriangle aria-hidden="true" />
                <span>Ссылка устарела, уже использована или введена с ошибкой.</span>
              </div>
              <p className="auth-card__lead">
                Запросите новую ссылку у менеджера: напишите на {SITE.email} или в Telegram{" "}
                {SITE.telegramLabel}.
              </p>
              <div className="form-success__actions">
                <Link href="/login" className="btn btn--ghost">Ко входу</Link>
                <a href={SITE.telegram} target="_blank" rel="noopener noreferrer" className="btn btn--blue">Написать в Telegram</a>
              </div>
            </>
          )}
        </section>
      </div>
    </main>
  );
}
