// import { useTranslation } from "react-i18next";
// import React from 'react';
// import Container from 'react-bootstrap/Container';
// import Row from 'react-bootstrap/Row';
// import Col from 'react-bootstrap/Col';
// import ArticleMidi from "../components/ArticleMidi";

// const Blog = () => {
//     const { t, i18n } = useTranslation();
//     const selectedLanguage = i18n.resolvedLanguage;
//     let jsonData;
//     if (selectedLanguage === 'Ru') {
//         jsonData = require("../data/articlesRu.json");
//     } else if (selectedLanguage === 'En') {
//         jsonData = require("../data/articlesEn.json");
//     }
//     return (
//         <main>
//             <Container>
//                 <section className='page-articles mb-5'>
//                     <h1>{t('Новости и статьи')}</h1>
//                     <Row className='gx-5'>
//                         <Col lg={8}>
//                             <ul className='page-articles-list'>
//                                 {
//                                     jsonData.map(obj => {
//                                         return <li key={obj.id}>
//                                             <ArticleMidi data={obj} />
//                                         </li>
//                                     })
//                                 }
//                             </ul>
//                         </Col>
//                         <Col lg={4}>
//                             <h5 className='mb-4'>{t('Новости по категориям')}</h5>
//                             <ul className="markers">
//                                 <li className='dev'>{t('#Разработка')}</li>
//                                 <li className='css'>#CSS</li>
//                             </ul>

//                             <img src="/imgs/img2.webp" alt="git" className='mt-5 img-fluid' />
//                         </Col>
//                     </Row>
//                 </section>
//             </Container>
//         </main>
//     );
// };

// export default Blog;

import { useTranslation } from "react-i18next";
import React from 'react';
import { Helmet } from 'react-helmet';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import ArticleMidi from "../components/ArticleMidi";

const Blog = () => {
    const { t, i18n } = useTranslation();
    const selectedLanguage = i18n.resolvedLanguage;
    let jsonData;
    if (selectedLanguage === 'Ru') {
        jsonData = require("../data/articlesRu.json");
    } else if (selectedLanguage === 'En') {
        jsonData = require("../data/articlesEn.json");
    }

    // Генерация структурированных данных для блога
    const blogStructuredData = {
        "@context": "https://schema.org",
        "@type": "Blog",
        "name": t('Новости и статьи') + " | Plaix",
        "description": t('Новости и статьи о веб-разработке, мобильных приложениях, дизайне и технологиях от студии Plaix'),
        "url": window.location.href,
        "publisher": {
            "@type": "Organization",
            "name": "Plaix",
            "logo": {
                "@type": "ImageObject",
                "url": window.location.origin + "/logo.svg"
            }
        },
        "blogPost": jsonData.map(article => ({
            "@type": "BlogPosting",
            "headline": article.title,
            "description": article.description || article.text.substring(0, 200),
            "datePublished": article.date,
            "dateModified": article.updated || article.date,
            "image": article.imgLink,
            "url": window.location.origin + "/article/" + article.id,
            "author": {
                "@type": "Organization",
                "name": "Plaix"
            }
        }))
    };

    return (
        <>
            <Helmet>
                <title>{t('Новости и статьи')} | Plaix - Блог о разработке</title>
                <meta name="description" content={t('Читайте свежие новости и статьи о веб-разработке, мобильных приложениях, UX/UI дизайне и IT-технологиях от студии Plaix')} />
                <meta name="keywords" content="блог о разработке, IT новости, веб-разработка статьи, мобильные приложения, UX/UI дизайн, React, Node.js, программирование" />
                
                {/* Open Graph */}
                <meta property="og:title" content={t('Новости и статьи') + " | Plaix - Блог о разработке"} />
                <meta property="og:description" content={t('Читайте свежие новости и статьи о веб-разработке, мобильных приложениях, UX/UI дизайне и IT-технологиях')} />
                <meta property="og:type" content="blog" />
                <meta property="og:url" content={window.location.href} />
                <meta property="og:image" content={window.location.origin + "/imgs/articles/og-blog.jpg"} />
                
                {/* Twitter */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={t('Новости и статьи') + " | Plaix - Блог о разработке"} />
                <meta name="twitter:description" content={t('Читайте свежие новости и статьи о веб-разработке, мобильных приложениях, UX/UI дизайне и IT-технологиях')} />
                <meta name="twitter:image" content={window.location.origin + "/imgs/articles/twitter-blog.jpg"} />
                
                {/* Canonical */}
                <link rel="canonical" href={window.location.origin + "/article"} />
                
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
                            "name": t('Новости и статьи'),
                            "item": window.location.href
                        }]
                    })}
                </script>
                
                {/* Blog structured data */}
                <script type="application/ld+json">
                    {JSON.stringify(blogStructuredData)}
                </script>
            </Helmet>
            
            <main>
                <Container>
                    <section className='page-articles mb-5'>
                        <h1>{t('Новости и статьи')}</h1>
                        <Row className='gx-5'>
                            <Col lg={8}>
                                <ul className='page-articles-list'>
                                    {
                                        jsonData.map(obj => {
                                            return <li key={obj.id}>
                                                <ArticleMidi data={obj} />
                                            </li>
                                        })
                                    }
                                </ul>
                            </Col>
                            <Col lg={4}>
                                <h5 className='mb-4'>{t('Новости по категориям')}</h5>
                                <ul className="markers">
                                    <li className='dev'>{t('#Разработка')}</li>
                                    <li className='css'>#CSS</li>
                                </ul>

                                <img src="/imgs/img2.webp" alt="git" className='mt-5 img-fluid' />
                            </Col>
                        </Row>
                    </section>
                </Container>
            </main>
        </>
    );
};

export default Blog;