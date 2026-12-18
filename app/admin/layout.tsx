import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { DashboardNav } from "@/components/DashboardNav";
import { requireAdmin } from "@/lib/auth";
import { logoutAction } from "@/app/actions/auth";

export const metadata: Metadata = {
  title: "Админ-панель — Plaix",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

const navItems = [
  { href: "/admin", label: "Обзор", exact: true },
  { href: "/admin/leads", label: "Заявки" },
  { href: "/admin/clients", label: "Клиенты" },
  { href: "/admin/projects", label: "Проекты" },
  { href: "/account/profile", label: "Профиль" },
];

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const user = await requireAdmin();

  return (
    <main id="main">
      <div className="container dashboard-layout">
        <aside className="dashboard-sidebar">
          <div className="dashboard-user">
            <span className="dashboard-avatar dashboard-avatar--admin">PL</span>
            <div>
              <strong>{user.name}</strong>
              <small>Администратор</small>
            </div>
          </div>
          <DashboardNav items={navItems} />
          <Link href="/" className="dashboard-site-link">
            Открыть сайт
            <ExternalLink aria-hidden="true" />
          </Link>
          <form action={logoutAction}>
            <button type="submit" className="dashboard-logout">Выйти</button>
          </form>
        </aside>
        <div className="dashboard-main">{children}</div>
      </div>
    </main>
  );
}
