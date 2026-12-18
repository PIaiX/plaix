import type { Metadata } from "next";
import { SITE, type CaseStudy, type Faq, type Service } from "@/lib/content";
import type { Article } from "@/lib/articles";

export const ORGANIZATION_ID = `${SITE.url}/#organization`;
export const WEBSITE_ID = `${SITE.url}/#website`;

export function absoluteUrl(path = "/"): string {
  return new URL(path, SITE.url).toString();
}

export function pageMetadata(input: {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
  noIndex?: boolean;
  publishedTime?: string;
  modifiedTime?: string;
}): Metadata {
  const canonical = absoluteUrl(input.path);
  const image = absoluteUrl(input.image ?? "/og-image.jpg");

  return {
    title: input.title,
    description: input.description,
    alternates: { canonical },
    robots: input.noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      type: input.type ?? "website",
      url: canonical,
      siteName: SITE.name,
      locale: "ru_RU",
      title: input.title,
      description: input.description,
      images: [{ url: image, width: 1200, height: 630, alt: input.title }],
      ...(input.type === "article"
        ? {
            publishedTime: input.publishedTime,
            modifiedTime: input.modifiedTime,
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: input.title,
      description: input.description,
      images: [image],
    },
  };
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: SITE.name,
    url: `${SITE.url}/`,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/images/brand/logo.svg"),
    },
    description:
      "Студия веб и мобильной разработки: сайты, приложения, интернет-магазины, B2B-сервисы, дизайн и продвижение.",
    foundingDate: SITE.founded,
    email: SITE.email,
    telephone: "+79172555060",
    address: { "@type": "PostalAddress", addressCountry: "RU" },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: "+79172555060",
      email: SITE.email,
      availableLanguage: ["Russian"],
    },
    sameAs: [SITE.telegram, SITE.vk],
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE.name,
    url: `${SITE.url}/`,
    description: SITE.description,
    inLanguage: "ru-RU",
    publisher: { "@id": ORGANIZATION_ID },
  };
}

export function breadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function serviceSchema(service: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.title,
    description: service.metaDescription,
    url: absoluteUrl(`/services/${service.slug}`),
    provider: { "@id": ORGANIZATION_ID },
    areaServed: { "@type": "Country", name: "Россия" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: service.title,
      itemListElement: service.deliverables.map((item) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: item },
      })),
    },
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function caseSchema(item: CaseStudy) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: `${item.name} — ${item.title}`,
    headline: `${item.name} — ${item.title}`,
    description: item.summary,
    url: absoluteUrl(`/cases/${item.slug}`),
    image: absoluteUrl(item.image),
    creator: { "@id": ORGANIZATION_ID },
    about: item.tags,
    genre: item.category,
  };
}

export function articleSchema(article: Article) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.metaDescription,
    image: absoluteUrl(`/og/blog-${article.slug}.jpg`),
    datePublished: article.date,
    dateModified: article.dateModified,
    inLanguage: "ru-RU",
    articleSection: article.tag.name,
    keywords: article.tag.name,
    wordCount: article.sections
      .flatMap((section) => section.paragraphs ?? [])
      .join(" ")
      .split(/\s+/).length,
    author: { "@type": "Organization", name: SITE.name, url: SITE.url },
    publisher: { "@id": ORGANIZATION_ID },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": absoluteUrl(`/blog/${article.slug}`),
    },
  };
}

export function itemListSchema(items: Array<{ name: string; path: string; description?: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: absoluteUrl(item.path),
      name: item.name,
      ...(item.description ? { description: item.description } : {}),
    })),
  };
}

export function collectionPageSchema(input: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: input.name,
    description: input.description,
    url: absoluteUrl(input.path),
    isPartOf: { "@id": WEBSITE_ID },
    inLanguage: "ru-RU",
  };
}

export function stripSchemaContext(schema: Record<string, unknown>) {
  const { "@context": _context, ...rest } = schema;
  void _context;
  return rest;
}

export function schemaGraph(nodes: Array<Record<string, unknown>>) {
  return {
    "@context": "https://schema.org",
    "@graph": nodes.map(stripSchemaContext),
  };
}
