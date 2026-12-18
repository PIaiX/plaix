import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CtaBanner } from "@/components/CtaBanner";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { cases, SITE } from "@/lib/content";
import {
  absoluteUrl,
  breadcrumbSchema,
  collectionPageSchema,
  itemListSchema,
  pageMetadata,
  schemaGraph,
} from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Проекты Plaix — кейсы сайтов, интернет-магазинов и приложений",
  description:
    "Портфолио Plaix: сайты клиник, интернет-магазины, мобильные приложения и B2B-платформы. Восемь избранных проектов с описанием задач и состава работ.",
  path: "/cases",
});

const jsonLd = schemaGraph([
  collectionPageSchema({
    name: "Проекты Plaix",
    description:
      "Кейсы студии Plaix: сайты, интернет-магазины, мобильные приложения и B2B-решения.",
    path: "/cases",
  }),
  itemListSchema(
    cases.map((item) => ({
      name: `${item.name} — ${item.title}`,
      path: `/cases/${item.slug}`,
      description: item.summary,
    })),
  ),
  breadcrumbSchema([
    { name: "Главная", path: "/" },
    { name: "Проекты", path: "/cases" },
  ]),
]);

export default function CasesPage() {
  return (
    <main id="main">
      <JsonLd data={jsonLd} />
      <div className="container">
        <PageHero
          id="cases-hero"
          breadcrumbs={[{ label: "Проекты" }]}
          eyebrow="Портфолио"
          title="Проекты, которые говорят сами за себя"
          lead="Восемь избранных работ Plaix: сайты клиник, интернет-магазины, мобильные приложения и B2B-платформа для общепита. У каждого — своя задача и свой характер."
        >
          <div className="page-hero__actions">
            <Link className="btn btn--lime" href="/brief">
              Обсудить свой проект
              <ArrowUpRight aria-hidden="true" />
            </Link>
            <a className="btn btn--ghost" href="#projects-list">
              Смотреть работы
            </a>
          </div>
        </PageHero>

        <section className="section cases-grid" id="projects-list" aria-label="Все проекты">
          {cases.map((item) => (
            <article className="case-card" key={item.slug}>
              <Link href={`/cases/${item.slug}`} className="case-card__image" aria-label={`Кейс ${item.name}`}>
                <Image
                  src={item.image}
                  alt={`${item.name} — ${item.title}`}
                  width={2700}
                  height={1440}
                  sizes="(max-width: 900px) 92vw, 620px"
                />
              </Link>
              <div className="case-card__meta">
                <span>{item.category}</span>
                <span>{item.tags.join(" · ")}</span>
              </div>
              <h2>
                <Link href={`/cases/${item.slug}`}>{item.name}</Link>
              </h2>
              <p className="case-card__title">{item.title}</p>
              <p>{item.summary}</p>
              <Link className="text-link" href={`/cases/${item.slug}`}>
                Смотреть кейс
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </article>
          ))}
        </section>

        <CtaBanner
          id="cases-cta"
          title="Хотите такой же сильный продукт?"
          text="Расскажите о задаче — подберём команду и предложим план. Опыт из этих проектов используем как основу, а не как шаблон."
          buttonLabel="Обсудить проект"
        />
      </div>
    </main>
  );
}
