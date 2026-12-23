import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, CalendarDays, Clock3 } from "lucide-react";
import { ArticleCover } from "@/components/ArticleCover";
import { CtaBanner } from "@/components/CtaBanner";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import {
  articleTags,
  articlesForTag,
  getTag,
} from "@/lib/articles";
import { SITE } from "@/lib/content";
import { formatDate } from "@/lib/format";
import {
  absoluteUrl,
  breadcrumbSchema,
  collectionPageSchema,
  itemListSchema,
  pageMetadata,
  schemaGraph,
} from "@/lib/seo";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return articleTags.map((tag) => ({ slug: tag.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const tag = getTag(slug);
  if (!tag) return {};
  return pageMetadata({
    title: `#${tag.name} — статьи и новости Plaix`,
    description: `${tag.description} Материалы рубрики «${tag.name}» в журнале Plaix.`,
    path: `/blog/tag/${tag.slug}`,
  });
}

export default async function BlogTagPage({ params }: Params) {
  const { slug } = await params;
  const tag = getTag(slug);
  if (!tag) notFound();

  const tagged = articlesForTag(slug);
  const jsonLd = schemaGraph([
    {
      ...collectionPageSchema({
        name: `#${tag.name} — журнал Plaix`,
        description: tag.description,
        path: `/blog/tag/${tag.slug}`,
      }),
      "@type": "CollectionPage",
      hasPart: tagged.map((article) => ({
        "@type": "BlogPosting",
        headline: article.title,
        url: absoluteUrl(`/blog/${article.slug}`),
        datePublished: article.date,
      })),
    },
    itemListSchema(
      tagged.map((article) => ({
        name: article.title,
        path: `/blog/${article.slug}`,
        description: article.excerpt,
      })),
    ),
    breadcrumbSchema([
      { name: "Главная", path: "/" },
      { name: "Блог", path: "/blog" },
      { name: tag.name, path: `/blog/tag/${tag.slug}` },
    ]),
  ]);

  return (
    <main id="main">
      <JsonLd data={jsonLd} />
      <div className="container">
        <PageHero
          id={`tag-${tag.slug}`}
          breadcrumbs={[{ label: "Блог", href: "/blog" }, { label: `#${tag.name}` }]}
          eyebrow="Рубрика журнала"
          title={`#${tag.name}`}
          lead={tag.description}
        >
          <div className="tag-filter">
            <span className="tag-filter__label">Другие рубрики:</span>
            {articleTags.filter((item) => item.slug !== tag.slug).map((item) => (
              <Link key={item.slug} href={`/blog/tag/${item.slug}`}>#{item.name}</Link>
            ))}
          </div>
        </PageHero>

        <section className="section blog-grid" aria-label={`Статьи рубрики ${tag.name}`}>
          {tagged.map((article) => (
            <article className="blog-card" key={article.slug}>
              <Link href={`/blog/${article.slug}`} className="blog-card__cover" aria-label={article.title}>
                <ArticleCover cover={article.cover} sizes="(max-width: 767px) 92vw, 620px" />
                <span className="blog-card__tag">#{article.tag.name}</span>
              </Link>
              <div className="blog-card__body">
                <div className="blog-meta">
                  <span><Clock3 aria-hidden="true" />{article.reading}</span>
                  <span><CalendarDays aria-hidden="true" /><time dateTime={article.date}>{formatDate(article.date)}</time></span>
                </div>
                <h2><Link href={`/blog/${article.slug}`}>{article.title}</Link></h2>
                <p>{article.excerpt}</p>
                <Link className="text-link" href={`/blog/${article.slug}`}>
                  Читать статью
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </section>

        <p className="tag-page-link">
          <Link className="text-link" href="/blog">← Все материалы журнала</Link>
        </p>

        <CtaBanner
          id={`tag-${tag.slug}-cta`}
          title="Обсудим ваш продукт?"
          text="Оставьте заявку — вернёмся с вопросами и предложим следующий шаг."
          buttonLabel="Оставить заявку"
        />
      </div>
    </main>
  );
}
