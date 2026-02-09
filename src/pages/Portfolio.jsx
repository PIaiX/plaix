// import { useTranslation } from "react-i18next";
// import React from 'react';
// import Col from 'react-bootstrap/Col';
// import Container from 'react-bootstrap/Container';
// import Row from 'react-bootstrap/Row';
// import PortfolioItem from '../components/PortfolioItem';

// const Portfolio = () => {
// const {t} = useTranslation();
//     return (
//         <main>
//             <Container>
//                 <section className='page-portfolio mb-5'>
//                     <h1>{t('Plaix - разработка цифровых сервисов')}</h1>
//                     <Row className='g-4 g-xxl-5' xs={1} lg={2}>
//                         <Col>
//                             <PortfolioItem
//                                 title={t('Разработка сайта для клиники стоматологии Престиж Дент')}
//                                 imgLink="/imgs/projects/dent.webp"
//                                 tagsArr={[t('Интернет - магазины')]}
//                                 itemStyle="black"
//                             />
//                         </Col>
//                         <Col>
//                             <PortfolioItem
//                                 title={t('Разработка интернет-магазина для магазина Moonka')}
//                                 imgLink="/imgs/projects/moonka.webp"
//                                 tagsArr={[t('Интернет - магазины')]}
//                             />
//                         </Col>
//                         <Col>
//                             <PortfolioItem
//                                 title={t('Разработка интернет-магазина и приложения для магазина Мясо в миску')}
//                                 imgLink="/imgs/projects/myaso.webp"
//                                 tagsArr={[t('Интернет - магазины'), t('Мобильные приложения')]}
//                             />
//                         </Col>
//                         <Col>
//                             <PortfolioItem
//                                 title={t('Разработка интернет-магазина для ОТК Сервис')}
//                                 imgLink="/imgs/projects/otk.webp"
//                                 tagsArr={[t('Интернет - магазины')]}
//                             />
//                         </Col>
//                         <Col>
//                             <PortfolioItem
//                                 title={t('Разработка интернет-магазина для Parfe')}
//                                 imgLink="/imgs/projects/parfe.webp"
//                                 tagsArr={[t('Интернет - магазины')]}
//                             />
//                         </Col>
//                         <Col>
//                             <PortfolioItem
//                                 title={t('Разработка интернет-магазина для RoweOil')}
//                                 imgLink="/imgs/projects/rowe.webp"
//                                 tagsArr={[t('Интернет - магазины')]}
//                                 itemStyle="black"
//                             />
//                         </Col>
//                         <Col>
//                             <PortfolioItem
//                                 title={t('Разработка интернет-магазина для Techlight')}
//                                 imgLink="/imgs/projects/techlight.webp"
//                                 tagsArr={[t('Интернет - магазины')]}
//                                 itemStyle="black"
//                             />
//                         </Col>
//                         <Col>
//                             <PortfolioItem
//                                 title={t('Собственная разработка для кафе, пиццерий и суши-баров')}
//                                 imgLink="/imgs/projects/yooapp.webp"
//                                 tagsArr={[t('Интернет - магазины'), t('Мобильные приложения')]}
//                             />
//                         </Col>
//                     </Row>
//                 </section>
//             </Container>
//         </main>
//     )
// }

// export default Portfolio

import { useTranslation } from "react-i18next";
import React from 'react';
import { Helmet } from 'react-helmet';
import Col from 'react-bootstrap/Col';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import PortfolioItem from '../components/PortfolioItem';

