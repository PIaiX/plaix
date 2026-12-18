import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { AbstractBackground } from "@/components/art/AbstractBackground";
import { LoginForm } from "@/components/forms/LoginForm";
import { getSessionUser } from "@/lib/auth";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Вход в личный кабинет — Plaix",
  description: "Вход в личный кабинет клиента Plaix: проекты, заявки, документы и связь с командой.",
  path: "/login",
  noIndex: true,
});

export const dynamic = "force-dynamic";

export default async function LoginPage() {
  const user = await getSessionUser();
  if (user) redirect(user.role === "admin" ? "/admin" : "/cabinet");

  return (
    <main id="main">
      <div className="container auth-page">
        <section className="auth-visual" aria-label="Личный кабинет Plaix">
          <AbstractBackground id="login-hero" tone="cta" />
          <div className="auth-visual__content">
            <p className="eyebrow">Личный кабинет</p>
            <h1>Проекты, заявки и документы — в одном месте</h1>
            <p>
              Кабинет для клиентов Plaix: смотрите этапы работы, ближайшие шаги, историю
              обращений и документы по проекту.
            </p>
            <ul>
              <li><CheckCircle2 aria-hidden="true" />Прозрачный статус проекта</li>
              <li><CheckCircle2 aria-hidden="true" />Новые задачи без писем и созвонов</li>
              <li><CheckCircle2 aria-hidden="true" />Все материалы под рукой</li>
            </ul>
            <Link href="/brief" className="btn btn--outline-lime">
              Стать клиентом Plaix
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section className="auth-card" aria-labelledby="login-title">
          <p className="eyebrow">Вход</p>
          <h2 id="login-title">С возвращением</h2>
          <p className="auth-card__lead">
            Авторизация доступна клиентам Plaix. Логин и пароль выдаёт ваш менеджер после
            начала работы.
          </p>
          <LoginForm />
        </section>
      </div>
    </main>
  );
}
