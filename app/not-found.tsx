import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";
import { AbstractBackground } from "@/components/art/AbstractBackground";

export default function NotFound() {
  return (
    <main id="main">
      <div className="container">
        <section className="not-found">
          <AbstractBackground id="not-found" tone="cta" />
          <div className="not-found__content">
            <p className="eyebrow">Ошибка 404</p>
            <h1>Такой страницы нет</h1>
            <p>
              Возможно, адрес изменился или в ссылке опечатка. Начните с главной,
              посмотрите услуги и проекты — или напишите нам, и мы поможем найти нужное.
            </p>
            <div className="not-found__actions">
              <Link className="btn btn--lime" href="/">
                <ArrowLeft aria-hidden="true" />
                На главную
              </Link>
              <Link className="btn btn--ghost" href="/services">
                <Search aria-hidden="true" />
                Услуги
              </Link>
              <Link className="btn btn--ghost" href="/cases">Проекты</Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
