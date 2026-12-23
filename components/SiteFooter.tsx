import Link from "next/link";
import { SITE } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__pill">
          <span>Plaix {new Date().getFullYear()}</span>
        </div>
        <div className="site-footer__legal">
          <Link href="/privacy">Политика конфиденциальности</Link>
          <Link href="/consent">Согласие на обработку данных</Link>
          <Link href="/credits">Фото и лицензии</Link>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </div>
      </div>
    </footer>
  );
}
