"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  { href: "/", label: "Главная", match: (path: string) => path === "/" },
  {
    href: "/services",
    label: "Услуги",
    match: (path: string) => path.startsWith("/services"),
  },
  {
    href: "/cases",
    label: "Проекты",
    match: (path: string) => path.startsWith("/cases") || path.startsWith("/portfolio"),
  },
  {
    href: "/blog",
    label: "Блог",
    match: (path: string) => path.startsWith("/blog") || path.startsWith("/article"),
  },
  {
    href: "/contacts",
    label: "Контакты",
    match: (path: string) => path.startsWith("/contacts"),
  },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link href="/" className="site-logo" aria-label="Plaix — на главную">
          <img src="/images/brand/logo.svg" width="74" height="28" alt="Plaix" />
        </Link>

        <nav className="site-nav" aria-label="Основная навигация">
          {links.map((link) => {
            const active = link.match(pathname);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`site-nav__link ${active ? "is-active" : ""}`}
                aria-current={active ? "page" : undefined}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="site-header__actions">
          <Link href="/account" className="site-account-link">
            Личный кабинет
          </Link>
          <button
            type="button"
            className="site-menu-toggle"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="mobile-menu" id="mobile-menu">
          <nav className="container mobile-menu__nav" aria-label="Мобильная навигация">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={link.match(pathname) ? "is-active" : ""}
                onClick={() => setOpen(false)}
              >
                {link.label}
                <ArrowUpRight aria-hidden="true" />
              </Link>
            ))}
            <Link href="/account" className="mobile-menu__account" onClick={() => setOpen(false)}>
              Личный кабинет
              <ArrowUpRight aria-hidden="true" />
            </Link>
            <Link href="/brief" className="btn btn--lime mobile-menu__cta" onClick={() => setOpen(false)}>
              Оставить заявку
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
