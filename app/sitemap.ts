import type { MetadataRoute } from "next";
import { articles, articleTags } from "@/lib/articles";
import { cases, services } from "@/lib/content";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/services"), lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/cases"), lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/blog"), lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: absoluteUrl("/about"), lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: absoluteUrl("/contacts"), lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/brief"), lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/privacy"), lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: absoluteUrl("/consent"), lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: absoluteUrl("/credits"), lastModified: now, changeFrequency: "yearly", priority: 0.2 },
  ];

  const servicePages: MetadataRoute.Sitemap = services.map((service) => ({
    url: absoluteUrl(`/services/${service.slug}`),
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const casePages: MetadataRoute.Sitemap = cases.map((item) => ({
    url: absoluteUrl(`/cases/${item.slug}`),
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const articlePages: MetadataRoute.Sitemap = articles.map((article) => ({
    url: absoluteUrl(`/blog/${article.slug}`),
    lastModified: new Date(article.dateModified),
    changeFrequency: "yearly",
    priority: 0.7,
  }));

  const tagPages: MetadataRoute.Sitemap = articleTags.map((tag) => ({
    url: absoluteUrl(`/blog/tag/${tag.slug}`),
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  return [...staticPages, ...servicePages, ...casePages, ...articlePages, ...tagPages];
}
