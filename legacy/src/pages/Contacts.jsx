// import React, { useState } from "react";
// import Container from "react-bootstrap/Container";
// import { useTranslation } from "react-i18next";
// import CallbackForm from "../components/CallbackForm";
// import Arrow from "../components/svg/Arrow";
// import ContactsPhone from "../components/svg/ContactsPhone";
// import ContactsTelegram from "../components/svg/ContactsTelegram";
// import ContactsVK from "../components/svg/ContactsVK";

// const Contacts = () => {
//   const { t } = useTranslation();
//   const [showCallback, setShowCallback] = useState(false);

//   return (
//     <main>
//       <section className="sec-contacts pt-4 mb-5">
//         <Container>
//           <div className="contacts-grid">
//             <div className="img">
//               <img src="/imgs/img10.webp" alt="plaix" className="imgLarge" />
//               <button
//                 type="button"
//                 className="btn-3"
//                 onClick={() => setShowCallback(!showCallback)}
//               >
//                 {t("Заказать звонок")}
//               </button>
//             </div>
//             <a href="tel:+79172555060" className="info1">
//               <ContactsPhone className="icon" />
//               <div className="d-none d-sm-block">+7(917)255-50-60</div>
//               <div className="d-sm-none flex-1 text-center">
//                 {t("Позвонить")}
//               </div>
//             </a>
//             <a href="https://t.me/app_plaix" className="info2" target="_blank">
//               <ContactsTelegram className="icon" />
//               <div className="d-none d-sm-block">@app_plaix</div>
//               <div className="d-sm-none">{t("Написать в Telegram")}</div>
//             </a>
//             <a href="https://vk.com/plaix" className="info3" target="_blank">
//               <ContactsVK className="icon" />
//               <div className="w-100 d-flex justify-content-between align-items-center">
//                 <span className="d-none d-sm-inline">vk.com/plaix</span>
//                 <span className="text-center flex-1 d-sm-none">
//                   {t("Перейти в VK")}
//                 </span>
//                 <Arrow className="arrow" />
//               </div>
//             </a>
//           </div>
//         </Container>
//       </section>
//       <CallbackForm
//         showCallback={showCallback}
//         setShowCallback={setShowCallback}
//       />
//     </main>
//   );
// };

// export default Contacts;

import React, { useState } from "react";
import { Helmet } from 'react-helmet';
import Container from "react-bootstrap/Container";
import { useTranslation } from "react-i18next";
import CallbackForm from "../components/CallbackForm";
import Arrow from "../components/svg/Arrow";
import ContactsPhone from "../components/svg/ContactsPhone";
import ContactsTelegram from "../components/svg/ContactsTelegram";
import ContactsVK from "../components/svg/ContactsVK";

const Contacts = () => {
  const { t } = useTranslation();
  const [showCallback, setShowCallback] = useState(false);

  // Структурированные данные для контактов
  const contactsStructuredData = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": t("Контакты") + " | Plaix",
    "description": t("Свяжитесь с командой Plaix для обсуждения вашего проекта. Телефон, Telegram, VK, форма обратной связи"),
    "url": window.location.href,
    "contactPoint": [{
      "@type": "ContactPoint",
      "telephone": "+7(917)255-50-60",
      "contactType": "customer service",
      "areaServed": "RU",
      "availableLanguage": ["Russian", "English"]
    }],
    "sameAs": [
      "https://vk.com/plaix",
      "https://t.me/app_plaix"
    ]
  };

  const organizationStructuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Plaix",
    "url": window.location.origin,
    "logo": window.location.origin + "/logo.svg",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+7(917)255-50-60",
      "contactType": "customer service",
      "areaServed": "RU",
      "availableLanguage": ["Russian", "English"]
    },
    "sameAs": [
      "https://vk.com/plaix",
      "https://t.me/app_plaix"
    ]
  };

  return (
    <>
      <Helmet>
        <title>{t("Контакты")} | Plaix - Свяжитесь с нами</title>
        <meta name="description" content={t("Свяжитесь с командой Plaix для обсуждения вашего проекта. Телефон: +7(917)255-50-60, Telegram: @app_plaix, VK: vk.com/plaix")} />
        <meta name="keywords" content="контакты Plaix, связаться с разработчиками, заказать сайт, веб-разработка контакты, IT компания контакты" />
        
        {/* Open Graph */}
        <meta property="og:title" content={t("Контакты") + " | Plaix"} />
        <meta property="og:description" content={t("Свяжитесь с командой Plaix для обсуждения вашего проекта. Телефон, Telegram, VK")} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={window.location.href} />
        <meta property="og:image" content={window.location.origin + "/imgs/og-contacts.jpg"} />
        
        {/* Twitter */}
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={t("Контакты") + " | Plaix"} />
        <meta name="twitter:description" content={t("Свяжитесь с командой Plaix: +7(917)255-50-60, @app_plaix")} />
        <meta name="twitter:image" content={window.location.origin + "/imgs/twitter-contacts.jpg"} />
        
        {/* Canonical */}
        <link rel="canonical" href={window.location.origin + "/contacts"} />
        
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
              "name": t("Контакты"),
              "item": window.location.href
            }]
          })}
        </script>
        
        {/* Contacts structured data */}
        <script type="application/ld+json">
          {JSON.stringify(contactsStructuredData)}
        </script>
        
        {/* Organization structured data */}
        <script type="application/ld+json">
          {JSON.stringify(organizationStructuredData)}
        </script>
      </Helmet>
      
      <main>
        <section className="sec-contacts pt-4 mb-5" itemScope itemType="https://schema.org/ContactPage">
          <Container>
            <div className="contacts-grid">
              <div className="img">
                <img src="/imgs/img10.webp" alt="plaix команда" className="imgLarge" />
                <button
                  type="button"
                  className="btn-3"
                  onClick={() => setShowCallback(!showCallback)}
                >
                  {t("Заказать звонок")}
                </button>
              </div>
              <a href="tel:+79172555060" className="info1" itemProp="telephone">
                <ContactsPhone className="icon" />
                <div className="d-none d-sm-block">+7(917)255-50-60</div>
                <div className="d-sm-none flex-1 text-center">
                  {t("Позвонить")}
                </div>
              </a>
              <a href="https://t.me/app_plaix" className="info2" target="_blank" rel="noopener noreferrer">
                <ContactsTelegram className="icon" />
                <div className="d-none d-sm-block">@app_plaix</div>
                <div className="d-sm-none">{t("Написать в Telegram")}</div>
              </a>
              <a href="https://vk.com/plaix" className="info3" target="_blank" rel="noopener noreferrer">
                <ContactsVK className="icon" />
                <div className="w-100 d-flex justify-content-between align-items-center">
                  <span className="d-none d-sm-inline">vk.com/plaix</span>
                  <span className="text-center flex-1 d-sm-none">
                    {t("Перейти в VK")}
                  </span>
                  <Arrow className="arrow" />
                </div>
              </a>
            </div>
          </Container>
        </section>
        <CallbackForm
          showCallback={showCallback}
          setShowCallback={setShowCallback}
        />
      </main>
    </>
  );
};

export default Contacts;