const Portfolio = () => {
  const {t} = useTranslation();

  // Данные портфолио
  const portfolioItems = [
    {
      title: t('Разработка сайта для клиники стоматологии Престиж Дент'),
      imgLink: "/imgs/projects/dent.webp",
      tagsArr: [t('Интернет - магазины')],
      itemStyle: "black",
      url: "/portfolio/dent"
    },
    {
      title: t('Разработка интернет-магазина для магазина Moonka'),
      imgLink: "/imgs/projects/moonka.webp",
      tagsArr: [t('Интернет - магазины')],
      url: "/portfolio/moonka"
    },
    {
      title: t('Разработка интернет-магазина и приложения для магазина Мясо в миску'),
      imgLink: "/imgs/projects/myaso.webp",
      tagsArr: [t('Интернет - магазины'), t('Мобильные приложения')],
      url: "/portfolio/myaso"
    },
    {
      title: t('Разработка интернет-магазина для ОТК Сервис'),
      imgLink: "/imgs/projects/otk.webp",
      tagsArr: [t('Интернет - магазины')],
      url: "/portfolio/otk"
    },
    {
      title: t('Разработка интернет-магазина для Parfe'),
      imgLink: "/imgs/projects/parfe.webp",
      tagsArr: [t('Интернет - магазины')],
      url: "/portfolio/parfe"
    },
    {
      title: t('Разработка интернет-магазина для RoweOil'),
      imgLink: "/imgs/projects/rowe.webp",
      tagsArr: [t('Интернет - магазины')],
      itemStyle: "black",
      url: "/portfolio/rowe"
    },
    {
      title: t('Разработка интернет-магазина для Techlight'),
      imgLink: "/imgs/projects/techlight.webp",
      tagsArr: [t('Интернет - магазины')],
      itemStyle: "black",
      url: "/portfolio/techlight"
    },
    {
      title: t('Собственная разработка для кафе, пиццерий и суши-баров'),
      imgLink: "/imgs/projects/yooapp.webp",
      tagsArr: [t('Интернет - магазины'), t('Мобильные приложения')],
      url: "/portfolio/yooapp"
    }
  ];

  // Структурированные данные для портфолио
  const portfolioStructuredData = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": t("Портфолио проектов") + " | Plaix",
    "description": t("Реализованные проекты студии Plaix: интернет-магазины, мобильные приложения, веб-сервисы"),
    "url": window.location.href,
    "numberOfItems": portfolioItems.length,
    "itemListElement": portfolioItems.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "CreativeWork",
        "name": item.title,
        "description": item.title,
        "image": item.imgLink,
        "url": window.location.origin + item.url
      }
    }))
  };

  // Структурированные данные для коллекции работ
  const collectionStructuredData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": t("Портфолио") + " | Plaix",
    "description": t("Коллекция реализованных проектов студии веб-разработки Plaix"),
    "url": window.location.href,
    "hasPart": portfolioItems.map(item => ({
      "@type": "CreativeWork",
      "name": item.title,
      "description": item.title,
      "image": item.imgLink
    }))
  };

  return (
    <>
      <Helmet>
        <title>{t("Портфолио проектов")} | Plaix - Наши работы</title>
        <meta name="description" content={t("Портфолио реализованных проектов Plaix: интернет-магазины, мобильные приложения, веб-сервисы. Более 100 успешных проектов")} />
        <meta name="keywords" content="портфолио Plaix, примеры работ, интернет-магазины, мобильные приложения, веб-разработка проекты, кейсы разработки" />
        
        {/* Open Graph */}
        <meta property="og:title" content={t("Портфолио проектов") + " | Plaix"} />
        <meta property="og:description" content={t("Реализованные проекты студии Plaix: интернет-магазины, мобильные приложения, веб-сервисы")} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={window.location.href} />
        <meta property="og:image" content={window.location.origin + "/imgs/og-portfolio.jpg"} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        
        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={t("Портфолио проектов") + " | Plaix"} />
        <meta name="twitter:description" content={t("Реализованные проекты студии Plaix: интернет-магазины, мобильные приложения")} />
        <meta name="twitter:image" content={window.location.origin + "/imgs/twitter-portfolio.jpg"} />
        
        {/* Canonical */}
        <link rel="canonical" href={window.location.origin + "/portfolio"} />
        
        {/* Breadcrumb */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [{
              "@type": "ListItem",
              "position": 1,
              "name": "Главная",
              "item": window.location.origin + "/"
            }, {
              "@type": "ListItem",
              "position": 2,
              "name": t("Портфолио"),
              "item": window.location.href
            }]
          })}
        </script>
        
        {/* Portfolio structured data */}
        <script type="application/ld+json">
          {JSON.stringify(portfolioStructuredData)}
        </script>
        
        {/* Collection structured data */}
        <script type="application/ld+json">
          {JSON.stringify(collectionStructuredData)}
        </script>
      </Helmet>
      
      <main>
        <Container>
          <section className='page-portfolio mb-5'>
            <h1>{t('Plaix - разработка цифровых сервисов')}</h1>
            <Row className='g-4 g-xxl-5' xs={1} lg={2}>
              {portfolioItems.map((item, index) => (
                <Col key={index}>
                  <PortfolioItem
                    title={item.title}
                    imgLink={item.imgLink}
                    tagsArr={item.tagsArr}
                    itemStyle={item.itemStyle}
                    url={item.url}
                  />
                </Col>
              ))}
            </Row>
          </section>
        </Container>
      </main>
    </>
  );
};

export default Portfolio;