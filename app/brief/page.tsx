import Link from "next/link";
import { CheckCircle2, Clock3, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { BriefForm } from "@/components/forms/BriefForm";
import { PageHero } from "@/components/PageHero";
import { SITE, services } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Оставить заявку на разработку сайта или приложения — Plaix",
  description:
    "Расскажите о задаче в Plaix: сайт, мобильное приложение, B2B-сервис, дизайн или продвижение. Два коротких шага — и мы вернёмся с вопросами и предложением.",
  path: "/brief",
});

const steps = [
  {
    title: "Отвечаем на заявку",
    text: "Уточняем детали и задаём вопросы по существу. Обычно это занимает несколько минут вашего времени.",
  },
  {
    title: "Предлагаем следующий шаг",
    text: "Формируем понятный план: что делаем, в каком порядке и какой результат получаете.",
  },
  {
    title: "Стартуем после согласования",
    text: "Фиксируем объём, сроки и формат работы. Дальше вы видите промежуточный результат на каждом этапе.",
  },
];

export default async function BriefPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string | string[] }>;
}) {
  const params = await searchParams;
  const requested = typeof params.service === "string" ? params.service : "";
  const initialService = services.some((service) => service.slug === requested) ? requested : "";

  return (
    <main id="main">
      <div className="container">
        <PageHero
          id="brief-hero"
          breadcrumbs={[{ label: "Оставить заявку" }]}
          eyebrow="Начнём с разговора"
          title="Расскажите о задаче"
          lead="Два коротких шага, чтобы мы поняли, чем можем помочь. Опишите задачу своими словами — этого достаточно для начала. Без обязательств и долгих презентаций."
        />

        <div className="brief-layout section">
          <aside className="brief-aside">
            <p className="eyebrow">Что будет дальше</p>
            <ol className="brief-steps">
              {steps.map((item, index) => (
                <li key={item.title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h2>{item.title}</h2>
                    <p>{item.text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="brief-contacts">
              <p className="eyebrow">Удобнее написать напрямую?</p>
              <a href={SITE.phoneHref}><Phone aria-hidden="true" />{SITE.phone}</a>
              <a href={SITE.telegram} target="_blank" rel="noopener noreferrer">
                <MessageCircle aria-hidden="true" />Telegram {SITE.telegramLabel}
              </a>
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </div>

            <div className="brief-assurances">
              <span><ShieldCheck aria-hidden="true" />Данные защищены и не передаются для рекламы</span>
              <span><Clock3 aria-hidden="true" />Отвечаем в рабочее время</span>
              <span><CheckCircle2 aria-hidden="true" />Можно прийти с идеей без готового ТЗ</span>
            </div>
            <p className="brief-legal">
              Нажимая «Отправить заявку», вы соглашаетесь с{" "}
              <Link href="/privacy">политикой конфиденциальности</Link> и{" "}
              <Link href="/consent">обработкой персональных данных</Link>.
            </p>
          </aside>

          <BriefForm key={initialService || "empty"} initialService={initialService} source="website" />
        </div>
      </div>
    </main>
  );
}
