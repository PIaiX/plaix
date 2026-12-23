import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, CalendarDays, Clock3 } from "lucide-react";
import { ArticleCover } from "@/components/ArticleCover";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBanner } from "@/components/CtaBanner";
import { JsonLd } from "@/components/JsonLd";
import {
  articles,
  getArticle,
  getTag,
  type Article,
} from "@/lib/articles";
import { getService } from "@/lib/content";
import { formatDate } from "@/lib/format";
import {
  articleSchema,
  breadcrumbSchema,
  pageMetadata,
  schemaGraph,
} from "@/lib/seo";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return pageMetadata({
    title: article.metaTitle,
    description: article.metaDescription,
    path: `/blog/${article.slug}`,
    type: "article",
    image: `/og/blog-${article.slug}.jpg`,
    publishedTime: article.date,
    modifiedTime: article.dateModified,
  });
}

function ArticleJsonLd({ article }: { article: Article }) {
  return (
    <JsonLd
      data={schemaGraph([
        articleSchema(article),
        breadcrumbSchema([
          { name: "Главная", path: "/" },
          { name: "Блог", path: "/blog" },
          { name: article.tag.name, path: `/blog/tag/${article.tag.slug}` },
          { name: article.title, path: `/blog/${article.slug}` },
        ]),
      ])}
    />
  );
}

export default async function ArticlePage({ params }: Params) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const tag = getTag(article.tag.slug);
  const relatedServices = article.relatedServices
    .map((serviceSlug) => getService(serviceSlug))
    .filter((service): service is NonNullable<typeof service> => Boolean(service));
  const otherArticles = articles.filter((item) => item.slug !== article.slug).slice(0, 2);

  return (
    <main id="main">
      <ArticleJsonLd article={article} />
      <article className="article-page container">
        <Breadcrumbs
          items={[
            { label: "Блог", href: "/blog" },
            { label: article.tag.name, href: `/blog/tag/${article.tag.slug}` },
            { label: article.title },
          ]}
        />

        <header className="article-header">
          <div className="article-header__main">
            <p className="eyebrow">{article.tag.name} · {article.reading} чтения</p>
            <h1>{article.title}</h1>
            <p className="article-header__lead">{article.lead}</p>
            <div className="article-meta">
              <span><Clock3 aria-hidden="true" />{article.reading}</span>
              <span><CalendarDays aria-hidden="true" /><time dateTime={article.date}>{formatDate(article.date)}</time></span>
              <span>Автор: Plaix</span>
            </div>
            <p className="article-credit">
              Фото обложки:{" "}
              <a href={article.photoCredit.sourceUrl} target="_blank" rel="noopener noreferrer">
                {article.photoCredit.author}
              </a>
              {" · "}
              <a href={article.photoCredit.licenseUrl} target="_blank" rel="noopener noreferrer">
                {article.photoCredit.license}
              </a>
              {" · Wikimedia Commons"}
            </p>
          </div>
          <div className="article-header__cover">
            <ArticleCover cover={article.cover} alt={article.title} sizes="(max-width: 991px) 92vw, 600px" />
            <span>#{article.tag.name}</span>
          </div>
        </header>

        <div className="article-layout">
          <div className="article-content">
            <aside className="article-keypoints" aria-label="Коротко о главном">
              <span className="eyebrow">Коротко</span>
              <ul>
                {article.keyPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </aside>

            {article.sections.map((section, index) => (
              <section id={`section-${index + 1}`} key={section.heading ?? index} className="article-section">
                {section.heading && <h2>{section.heading}</h2>}
                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                ))}
                {section.bullets && (
                  <ul className="article-bullets">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <footer className="article-footer">
              <div className="tag-list">
                <Link href={`/blog/tag/${article.tag.slug}`}>#{article.tag.name}</Link>
              </div>
              <Link href="/blog" className="text-link">Все материалы журнала</Link>
            </footer>
          </div>

          <aside className="article-aside">
            <div className="aside-card">
              <span className="eyebrow">Содержание</span>
              <nav className="toc" aria-label="Содержание статьи">
                {article.sections.map((section, index) => (
                  <a key={section.heading ?? index} href={`#section-${index + 1}`}>
                    {section.heading ?? `Часть ${index + 1}`}
                  </a>
                ))}
              </nav>
            </div>

            {relatedServices.length > 0 && (
              <div className="aside-card">
                <span className="eyebrow">Связанные услуги</span>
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
              </div>
            )}

            {tag && (
              <div className="aside-card aside-card--lime">
                <span className="eyebrow">Рубрика</span>
                <h2>#{tag.name}</h2>
                <p>{tag.description}</p>
                <Link className="text-link" href={`/blog/tag/${tag.slug}`}>Все статьи рубрики</Link>
              </div>
            )}
          </aside>
        </div>
      </article>

      <div className="container">
        <section className="section" aria-labelledby="more-articles-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Читайте также</p>
              <h2 id="more-articles-title" className="section-title">Другие материалы</h2>
            </div>
            <Link href="/blog" className="text-link">Весь журнал</Link>
          </div>
          <div className="related-articles related-articles--two">
            {otherArticles.map((other) => (
              <Link href={`/blog/${other.slug}`} className="related-article" key={other.slug}>
                <div className="related-article__cover">
                  <ArticleCover cover={other.cover} sizes="(max-width: 767px) 30vw, 145px" />
                </div>
                <div>
                  <span>{other.tag.name} · {other.reading}</span>
                  <h3>{other.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <CtaBanner
          id={`article-${article.slug}-cta`}
          title="Обсудим ваш цифровой продукт?"
          text="Расскажите о задаче — ответим на вопросы и предложим понятный следующий шаг."
          buttonLabel="Оставить заявку"
        />
      </div>
    </main>
  );
}
