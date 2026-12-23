import Link from "next/link";
import { ArrowUpRight, CalendarDays, Clock3 } from "lucide-react";
import { ArticleCover } from "@/components/ArticleCover";
import { CtaBanner } from "@/components/CtaBanner";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { articles, articleTags } from "@/lib/articles";
import { SITE } from "@/lib/content";
import { formatDate } from "@/lib/format";
import {
  absoluteUrl,
  articleSchema,
  breadcrumbSchema,
  collectionPageSchema,
  itemListSchema,
  pageMetadata,
  schemaGraph,
} from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Журнал Plaix — статьи о цифровых продуктах и разработке",
  description:
    "Заметки студии Plaix о продуктах, веб- и мобильной разработке, дизайне и запуске цифровых сервисов. Читайте статьи и новости команды.",
  path: "/blog",
});

const jsonLd = schemaGraph([
  {
    ...collectionPageSchema({
      name: "Журнал Plaix",
      description:
        "Статьи и новости студии Plaix о цифровых продуктах, разработке и дизайне.",
      path: "/blog",
    }),
    "@type": "Blog",
  },
  itemListSchema(
    articles.map((article) => ({
      name: article.title,
      path: `/blog/${article.slug}`,
      description: article.excerpt,
    })),
  ),
  ...articles.map(articleSchema),
  breadcrumbSchema([
    { name: "Главная", path: "/" },
    { name: "Блог", path: "/blog" },
  ]),
]);

export default function BlogPage() {
  return (
    <main id="main">
      <JsonLd data={jsonLd} />
      <div className="container">
        <PageHero
          id="blog-hero"
          breadcrumbs={[{ label: "Блог" }]}
          eyebrow="Журнал"
          title="Новости и статьи"
          lead="Пишем о продуктах, разработке и деталях, из которых складывается работающий цифровой сервис. Без пресс-релизов и лишнего шума."
        >
          <div className="tag-filter" aria-label="Рубрики журнала">
            <span className="tag-filter__label">Рубрики:</span>
            {articleTags.map((tag) => (
              <Link key={tag.slug} href={`/blog/tag/${tag.slug}`}>
                #{tag.name}
              </Link>
            ))}
          </div>
        </PageHero>

        <section className="section blog-grid" aria-label="Статьи журнала">
          {articles.map((article, index) => (
            <article className={`blog-card ${index === 0 ? "blog-card--featured" : ""}`} key={article.slug}>
              <Link href={`/blog/${article.slug}`} className="blog-card__cover" aria-label={article.title}>
                <ArticleCover cover={article.cover} sizes="(max-width: 767px) 92vw, 620px" />
                <span className="blog-card__tag">#{article.tag.name}</span>
              </Link>
              <div className="blog-card__body">
                <div className="blog-meta">
                  <span><Clock3 aria-hidden="true" />{article.reading}</span>
                  <span><CalendarDays aria-hidden="true" /><time dateTime={article.date}>{formatDate(article.date)}</time></span>
                </div>
                <h2>
                  <Link href={`/blog/${article.slug}`}>{article.title}</Link>
                </h2>
                <p>{article.excerpt}</p>
                <Link className="text-link" href={`/blog/${article.slug}`}>
                  Читать статью
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </section>

        <CtaBanner
          id="blog-cta"
          title="Есть идея для продукта?"
          text="Расскажите о задаче — поможем превратить её в понятный план и работающий сервис."
          buttonLabel="Обсудить проект"
        />
      </div>
    </main>
  );
}
