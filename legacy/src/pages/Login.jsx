// import Col from "react-bootstrap/Col";
// import Container from "react-bootstrap/Container";
// import Row from "react-bootstrap/Row";
// import { useTranslation } from "react-i18next";
// import { NotificationManager } from "react-notifications";

// const Login = () => {
//   const { t } = useTranslation();

//   const login = () => {
//     NotificationManager.error(t("Неправильный пароль или логин"));
//   };

//   return (
//     <main>
//       <Helmet>
//         <title>Plaix - Вход</title>
//         <meta name="description" content="Plaix - Войдите в свой профиль" />
//         <meta property="og:title" content="Plaix - Вход" />
//         <meta
//           property="og:description"
//           content="Plaix - Войдите в свой профиль"
//         />
//         <meta property="og:image" content="/favicon.png" />
//       </Helmet>
//       <Container>
//         <section className="login-page mb-5">
//           <Row className="justify-content-center">
//             <Col xs={12} sm={9} md={7} lg={6} xl={5} xxl={4}>
//               <form action="">
//                 <img src="/imgs/login.webp" alt="login" />
//                 <h1 className="h2 text-center fw-6">
//                   {t("Вход в личный кабинет")}
//                 </h1>
//                 <p className="faded mb-4">
//                   {t(
//                     "Авторизация доступна только для действующих клиентов Plaix",
//                   )}
//                 </p>
//                 <div className="labeled-input mb-3">
//                   <label>
//                     <span>Email</span>
//                   </label>
//                   <input type="text" placeholder="user@mail.com" />
//                 </div>
//                 <div className="labeled-input mb-3">
//                   <label>
//                     <span>{t("Пароль")}</span>
//                   </label>
//                   <input type="password" placeholder={t("Введите пароль")} />
//                 </div>
//                 <button
//                   type="button"
//                   className="btn-2"
//                   onClick={(e) => {
//                     login();
//                   }}
//                 >
//                   {t("Войти")}
//                 </button>
//               </form>
//             </Col>
//           </Row>
//         </section>
//       </Container>
//     </main>
//   );
// };

// export default Login;

import { Helmet } from 'react-helmet';
import Col from "react-bootstrap/Col";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import { useTranslation } from "react-i18next";
import { NotificationManager } from "react-notifications";

const Login = () => {
  const { t } = useTranslation();

  const login = () => {
    NotificationManager.error(t("Неправильный пароль или логин"));
  };

  // Структурированные данные для страницы входа
  const loginStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": t("Вход в личный кабинет") + " | Plaix",
    "description": t("Войдите в личный кабинет клиента Plaix для управления проектами и доступа к сервисам"),
    "url": window.location.href,
    "breadcrumb": {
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
          "name": t("Вход"),
          "item": window.location.href
        }
      ]
    }
  };

  return (
    <>
      <Helmet>
        <title>{t("Вход в личный кабинет")} | Plaix</title>
        <meta name="description" content={t("Войдите в личный кабинет клиента Plaix для управления проектами и доступа к сервисам")} />
        <meta name="robots" content="noindex, nofollow" />
        
        {/* Open Graph */}
        <meta property="og:title" content={t("Вход в личный кабинет") + " | Plaix"} />
        <meta property="og:description" content={t("Войдите в личный кабинет клиента Plaix")} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={window.location.href} />
        
        {/* Canonical */}
        <link rel="canonical" href={window.location.origin + "/login"} />
        
        {/* Login structured data */}
        <script type="application/ld+json">
          {JSON.stringify(loginStructuredData)}
        </script>
      </Helmet>
      
      <main>
        <Container>
          <section className="login-page mb-5">
            <Row className="justify-content-center">
              <Col xs={12} sm={9} md={7} lg={6} xl={5} xxl={4}>
                <form action="">
                  <img src="/imgs/login.webp" alt="login" />
                  <h1 className="h2 text-center fw-6">
                    {t("Вход в личный кабинет")}
                  </h1>
                  <p className="faded mb-4">
                    {t(
                      "Авторизация доступна только для действующих клиентов Plaix",
                    )}
                  </p>
                  <div className="labeled-input mb-3">
                    <label>
                      <span>Email</span>
                    </label>
                    <input type="text" placeholder="user@mail.com" />
                  </div>
                  <div className="labeled-input mb-3">
                    <label>
                      <span>{t("Пароль")}</span>
                    </label>
                    <input type="password" placeholder={t("Введите пароль")} />
                  </div>
                  <button
                    type="button"
                    className="btn-2"
                    onClick={(e) => {
                      login();
                    }}
                  >
                    {t("Войти")}
                  </button>
                </form>
              </Col>
            </Row>
          </section>
        </Container>
      </main>
    </>
  );
};

export default Login;