import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ChangePasswordForm, ProfileNameForm } from "@/components/forms/ProfileForms";
import { requireUser } from "@/lib/auth";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Профиль — Plaix",
  description: "Настройки профиля и смена пароля в личном кабинете Plaix.",
  path: "/account/profile",
  noIndex: true,
});

export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  const user = await requireUser();
  const home = user.role === "admin" ? "/admin" : "/cabinet";

  return (
    <main id="main">
      <div className="container profile-page">
        <Breadcrumbs items={[{ label: "Личный кабинет", href: home }, { label: "Профиль" }]} />
        <div className="profile-heading">
          <div>
            <p className="eyebrow">Аккаунт</p>
            <h1>Профиль</h1>
            <p>Основные данные и безопасность учётной записи.</p>
          </div>
          <Link href={home} className="text-link"><ArrowLeft aria-hidden="true" />Вернуться в кабинет</Link>
        </div>

        <div className="profile-grid">
          <section className="panel">
            <h2>Основные данные</h2>
            <dl className="profile-facts">
              <div><dt>Email</dt><dd>{user.email}</dd></div>
              <div><dt>Роль</dt><dd>{user.role === "admin" ? "Администратор" : "Клиент"}</dd></div>
              <div><dt>В аккаунте с</dt><dd>{new Date(user.created_at).toLocaleDateString("ru-RU")}</dd></div>
            </dl>
            <ProfileNameForm name={user.name} />
          </section>

          <section className="panel">
            <h2>Безопасность</h2>
            <p className="panel__lead">
              После смены пароля остальные активные сессии завершаются. Текущая сессия
              сохранится.
            </p>
            <ChangePasswordForm />
          </section>
        </div>
      </div>
    </main>
  );
}
