import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import { CtaBanner } from "@/components/CtaBanner";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import {
  SITE,
  cases,
  getCase,
  getService,
  type CaseStudy,
} from "@/lib/content";
import {
  absoluteUrl,
  breadcrumbSchema,
  caseSchema,
  itemListSchema,
  pageMetadata,
  schemaGraph,
} from "@/lib/seo";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return cases.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const item = getCase(slug);
  if (!item) return {};
  return pageMetadata({
    title: item.metaTitle,
    description: item.metaDescription,
    path: `/cases/${item.slug}`,
    image: item.image,
  });
}

function CaseJsonLd({ item }: { item: CaseStudy }) {
  const others = cases.filter((other) => other.slug !== item.slug).slice(0, 4);
  return (
    <JsonLd
      data={schemaGraph([
        caseSchema(item),
        breadcrumbSchema([
          { name: "Главная", path: "/" },
          { name: "Проекты", path: "/cases" },
          { name: item.name, path: `/cases/${item.slug}` },
        ]),
        itemListSchema(
          others.map((other) => ({
            name: other.name,
            path: `/cases/${other.slug}`,
            description: other.summary,
          })),
        ),
      ])}
    />
  );
}

export default async function CasePage({ params }: Params) {
  const { slug } = await params;
  const item = getCase(slug);
  if (!item) notFound();

  const relatedServices = item.relatedServices
    .map((serviceSlug) => getService(serviceSlug))
    .filter((service): service is NonNullable<typeof service> => Boolean(service));
  const otherCases = cases.filter((other) => other.slug !== item.slug).slice(0, 3);
  const briefService = item.relatedServices[0] ?? "web";

  return (
    <main id="main">
      <CaseJsonLd item={item} />
      <div className="container">
        <PageHero
          id={`case-${item.slug}`}
          breadcrumbs={[{ label: "Проекты", href: "/cases" }, { label: item.name }]}
          eyebrow={item.category}
          title={item.name}
          lead={item.title}
        >
          <div className="page-hero__actions">
            <Link className="btn btn--lime" href={`/brief?service=${briefService}`}>
              Хочу похожий проект
              <ArrowUpRight aria-hidden="true" />
            </Link>
            <Link className="btn btn--ghost" href="/cases">
              Все проекты
            </Link>
          </div>
        </PageHero>

        <section className="case-hero-image" aria-label={`Скриншот проекта ${item.name}`}>
          <Image
            src={item.image}
            alt={`${item.name} — ${item.title}`}
            width={2700}
            height={1440}
            sizes="(max-width: 1340px) 94vw, 1290px"
          />
        </section>

        <div className="case-detail-layout section">
          <div className="case-detail-main">
            <section aria-labelledby="case-task-title">
              <p className="eyebrow">Задача</p>
              <h2 id="case-task-title" className="section-title">Что нужно было сделать</h2>
              <p className="lead-text">{item.task}</p>
            </section>

            <section aria-labelledby="case-solution-title">
              <p className="eyebrow">Решение</p>
              <h2 id="case-solution-title" className="section-title">Что мы сделали</h2>
              <p className="lead-text">{item.solution}</p>
              <ul className="feature-list feature-list--wide">
                {item.scope.map((scopeItem) => (
                  <li key={scopeItem}>
                    <span><Check aria-hidden="true" /></span>
                    {scopeItem}
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="case-summary-title">
              <p className="eyebrow">Итог</p>
              <h2 id="case-summary-title" className="section-title">Что получилось</h2>
              <p className="lead-text">{item.summary}</p>
            </section>
          </div>

          <aside className="case-detail-aside">
            <div className="aside-card">
              <span className="eyebrow">В проекте</span>
              <h2>Услуги</h2>
              <ul className="aside-links">
                {relatedServices.map((service) => (
                  <li key={service.slug}>
                    <Link href={`/services/${service.slug}`}>
                      {service.title}
                      <ArrowUpRight aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="tag-list">
                {item.tags.map((tag) => (
                  <span key={tag}>#{tag}</span>
                ))}
              </div>
            </div>
            <div className="aside-cta">
              <span className="eyebrow">Нужен свой продукт?</span>
              <h2>Обсудим задачу</h2>
              <p>Расскажите, что хотите сделать. Предложим план и следующий шаг.</p>
              <Link className="btn btn--lime" href={`/brief?service=${briefService}`}>
                Оставить заявку
              </Link>
              <a className="aside-phone" href={SITE.phoneHref}>{SITE.phone}</a>
            </div>
          </aside>
        </div>

        <section className="section" aria-labelledby="other-cases-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Ещё проекты</p>
              <h2 id="other-cases-title" className="section-title">Другие работы</h2>
            </div>
            <Link href="/cases" className="text-link">Все проекты</Link>
          </div>
          <div className="related-grid related-grid--three">
            {otherCases.map((other) => (
              <Link key={other.slug} href={`/cases/${other.slug}`} className="case-link-card">
                <div className="case-link-card__image">
                  <Image
                    src={other.image}
                    alt={`${other.name} — ${other.title}`}
                    width={2700}
                    height={1440}
                    sizes="(max-width: 760px) 92vw, 380px"
                  />
                </div>
                <span>{other.category}</span>
                <h3>{other.name}</h3>
                <p>{other.summary}</p>
                <strong>Смотреть кейс <ArrowUpRight aria-hidden="true" /></strong>
              </Link>
            ))}
          </div>
        </section>

        <CtaBanner
          id={`case-${item.slug}-cta`}
          title="Обсудим ваш проект?"
          text="Оставьте заявку — вернёмся с вопросами и предложим следующий шаг."
          buttonLabel="Оставить заявку"
          href={`/brief?service=${briefService}`}
        />
      </div>
    </main>
  );
}
