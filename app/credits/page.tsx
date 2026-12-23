import { Breadcrumbs } from "@/components/Breadcrumbs";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Фото и лицензии — Plaix",
  description:
    "Источники и лицензии фотографий, использованных для обложек статей журнала Plaix, и иконок технологий.",
  path: "/credits",
});

const photoCredits = [
  {
    title: "Ажиотаж вокруг приложений знакомств",
    work: "Couple share a drink at a cafe table during an evening outing",
    author: "Shixart1985",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Couple_share_a_drink_at_a_cafe_table_during_an_evening_outing.jpg",
  },
  {
    title: "Вкладываем свой опыт в платформу для интернет-магазинов",
    work: "Close-up of a woman looking at a credit card while working on her laptop",
    author: "Shixart1985",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Close-up_of_a_woman_looking_at_a_credit_card_while_working_on_her_laptop.jpg",
  },
  {
    title: "Возвращаемся к работе над «Онлайном»",
    work: "Young women taking a selfie, Place du Château, Strasbourg, 2025",
    author: "DimiTalen",
    license: "CC0 1.0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Young_women_taking_a_selfie,_Place_du_Ch%C3%A2teau,_Strasbourg,_2025.jpg",
  },
];

export default function CreditsPage() {
  return (
    <main id="main">
      <div className="container legal-page">
        <Breadcrumbs items={[{ label: "Фото и лицензии" }]} />
        <p className="eyebrow">Благодарности</p>
        <h1>Фото и лицензии</h1>
        <p className="legal-meta">
          Здесь собраны источники и условия использования сторонних материалов.
        </p>

        <div className="legal-content">
          <section>
            <h2>Обложки статей журнала</h2>
            <p>
              Для обложек использованы фотографии из Wikimedia Commons. Они уменьшены,
              обрезаны под формат 16:9 и переведены в WebP; сами фотографии не изменялись
              по содержанию. Авторы и лицензии указаны в карточках ниже.
            </p>
            <div className="credits-list">
              {photoCredits.map((item) => (
                <article className="credits-card" key={item.sourceUrl}>
                  <p className="credits-card__title">{item.title}</p>
                  <p>
                    «{item.work}» — {item.author}.
                  </p>
                  <p>
                    Лицензия:{" "}
                    <a href={item.licenseUrl} target="_blank" rel="noopener noreferrer">
                      {item.license}
                    </a>
                    .{" "}
                    <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer">
                      Исходная страница на Wikimedia Commons
                    </a>
                    .
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section>
            <h2>Иконки технологий</h2>
            <p>
              Иконки React, Next.js, TypeScript, Node.js, Express, NestJS, PostgreSQL,
              MongoDB, Vue, Yii и Docker взяты из открытого набора{" "}
              <a href="https://simpleicons.org/" target="_blank" rel="noopener noreferrer">
                Simple Icons
              </a>{" "}
              (CC0 1.0) и отображаются белым цветом. Названия и логотипы технологий
              являются товарными знаками их правообладателей и используются только для
              обозначения используемых инструментов.
            </p>
          </section>

          <section>
            <h2>Материалы Plaix</h2>
            <p>
              Логотип, скриншоты клиентских проектов и восстановленные изображения главной
              страницы принадлежат Plaix и взяты из предыдущей версии сайта. Анимация
              смартфона и иллюстрации из плиток услуг сохранены из прежнего дизайна.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
