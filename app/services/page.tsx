import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CtaBanner } from "@/components/CtaBanner";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { SITE, services } from "@/lib/content";
import {
  absoluteUrl,
  breadcrumbSchema,
  itemListSchema,
  pageMetadata,
  schemaGraph,
} from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Услуги Plaix — разработка сайтов, приложений и цифровых сервисов",
  description:
    "Направления Plaix: web-разработка, мобильные приложения, B2B-продукты, дизайн и UX, продвижение, IT-субподряд. Изучите состав работ и выберите нужное направление.",
  path: "/services",
});

const jsonLd = schemaGraph([
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Услуги Plaix",
    description:
      "Разработка сайтов, мобильных приложений, B2B-сервисов, дизайн и продвижение.",
    url: absoluteUrl("/services"),
    isPartOf: { "@id": `${SITE.url}/#website` },
    inLanguage: "ru-RU",
  },
  itemListSchema(
    services.map((service) => ({
      name: service.title,
      path: `/services/${service.slug}`,
      description: service.short,
    })),
  ),
  breadcrumbSchema([
    { name: "Главная", path: "/" },
    { name: "Услуги", path: "/services" },
  ]),
]);

export default function ServicesPage() {
  return (
    <main id="main">
      <JsonLd data={jsonLd} />
      <div className="container">
        <PageHero
          id="services-hero"
          breadcrumbs={[{ label: "Услуги" }]}
          eyebrow="Что мы делаем"
          title="Услуги Plaix"
          lead="Проектируем и разрабатываем цифровые продукты: от сайтов и интернет-магазинов до мобильных приложений, B2B-сервисов, дизайна и продвижения. Выберите направление — внутри состав работ, этапы и ответы на частые вопросы."
        >
          <div className="page-hero__actions">
            <Link className="btn btn--lime" href="/brief">
              Обсудить проект
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </PageHero>

        <section className="section" aria-label="Направления">
          <div className="service-cards-grid">
            {services.map((service) => (
              <article className="service-card" key={service.slug}>
                <div className="service-card__top">
                  <h2>
                    <Link href={`/services/${service.slug}`}>{service.title}</Link>
                  </h2>
                  <Link
                    href={`/services/${service.slug}`}
                    className="round-arrow"
                    aria-label={`Подробнее: ${service.title}`}
                  >
                    <ArrowUpRight aria-hidden="true" />
                  </Link>
                </div>
                <p>{service.short}</p>
                <ul className="check-list">
                  {service.deliverables.slice(0, 3).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <Link className="text-link" href={`/services/${service.slug}`}>
                  Подробнее об услуге
                </Link>
              </article>
            ))}
          </div>
        </section>

        <CtaBanner
          id="services-cta"
          title="Не знаете, с какого направления начать?"
          text="Опишите задачу своими словами — мы поможем разобраться и предложим следующий шаг."
          buttonLabel="Получить консультацию"
        />
      </div>
    </main>
  );
}
