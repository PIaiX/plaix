"use client";

import Link from "next/link";
import { RotateCcw } from "lucide-react";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main id="main">
      <div className="container">
        <section className="not-found not-found--plain">
          <div className="not-found__content">
            <p className="eyebrow">Что-то пошло не так</p>
            <h1>Не удалось открыть страницу</h1>
            <p>
              Мы уже разбираемся. Попробуйте обновить страницу через минуту или вернитесь
              на главную.
            </p>
            <div className="not-found__actions">
              <button type="button" className="btn btn--lime" onClick={() => reset()}>
                <RotateCcw aria-hidden="true" />
                Попробовать снова
              </button>
              <Link className="btn btn--ghost" href="/">На главную</Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
