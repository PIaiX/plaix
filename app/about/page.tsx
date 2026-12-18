import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { StackLogos } from "@/components/art/StackLogos";
import { CtaBanner } from "@/components/CtaBanner";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { SITE, principles, processSteps } from "@/lib/content";
import {
  breadcrumbSchema,
  pageMetadata,
  schemaGraph,
} from "@/lib/seo";

export const metadata = pageMetadata({
  title: "О студии Plaix — команда веб и мобильной разработки",
  description:
    "Plaix — студия цифровой разработки полного цикла: стратегия, UX/UI, веб и мобильная разработка, B2B-сервисы, запуск и поддержка. Наши принципы и подход к работе.",
  path: "/about",
});

const jsonLd = schemaGraph([
  {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "О студии Plaix",
    description:
      "Команда Plaix: принципы, процесс разработки и технологии. 100+ реализованных проектов.",
    url: `${SITE.url}/about`,
    isPartOf: { "@id": `${SITE.url}/#website` },
    about: { "@id": `${SITE.url}/#organization` },
  },
  breadcrumbSchema([
    { name: "Главная", path: "/" },
    { name: "О студии", path: "/about" },
  ]),
]);

export default function AboutPage() {
  return (
    <main id="main">
      <JsonLd data={jsonLd} />
      <div className="container">
        <PageHero
          id="about-hero"
          breadcrumbs={[{ label: "О студии" }]}
          eyebrow="Plaix"
          title="Студия, которой можно доверить продукт целиком"
          lead="Проектируем и разрабатываем цифровые продукты для бизнеса: сайты, приложения, интернет-магазины и B2B-сервисы. Соединяем смысл, дизайн и технологии — и остаёмся рядом после запуска."
        >
          <div className="page-hero__actions">
            <Link className="btn btn--lime" href="/brief">
              Обсудить проект
              <ArrowUpRight aria-hidden="true" />
            </Link>
            <Link className="btn btn--ghost" href="/cases">Смотреть проекты</Link>
          </div>
        </PageHero>

        <section className="section about-intro">
          <div>
            <p className="eyebrow">Кто мы</p>
            <h2 className="section-title">Одна команда на весь путь продукта</h2>
          </div>
          <div className="about-intro__text">
            <p>
              Plaix — студия полного цикла. Мы не разделяем проект на «чужие» этапы:
              аналитика, прототип, дизайн, разработка, тестирование и запуск находятся
              внутри одной команды. Поэтому решения не теряются по дороге, а
              ответственность за результат не размывается между подрядчиками.
            </p>
            <p>
              Нам важно создавать рабочие решения и помогать компаниям приносить
              пользу. Для этого сначала разбираемся в задаче бизнеса и сценариях
              пользователей, а уже потом выбираем экраны и технологии.
            </p>
            <div className="about-stats">
              <div><strong>100+</strong><span>реализованных проектов</span></div>
              <div><strong>6</strong><span>направлений внутри студии</span></div>
              <div><strong>2022</strong><span>год основания Plaix</span></div>
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="principles-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Как мы думаем</p>
              <h2 id="principles-title" className="section-title">Наши принципы</h2>
            </div>
          </div>
          <div className="principles-grid">
            {principles.map((item) => (
              <article className="principle-card" key={item.index}>
                <span>{item.index}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section" aria-labelledby="about-process-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Как проходит работа</p>
              <h2 id="about-process-title" className="section-title">Пять этапов без «чёрных ящиков»</h2>
            </div>
            <p className="section-heading__text">
              На каждом этапе вы понимаете, что происходит, зачем это нужно и что получите
              в результате.
            </p>
          </div>
          <ol className="steps-compact steps-compact--wide">
            {processSteps.map((step) => (
              <li key={step.index}>
                <span>{step.index}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                  <small>{step.points.join(" · ")}</small>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="section about-stack" aria-labelledby="about-stack-title">
          <div className="outline-card stack-card">
            <div>
              <p className="eyebrow">Технологии</p>
              <h2 id="about-stack-title" className="section-title">
                Используем большой стек для решения клиентских задач
              </h2>
              <p className="lead-text">
                Подбираем инструменты под задачу и контекст продукта: важна не мода на
                технологии, а то, насколько надёжно решение и удобно ли его развивать.
              </p>
            </div>
            <StackLogos />
          </div>
        </section>

        <CtaBanner
          id="about-cta"
          title="Расскажите, что хотите создать"
          text="Вернёмся с вопросами по существу и предложим понятный следующий шаг."
          buttonLabel="Оставить заявку"
        />
      </div>
    </main>
  );
}
