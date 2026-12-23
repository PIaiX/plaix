import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, CircleHelp, MessageCircle, Phone } from "lucide-react";
import { CtaBanner } from "@/components/CtaBanner";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { ServiceArt } from "@/components/art/ServiceArt";
import { ArticleCover } from "@/components/ArticleCover";
import { articlesForService } from "@/lib/articles";
import {
  SITE,
  casesForService,
  getService,
  processSteps,
  services,
  type Service,
} from "@/lib/content";
import {
  breadcrumbSchema,
  faqSchema,
  itemListSchema,
  pageMetadata,
  schemaGraph,
  serviceSchema,
} from "@/lib/seo";

type Params = { params: Promise<{ slug: string }> };

const artVariant: Record<string, "web" | "mobile" | "b2b" | "subcontract" | "design" | "growth"> = {
  web: "web",
  mobile: "mobile",
  b2b: "b2b",
  design: "design",
  growth: "growth",
  subcontract: "subcontract",
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/services/${service.slug}`,
  });
}

function ServiceJsonLd({ service }: { service: Service }) {
  const relatedCases = casesForService(service.slug);
  const data = schemaGraph([
    serviceSchema(service),
    faqSchema(service.faq),
    breadcrumbSchema([
      { name: "Главная", path: "/" },
      { name: "Услуги", path: "/services" },
      { name: service.title, path: `/services/${service.slug}` },
    ]),
    ...(relatedCases.length > 0
      ? [
          itemListSchema(
            relatedCases.map((item) => ({
              name: item.name,
              path: `/cases/${item.slug}`,
              description: item.summary,
            })),
          ),
        ]
      : []),
  ]);
  return <JsonLd data={data} />;
}

export default async function ServicePage({ params }: Params) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const relatedCases = casesForService(service.slug);
  const relatedArticles = articlesForService(service.slug);
  const otherServices = services.filter((item) => item.slug !== service.slug).slice(0, 3);

  return (
    <main id="main">
      <ServiceJsonLd service={service} />
      <div className="container">
        <PageHero
          id={`service-${service.slug}`}
          breadcrumbs={[{ label: "Услуги", href: "/services" }, { label: service.title }]}
          eyebrow="Направление Plaix"
          title={service.title}
          lead={service.short}
        >
          <div className="page-hero__actions">
            <Link className="btn btn--lime" href={`/brief?service=${service.slug}`}>
              Обсудить задачу
              <ArrowUpRight aria-hidden="true" />
            </Link>
            <a className="btn btn--ghost" href="#faq">
              Частые вопросы
            </a>
          </div>
        </PageHero>

        <div className="service-detail-layout section">
          <div className="service-detail-main">
            <section aria-labelledby="service-about">
              <p className="eyebrow">О направлении</p>
              <h2 id="service-about" className="section-title">
                Как мы подходим к работе
              </h2>
              <p className="lead-text">{service.description}</p>
            </section>

            <div className="service-overview-grid">
              <section className="info-panel" aria-labelledby="service-scope">
                <h2 id="service-scope">Что входит</h2>
                <ul className="feature-list">
                  {service.deliverables.map((item) => (
                    <li key={item}>
                      <span><Check aria-hidden="true" /></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
              <section className="info-panel info-panel--blue" aria-labelledby="service-outcomes">
                <h2 id="service-outcomes">Что вы получаете</h2>
                <ol className="numbered-list">
                  {service.outcomes.map((item, index) => (
                    <li key={item}>
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      {item}
                    </li>
                  ))}
                </ol>
              </section>
            </div>

            <section className="service-process" aria-labelledby="service-process-title">
              <p className="eyebrow">Этапы</p>
              <h2 id="service-process-title" className="section-title">
                Как строится работа
              </h2>
              <ol className="steps-compact">
                {processSteps.map((step) => (
                  <li key={step.index}>
                    <span>{step.index}</span>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            {relatedCases.length > 0 && (
              <section className="related-section" aria-labelledby="related-cases-title">
                <p className="eyebrow">Проекты</p>
                <h2 id="related-cases-title" className="section-title">
                  Примеры работ
                </h2>
                <div className="related-grid">
                  {relatedCases.map((item) => (
                    <Link href={`/cases/${item.slug}`} className="case-link-card" key={item.slug}>
                      <div className="case-link-card__image">
                        <Image
                          src={item.image}
                          alt={`${item.name} — ${item.title}`}
                          width={2700}
                          height={1440}
                          sizes="(max-width: 760px) 92vw, 360px"
                        />
                      </div>
                      <span>{item.category}</span>
                      <h3>{item.name}</h3>
                      <p>{item.summary}</p>
                      <strong>Смотреть кейс <ArrowUpRight aria-hidden="true" /></strong>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {relatedArticles.length > 0 && (
              <section className="related-section" aria-labelledby="related-articles-title">
                <p className="eyebrow">Журнал</p>
                <h2 id="related-articles-title" className="section-title">
                  Почитать по теме
                </h2>
                <div className="related-articles">
                  {relatedArticles.map((article) => (
                    <Link href={`/blog/${article.slug}`} className="related-article" key={article.slug}>
                      <div className="related-article__cover">
                        <ArticleCover cover={article.cover} sizes="(max-width: 767px) 30vw, 145px" />
                      </div>
                      <div>
                        <span>{article.tag.name} · {article.reading}</span>
                        <h3>{article.title}</h3>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>

          <aside className="service-detail-aside">
            <div className="aside-cta">
              <span className="eyebrow">Есть задача?</span>
              <h2>Обсудим её без лишних презентаций</h2>
              <p>Расскажите, что нужно сделать. Ответим на вопросы и предложим следующий шаг.</p>
              <Link className="btn btn--lime" href={`/brief?service=${service.slug}`}>
                Оставить заявку
                <ArrowUpRight aria-hidden="true" />
              </Link>
              <div className="aside-contacts">
                <a href={SITE.phoneHref}><Phone aria-hidden="true" />{SITE.phone}</a>
                <a href={SITE.telegram} target="_blank" rel="noopener noreferrer">
                  <MessageCircle aria-hidden="true" />Telegram {SITE.telegramLabel}
                </a>
              </div>
            </div>
            <div className="aside-art" aria-hidden="true">
              <ServiceArt variant={artVariant[service.slug]} />
            </div>
          </aside>
        </div>

        <section className="section faq-section" id="faq" aria-labelledby="faq-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Вопросы и ответы</p>
              <h2 id="faq-title" className="section-title">Частые вопросы</h2>
            </div>
            <CircleHelp aria-hidden="true" />
          </div>
          <div className="faq-list">
            {service.faq.map((item) => (
              <details className="faq-item" key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="section" aria-labelledby="other-services-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Другие направления</p>
              <h2 id="other-services-title" className="section-title">Смотрите также</h2>
            </div>
            <Link className="text-link" href="/services">Все услуги</Link>
          </div>
          <div className="other-services">
            {otherServices.map((item) => (
              <Link key={item.slug} href={`/services/${item.slug}`} className="other-service-card">
                <h3>{item.title}</h3>
                <p>{item.short}</p>
                <span>Подробнее <ArrowUpRight aria-hidden="true" /></span>
              </Link>
            ))}
          </div>
        </section>

        <CtaBanner
          id={`service-${service.slug}-cta`}
          title="Расскажите о задаче — предложим понятный первый шаг"
          text="Можно прийти с идеей, техническим заданием или существующим продуктом, который нужно доработать."
          buttonLabel="Обсудить проект"
          href={`/brief?service=${service.slug}`}
        />
      </div>
    </main>
  );
}
