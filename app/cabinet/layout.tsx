import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Plus } from "lucide-react";
import { DashboardNav } from "@/components/DashboardNav";
import { requireUser } from "@/lib/auth";
import { logoutAction } from "@/app/actions/auth";

export const metadata: Metadata = {
  title: "Личный кабинет — Plaix",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

const navItems = [
  { href: "/cabinet", label: "Обзор", exact: true },
  { href: "/cabinet/requests", label: "Заявки" },
  { href: "/cabinet/documents", label: "Документы" },
  { href: "/account/profile", label: "Профиль" },
];

export default async function CabinetLayout({ children }: { children: ReactNode }) {
  const user = await requireUser();
  if (user.role === "admin") redirect("/admin");

  const initials = user.name
    .split(/\s+/)
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <main id="main">
      <div className="container dashboard-layout">
        <aside className="dashboard-sidebar">
          <div className="dashboard-user">
            <span className="dashboard-avatar">{initials || "PL"}</span>
            <div>
              <strong>{user.name}</strong>
              <small>Клиент Plaix</small>
            </div>
          </div>
          <DashboardNav items={navItems} />
          <Link href="/cabinet/requests/new" className="btn btn--lime dashboard-sidebar__cta">
            <Plus aria-hidden="true" />
            Новая заявка
          </Link>
          <form action={logoutAction}>
            <button type="submit" className="dashboard-logout">Выйти из кабинета</button>
          </form>
        </aside>
        <div className="dashboard-main">{children}</div>
      </div>
    </main>
  );
}
