import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AbstractBackground } from "@/components/art/AbstractBackground";
import { DonutChart } from "@/components/art/DonutChart";
import { HeroBackground } from "@/components/art/HeroBackground";
import { ServiceArt } from "@/components/art/ServiceArt";
import { StackLogos } from "@/components/art/StackLogos";
import { TeamArt } from "@/components/art/TeamArt";
import { HomeNews } from "@/components/HomeNews";
import { JsonLd } from "@/components/JsonLd";
import { ProjectsMarquee } from "@/components/ProjectsMarquee";
import {
  cases,
  homeServiceOrder,
  services,
  SITE,
} from "@/lib/content";
import {
  itemListSchema,
  pageMetadata,
  schemaGraph,
} from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Plaix — разработка цифровых сервисов, сайтов и приложений",
  description:
    "Plaix — студия веб и мобильной разработки. Создаём сайты, приложения, интернет-магазины и B2B-сервисы. Проектирование архитектуры, дизайн, разработка и продвижение. 100+ реализованных проектов.",
  path: "/",
});

const homeServices = homeServiceOrder.map((slug) => services.find((service) => service.slug === slug)!);

const homeJsonLd = schemaGraph([
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Plaix — разработка цифровых сервисов",
    description:
      "Веб и мобильная разработка, B2B-продукты, дизайн и продвижение. 100+ реализованных проектов.",
    url: `${SITE.url}/`,
    inLanguage: "ru-RU",
    isPartOf: { "@id": `${SITE.url}/#website` },
  },
  itemListSchema(
    homeServices.map((service) => ({
      name: service.title,
      path: `/services/${service.slug}`,
      description: service.short,
    })),
  ),
  itemListSchema(
    cases.map((item) => ({
      name: item.name,
      path: `/cases/${item.slug}`,
      description: item.summary,
    })),
  ),
]);

export default function HomePage() {
  return (
    <main id="main">
      <JsonLd data={homeJsonLd} />

      <div className="container">
        <section className="hero" aria-labelledby="hero-title">
          <HeroBackground />
          <div className="hero__content">
            <div className="hero__left">
              <h1 id="hero-title">
                <svg className="hero__line" viewBox="0 0 230 22" aria-hidden="true">
                  <path d="M2 20C67 5 150 1 228 19" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
                <span>Plaix - разработка</span>
                <span>цифровых сервисов</span>
              </h1>
              <Link className="btn btn--outline-lime hero__cta" href="/brief">
                Оставить заявку
              </Link>
            </div>

            <div className="hero__right">
              <p className="hero__lead">
                Веб и мобильная разработка. Бэкенд и интеграции любой сложности.
                Проектирование архитектуры и управление процессами.
              </p>
              <div className="hero__clients" aria-label="Клиенты и продукты Plaix">
                <span className="hero__logo hero__logo--bd">BD</span>
                <span className="hero__logo hero__logo--on">ON</span>
                <span className="hero__logo hero__logo--yoo">yoo.app</span>
                <span className="hero__logo hero__logo--rowe">ROWE</span>
              </div>
              <p className="hero__proof">100+ реализованных проектов</p>
            </div>
          </div>
        </section>

        <section className="home-services" id="uslugy" aria-labelledby="services-title">
          <h2 id="services-title" className="home-services__title">
            Приступим
            <span className="switch" aria-hidden="true"><i /></span>
            к вашему проекту уже завтра
          </h2>

          <div className="bento-grid">
            {homeServices.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className={`bento-tile bento-tile--${service.slug}`}
                aria-label={`${service.title}: подробнее об услуге`}
              >
                <span className="bento-arrow" aria-hidden="true">
                  <ArrowUpRight />
                </span>
                <div className="bento-copy">
                  <h3>{service.title}</h3>
                  <p>
                    {service.slug === "subcontract"
                      ? "Решаем задачи на субподряде для digital-агентств и IT-компаний"
                      : service.short}
                  </p>
                  {service.slug === "growth" && (
                    <div className="growth-chips">
                      <span>SEO-оптимизация</span>
                      <span>контекст</span>
                      <span>реклама в социальных сетях</span>
                      <span>target &amp; retargeting</span>
                    </div>
                  )}
                </div>
                <ServiceArt variant={service.slug as "web" | "mobile" | "b2b" | "subcontract" | "design" | "growth"} />
              </Link>
            ))}
          </div>
        </section>
      </div>

      <div className="tickers" aria-hidden="true">
        <div className="ticker ticker--blue">
          <div className="ticker__track">
            {Array.from({ length: 4 }).map((_, index) => (
              <div className="ticker__group" key={index}>
                {Array.from({ length: 5 }).map((__, inner) => (
                  <span key={inner}>Развивай свой бизнес</span>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="ticker ticker--lime">
          <div className="ticker__track ticker__track--reverse">
            {Array.from({ length: 4 }).map((_, index) => (
              <div className="ticker__group" key={index}>
                {Array.from({ length: 5 }).map((__, inner) => (
                  <span key={inner}>Развивай свой бизнес</span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <section className="container projects-section" aria-labelledby="projects-title">
        <h2 id="projects-title">Проекты, которые говорят сами за себя</h2>
        <p className="projects-section__lead">
          Отвечаем за результат вместе с вами. Нам важно создавать рабочие
          <br className="desktop-break" /> решения и помогать компаниям приносить пользу.
        </p>
        <Link href="/cases" className="btn btn--lime projects-section__cta">
          Посмотреть все проекты
          <ArrowUpRight aria-hidden="true" />
        </Link>
        <ProjectsMarquee />
      </section>

      <section className="container experience" id="o-nas" aria-labelledby="experience-title">
        <div className="experience__top">
          <h2 id="experience-title" className="experience__headline">
            Наш многолетний опыт для твоих смелых идей
          </h2>
          <div className="team-note">
            <TeamArt />
            <p>
              Обеспечиваем стабильность разработки за счёт вовлечения команды
              профессионалов
            </p>
          </div>
        </div>

        <div className="experience__cards">
          <article className="outline-card stack-card">
            <h3>Используем большой стек технологий для решения клиентских задач</h3>
            <StackLogos />
          </article>
          <article className="outline-card donut-card">
            <h3>К нам обращаются</h3>
            <DonutChart />
          </article>
        </div>
      </section>

      <div className="container">
        <section className="cta-banner" aria-labelledby="cta-title">
          <AbstractBackground id="home-cta" tone="cta" />
          <div className="cta-banner__content">
            <h2 id="cta-title">Plaix - разработка цифровых сервисов</h2>
            <Link className="btn btn--outline-lime" href="/brief">
              Оставить заявку
            </Link>
          </div>
        </section>
      </div>

      <HomeNews />
    </main>
  );
}
