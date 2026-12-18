import Link from "next/link";
import { ArrowUpRight, Clock3, Mail, MessageCircle, Phone, Send, Users } from "lucide-react";
import { ServiceArt } from "@/components/art/ServiceArt";
import { BriefForm } from "@/components/forms/BriefForm";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { SITE } from "@/lib/content";
import {
  absoluteUrl,
  breadcrumbSchema,
  organizationSchema,
  pageMetadata,
  schemaGraph,
  stripSchemaContext,
} from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Контакты Plaix — телефон, Telegram, VK и форма заявки",
  description:
    "Свяжитесь со студией Plaix: телефон +7 (917) 255-50-60, email contact@plaix.ru, Telegram @app_plaix, VK. Оставьте заявку на разработку сайта, приложения или цифрового сервиса.",
  path: "/contacts",
});

const jsonLd = schemaGraph([
  {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Контакты Plaix",
    description: "Телефон, email, Telegram, VK и форма обратной связи студии Plaix.",
    url: absoluteUrl("/contacts"),
    mainEntity: stripSchemaContext(organizationSchema()),
  },
  breadcrumbSchema([
    { name: "Главная", path: "/" },
    { name: "Контакты", path: "/contacts" },
  ]),
]);

export default function ContactsPage() {
  return (
    <main id="main">
      <JsonLd data={jsonLd} />
      <div className="container">
        <PageHero
          id="contacts-hero"
          breadcrumbs={[{ label: "Контакты" }]}
          eyebrow="На связи"
          title="Контакты"
          lead="Выберите удобный способ связи. Можно позвонить, написать в Telegram или сразу оставить заявку — ответим в рабочее время и вернёмся с вопросами по существу."
        />

        <section className="contacts-grid section" aria-label="Способы связи">
          <div className="contacts-visual">
            <span className="eyebrow">Plaix на связи</span>
            <h2>Обсудим задачу удобным способом</h2>
            <ServiceArt variant="mobile" />
            <a href="#contact-form" className="btn btn--lime">
              Заказать звонок
              <ArrowUpRight aria-hidden="true" />
            </a>
          </div>

          <div className="contacts-cards">
            <a className="contact-card" href={SITE.phoneHref}>
              <span className="contact-card__icon"><Phone aria-hidden="true" /></span>
              <span className="contact-card__text">
                <small>Позвонить</small>
                <strong>{SITE.phone}</strong>
              </span>
              <ArrowUpRight className="contact-card__arrow" aria-hidden="true" />
            </a>

            <a className="contact-card contact-card--blue" href={SITE.telegram} target="_blank" rel="noopener noreferrer">
              <span className="contact-card__icon"><Send aria-hidden="true" /></span>
              <span className="contact-card__text">
                <small>Написать в Telegram</small>
                <strong>{SITE.telegramLabel}</strong>
              </span>
              <ArrowUpRight className="contact-card__arrow" aria-hidden="true" />
            </a>

            <a className="contact-card contact-card--lime" href={SITE.vk} target="_blank" rel="noopener noreferrer">
              <span className="contact-card__icon"><Users aria-hidden="true" /></span>
              <span className="contact-card__text">
                <small>Перейти в VK</small>
                <strong>{SITE.vkLabel}</strong>
              </span>
              <ArrowUpRight className="contact-card__arrow" aria-hidden="true" />
            </a>

            <a className="contact-card" href={`mailto:${SITE.email}`}>
              <span className="contact-card__icon"><Mail aria-hidden="true" /></span>
              <span className="contact-card__text">
                <small>Написать на почту</small>
                <strong>{SITE.email}</strong>
              </span>
              <ArrowUpRight className="contact-card__arrow" aria-hidden="true" />
            </a>
          </div>
        </section>

        <section className="contact-brief section" id="contact-form" aria-labelledby="contact-form-title">
          <div className="contact-brief__aside">
            <p className="eyebrow">Оставить заявку</p>
            <h2 id="contact-form-title" className="section-title">Опишите задачу в двух словах</h2>
            <p className="lead-text">
              Не обязательно готовить техническое задание. Достаточно рассказать, что
              хотите сделать или изменить. Мы уточним детали и предложим следующий шаг.
            </p>
            <div className="contact-brief__notes">
              <span><Clock3 aria-hidden="true" />Отвечаем в рабочее время</span>
              <span><MessageCircle aria-hidden="true" />Можно обсудить голосом или в переписке</span>
            </div>
            <Link href="/brief" className="text-link">Открыть отдельную страницу заявки</Link>
          </div>
          <BriefForm source="contacts" />
        </section>
      </div>
    </main>
  );
}
