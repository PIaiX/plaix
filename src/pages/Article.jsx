// import { useTranslation } from "react-i18next";
// import React from 'react';
// import Container from 'react-bootstrap/Container';
// import Row from 'react-bootstrap/Row';
// import Col from 'react-bootstrap/Col';
// import { useParams } from 'react-router-dom';
// import { HiOutlineEye, HiOutlineCalendar, HiOutlineClock } from "react-icons/hi2";
// import { Link } from 'react-router-dom';

// const Article = () => {
//     const { t, i18n } = useTranslation();
//     const selectedLanguage = i18n.resolvedLanguage;
//     let { articleId } = useParams();

//     let jsonData;
//     if (selectedLanguage === 'Ru') {
//         jsonData = require("../data/articlesRu.json");
//     } else if (selectedLanguage === 'En') {
//         jsonData = require("../data/articlesEn.json");
//     }
//     let thisArticle = jsonData[articleId];

//     return (
//         <main>
//             <Container>
//                 <article className='page-article mb-5'>
//                     <img src={thisArticle.imgLink} alt={thisArticle.title} className='img-fluid' />
//                     <Row>
//                         <Col lg={9}>
//                             <div className='d-flex align-items-center mb-4'>
//                                 <div className='d-flex align-items-center'>
//                                     <HiOutlineClock className='fs-15 me-2' />
//                                     <span>{t('2 мин')}</span>
//                                 </div>
//                                 <div className='d-flex align-items-center ms-4'>
//                                     <HiOutlineEye className='fs-15 me-2' />
//                                     <span>128</span>
//                                 </div>
//                                 <div className='d-flex align-items-center ms-4'>
//                                     <HiOutlineCalendar className='fs-15 me-2' />
//                                     <span>{thisArticle.date}</span>
//                                 </div>
//                             </div>
//                             <h1>{thisArticle.title}</h1>
//                             <p>{thisArticle.text}</p>
//                         </Col>
//                         <Col lg={3}>
//                             <h6>{t('Вам может быть интересно')}</h6>
//                             <ul>
//                                 {
//                                     jsonData.map(obj => {
//                                         return <li key={obj.id}>
//                                             <p><Link to={"/article/" + obj.id}>{obj.title}</Link></p>
//                                             <p className="color-1 mt-2">{obj.date}</p>
//                                         </li>
//                                     })
//                                 }
//                             </ul>
//                         </Col>
//                     </Row>
//                 </article>
//             </Container>
//         </main>
//     )
// }

// export default Article

import { useTranslation } from "react-i18next";
import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { useParams } from 'react-router-dom';
import { HiOutlineEye, HiOutlineCalendar, HiOutlineClock } from "react-icons/hi2";
import { Link } from 'react-router-dom';

const Article = () => {
    const { t, i18n } = useTranslation();
    const selectedLanguage = i18n.resolvedLanguage;
    let { articleId } = useParams();
    const [article, setArticle] = useState(null);

    let jsonData;
    if (selectedLanguage === 'Ru') {
        jsonData = require("../data/articlesRu.json");
    } else if (selectedLanguage === 'En') {
        jsonData = require("../data/articlesEn.json");
    }
    
    useEffect(() => {
        const thisArticle = jsonData.find(a => a.id == articleId) || jsonData[articleId];
        setArticle(thisArticle);
    }, [articleId, selectedLanguage]);

    if (!article) return null;

    // Структурированные данные для статьи
    const articleStructuredData = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "headline": article.title,
        "description": article.description || article.text.substring(0, 200),
        "image": article.imgLink,
        "datePublished": article.date,
        "dateModified": article.updated || article.date,
        "author": {
            "@type": "Organization",
            "name": "Plaix",
            "url": window.location.origin
        },
        "publisher": {
            "@type": "Organization",
            "name": "Plaix",
            "logo": {
                "@type": "ImageObject",
                "url": window.location.origin + "/logo.svg"
            }
        },
        "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": window.location.href
        }
    };

    return (
        <>
            <Helmet>
                <title>{article.title} | Блог Plaix</title>
                <meta name="description" content={article.description || article.text.substring(0, 160)} />
                <meta name="keywords" content={article.keywords || "веб-разработка, IT, технологии, программирование"} />
                
                {/* Open Graph */}
                <meta property="og:title" content={article.title} />
                <meta property="og:description" content={article.description || article.text.substring(0, 200)} />
                <meta property="og:type" content="article" />
                <meta property="og:url" content={window.location.href} />
                <meta property="og:image" content={article.imgLink} />
                <meta property="og:image:width" content="1200" />
                <meta property="og:image:height" content="630" />
                <meta property="article:published_time" content={article.date} />
                <meta property="article:author" content="Plaix" />
                <meta property="article:section" content="Технологии" />
                
                {/* Twitter */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={article.title} />
                <meta name="twitter:description" content={article.description || article.text.substring(0, 200)} />
                <meta name="twitter:image" content={article.imgLink} />
                
                {/* Canonical */}
                <link rel="canonical" href={window.location.href} />
                
                {/* Breadcrumb */}
                <script type="application/ld+json">
                    {JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "BreadcrumbList",
                        "itemListElement": [
                            {
                                "@type": "ListItem",
                                "position": 1,
                                "name": "Главная",
                                "item": window.location.origin + "/"
                            },
                            {
                                "@type": "ListItem",
                                "position": 2,
                                "name": t('Новости и статьи'),
                                "item": window.location.origin + "/article"
                            },
                            {
                                "@type": "ListItem",
                                "position": 3,
                                "name": article.title,
                                "item": window.location.href
                            }
                        ]
                    })}
                </script>
                
                {/* Article structured data */}
                <script type="application/ld+json">
                    {JSON.stringify(articleStructuredData)}
                </script>
            </Helmet>
            
            <main>
                <Container>
                    <article className='page-article mb-5' itemScope itemType="https://schema.org/BlogPosting">
                        <meta itemProp="datePublished" content={article.date} />
                        <meta itemProp="dateModified" content={article.updated || article.date} />
                        <meta itemProp="author" content="Plaix" />
                        
                        <img 
                            src={article.imgLink} 
                            alt={article.title} 
                            className='img-fluid'
                            itemProp="image"
                        />
                        <Row>
                            <Col lg={9}>
                                <div className='d-flex align-items-center mb-4'>
                                    <div className='d-flex align-items-center'>
                                        <HiOutlineClock className='fs-15 me-2' />
                                        <span>{t('2 мин')}</span>
                                    </div>
                                    <div className='d-flex align-items-center ms-4'>
                                        <HiOutlineEye className='fs-15 me-2' />
                                        <span>128</span>
                                    </div>
                                    <div className='d-flex align-items-center ms-4'>
                                        <HiOutlineCalendar className='fs-15 me-2' />
                                        <span itemProp="datePublished">{article.date}</span>
                                    </div>
                                </div>
                                <h1 itemProp="headline">{article.title}</h1>
                                <p itemProp="articleBody">{article.text}</p>
                            </Col>
                            <Col lg={3}>
                                <h6>{t('Вам может быть интересно')}</h6>
                                <ul>
                                    {
                                        jsonData.map(obj => {
                                            if (obj.id == articleId) return null;
                                            return <li key={obj.id}>
                                                <p><Link to={"/article/" + obj.id}>{obj.title}</Link></p>
                                                <p className="color-1 mt-2">{obj.date}</p>
                                            </li>
                                        })
                                    }
                                </ul>
                            </Col>
                        </Row>
                    </article>
                </Container>
            </main>
        </>
    )
}

export default Article;