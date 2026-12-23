"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, Clock3 } from "lucide-react";
import { ArticleCover } from "@/components/ArticleCover";
import { articles } from "@/lib/articles";
import { formatDate } from "@/lib/format";

export function HomeNews() {
  const [active, setActive] = useState(0);
  const article = articles[active] ?? articles[0];

  return (
    <section className="container home-news" aria-labelledby="home-news-title">
      <div className="home-news__list">
        <h2 id="home-news-title">Новости</h2>
        <ul>
          {articles.map((item, index) => (
            <li key={item.slug}>
              <Link
                href={`/blog/${item.slug}`}
                className={index === active ? "is-active" : ""}
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
              >
                <span>{item.title}</span>
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/blog" className="btn btn--lime">
          Перейти в блог
        </Link>
      </div>

      <aside className="home-news__preview" aria-label="Анонс материала">
        <Link href={`/blog/${article.slug}`} className="news-preview">
          <div className="news-preview__cover">
            <ArticleCover cover={article.cover} sizes="(max-width: 767px) 92vw, 620px" />
            <span className="news-preview__tag">#{article.tag.name}</span>
          </div>
          <div className="news-preview__meta">
            <span><Clock3 aria-hidden="true" />{article.reading}</span>
            <span><CalendarDays aria-hidden="true" />{formatDate(article.date, { short: true })}</span>
          </div>
          <h3>{article.title}</h3>
          <p>{article.excerpt}</p>
        </Link>
      </aside>
    </section>
  );
}
