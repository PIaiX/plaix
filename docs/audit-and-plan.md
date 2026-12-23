# Plaix: аудит, реализация и эксплуатация

Дата обновления: 23.12.2026  
Статус: доработанная версия опубликована на `https://plaix.ru`.

## 1. Решение по дизайну

За основу взят **исходный дизайн Plaix**: тёмный фон `#111`, крупный hero в рамке, геометрическая типографика, синий `#0077ff` и лайм `#cfff83`, bento-плитки услуг, бегущие строки, двойная лента проектов, блок опыта с диаграммой, CTA-баннер и новости. Новые визуальные направления удалены из проекта.

В первой реализации часть тяжёлых блоков была заменена CSS-артом. После обратной связи владельца исходные визуалы возвращены там, где они важны:

| Блок | Что сейчас |
|---|---|
| Фон hero | Исходный `bg-abstract-1.webp` (0,2 МБ) + четыре размытых SVG-эллипса с оригинальными CSS-анимациями `Path1…Path4` (19 с) |
| Плитка «Мобильные приложения» | Исходная GIF-анимация, сжатая в анимированный WebP: 360 px, 368 кадров, 3,2 МБ вместо 40,6 МБ GIF; зелёный и белый бейджи сохранены |
| Плитка «IT-субподряд» | Исходная фотография `img1.webp` (470×367) |
| Плитка «Дизайн и UX» | Исходный `abstractform.webp` на фоне `bg-abstract-3.webp` |
| «Web-разработка», «B2B-продукты», «Продвижение» | Лёгкая CSS/SVG-графика |
| Команда | Два векторных портрета в кружках |
| Обложки новостей | Стоковые фотографии Wikimedia Commons, обрезаны в 16:9 и переведены в WebP; авторы и лицензии — на `/credits` и в `docs/image-credits.md` |
| Проекты | Настоящие скриншоты восьми проектов, `next/image` (AVIF/WebP) |

Дополнительно исправлены:

- **Тикеры.** Полосы «Развивай свой бизнес» больше не обрезаются контейнером и не вызывают горизонтальный скролл: `overflow-x: clip; overflow-y: visible`. Наклонные полосы видны целиком, как в исходном дизайне.
- **Диаграмма «К нам обращаются».** Вместо самодельного conic-gradient с плавающими подписями — четыре точных SVG-сегмента с градиентами (геометрия исходной диаграммы) и отдельные чёткие HTML-подписи. На ширине до 700 px подписи превращаются в легенду под кольцом.
- **Стек технологий.** Вместо четырёх логотипов — 12: React, Next.js, React Native, TypeScript, Node.js, Express, NestJS, PostgreSQL, MongoDB, Vue, Yii, Docker. Иконки Simple Icons (CC0).
- **Почта.** `contact@plaix.ru` заменён на `in@plaix.ru` во всех контактах, микроразметке, футере и документации.

Исходная статика и CRA-исходники сохранены в `legacy/` как архив и не входят в production-сборку.

## 2. Аудит исходного сайта: что исправлено

1. **Вес.** Медиатека старого сайта — около 56 МБ, один GIF занимал 42,6 МБ. Оригинальный фон hero и сжатая анимация сохранены без потери анимации; тяжёлый GIF в `public/` не входит.
2. **SEO.** SPA отдавал 200 на любой адрес. Теперь серверный рендеринг, настоящий 404, `robots.txt`, `sitemap.xml`, RSS, canonical, OG/Twitter и JSON-LD.
3. **Структура.** Страницы 6 услуг, 8 кейсов, журнала, статей и рубрик, «О студии», контакты, бриф, правовые документы и `/credits`. Старые адреса отвечают 301 на новые.
4. **Контент.** Три новости 2023 года превращены в полноценные статьи с оглавлением, тезисами, датами, рубриками и связями с услугами. Неподтверждённые цифры и метрики не добавлялись.
5. **Заявки.** Двухшаговая форма с серверной валидацией, согласием, honeypot, лимитом частоты и сохранением в SQLite. Номер обращения показывается пользователю.
6. **Личный кабинет.** Сессии, роли, кабинет клиента, админ-панель, этапы проектов, документы, заявки и сброс пароля.
7. **Безопасность.** Старый токен Telegram-бота остался только в `legacy/src/services/callback.js`. Проверка через API 23.12.2026 вернула `Unauthorized` — токен недействителен. Новая версия не содержит секретов в репозитории.
8. **Контакты.** Принят набор: `+7 (917) 255-50-60`, `in@plaix.ru`, Telegram `@app_plaix`, VK `vk.com/plaix`.
9. **Уведомления.** Email-уведомления о новых заявках подключены и проверены на production (см. раздел 6).

## 3. Архитектура

- Next.js 16.5.3 App Router, React 19.3.1, TypeScript; Server Components по умолчанию, Server Actions для форм.
- Стили — собственные CSS-файлы: `globals.css`, `home.css`, `pages.css`, `forms.css`, `dashboard.css`.
- Контент услуг, кейсов и статей типизирован в `lib/content.ts` и `lib/articles.ts`.
- `node:sqlite` (DatabaseSync, WAL, foreign keys, busy timeout). Файл БД задаётся `PLAIX_DB_PATH`.
- Пароли — scrypt + случайная соль; сессии — случайный токен, в БД только SHA-256 хеш, cookie httpOnly/SameSite=Lax/Secure, срок 7 дней.
- Уведомления — `lib/notifications.ts`: nodemailer (внешний пакет Next), отправка через `after()` из `next/server`, чтобы не тормозить ответ формы. По умолчанию — прямая доставка на MX домена получателя; при заданных `PLAIX_SMTP_*` — через авторизованный релей. Telegram-канал — опционально.

### Публичные маршруты

`/`, `/services`, `/services/[slug]` (6), `/cases`, `/cases/[slug]` (8), `/blog`, `/blog/[slug]` (3), `/blog/tag/[slug]` (3), `/about`, `/contacts`, `/brief`, `/privacy`, `/consent`, `/credits`, `/blog/rss.xml`, `/robots.txt`, `/sitemap.xml`, `/manifest.webmanifest`, `/api/health`.

### Приватные маршруты

- `/login`, `/reset-password`, `/account` (редирект по роли), `/account/profile`.
- `/cabinet`, `/cabinet/projects/[id]`, `/cabinet/requests`, `/cabinet/requests/new`, `/cabinet/documents`.
- `/admin`, `/admin/leads`, `/admin/leads/[id]`, `/admin/clients`, `/admin/clients/[id]`, `/admin/projects`, `/admin/projects/[id]`.

Доступ проверяется в layout и в каждом действии/странице. Клиент видит только свои заявки, проекты и документы; чужой `project_id` даёт 404. Администратор перенаправляется из `/cabinet` в `/admin`; клиент из `/admin` — в `/cabinet`.

### Старые адреса → 301

| Старый адрес | Новый адрес |
|---|---|
| `/portfolio` | `/cases` |
| `/portfolio/:slug` (8 слагов) | `/cases/:slug` |
| `/article` | `/blog` |
| `/article/0` | `/blog/dating-apps-demand` |
| `/article/1` | `/blog/from-foodtech-to-ecommerce` |
| `/article/2` | `/blog/online-return` |

## 4. Данные

Таблицы SQLite: `users`, `sessions`, `leads`, `projects`, `milestones`, `documents`, `password_resets`. Схема создаётся автоматически. Начальный администратор создаётся один раз из `PLAIX_ADMIN_EMAIL` / `PLAIX_ADMIN_PASSWORD`, если администраторов ещё нет. Роли: `client`, `admin`. Статусы заявок: `new`, `in_progress`, `qualified`, `won`, `closed`. Статусы проектов: `active`, `paused`, `done`. Пароли и токены сброса не хранятся в открытом виде.

### Админ-процесс

1. `/admin/leads` — обработать заявку: статус, внутренняя заметка.
2. `/admin/clients` — создать клиента (пароль можно задать или сгенерировать — показывается один раз).
3. В карточке клиента — создать проект, сгенерировать одноразовую ссылку смены пароля.
4. В карточке проекта — этапы, документы, прогресс, стадия, следующий шаг, менеджер.
5. Клиент видит изменения в `/cabinet` и может создать заявку из кабинета.

## 5. SEO

- `generateMetadata`/`pageMetadata` на каждой странице: title, description, canonical, Open Graph, Twitter, при необходимости noindex.
- JSON-LD проверен парсером: Organization, WebSite, WebPage, Service, FAQPage, CreativeWork, BlogPosting, Blog, CollectionPage, ItemList, BreadcrumbList, ContactPage.
- `sitemap.xml` — 30 URL (10 статических, включая `/credits`, + 6 услуг + 8 кейсов + 3 статьи + 3 рубрики). Все отвечают 200.
- RSS — `application/rss+xml`, 3 материала. OG-обложки: `public/og-image.jpg` и `public/og/blog-*.jpg`; статейные OG теперь строятся на стоковых фото.
- Canonical и OG используют домен `https://plaix.ru`.
- 404 отдаёт 404; редиректы — 301. Security-заголовки настроены в Next и nginx (без дублей).
- Приватные разделы закрыты `Disallow` и `noindex`.

## 6. Проверки и публикация

- `npm run typecheck` — без ошибок; `npm run build` — успешно (включая `/credits`).
- Базовый e2e-набор — 42 проверки: валидация брифа, заявка, вход, роли, клиент/админ-сценарии, сброс пароля, 404, адаптив. После доработки дополнительно проверены: анимация hero (CSS `transform` меняется), 12 технологий, загрузка обложек/анимаций, отсутствие горизонтального скролла на 1440/1024/768/390 px, `/credits` и ссылки `mailto:in@plaix.ru`.
- HTTP/SEO-аудит: редиректы, robots, sitemap, RSS, health, файл Яндекса, canonical/OG, JSON-LD, security-заголовки, внутренние ссылки.
- **Email на production.** После обновления отправлена тестовая заявка `PLX-261223-A145`. Журнал: `[lead-notify] email accepted ... in@plaix.ru; response=250 OK id=1xgHfx-000D2W-S0`. После проверки тестовая заявка удалена. Реальная заявка от 18.12.2026 сохранена.
- **Telegram.** Старый бот из `legacy/src/services/callback.js` проверен с VPS — `Unauthorized`. Код для Telegram готов, но канал отключён до получения нового токена и chat_id.
- Прежняя статика и nginx-бэкап лежат в `/root/backups/plaix-20261218-165436`; pre-proxy конфиг — `/root/plaix-deploy/yooapp.ru.conf.pre-proxy`.

## 7. Развёртывание и эксплуатация

- Код: `/var/www/plaix-site`; окружение и БД: `/var/www/plaix-data/plaix.env`, `/var/www/plaix-data/plaix.sqlite` (chmod 600).
- systemd unit `plaix-site.service`: `npm run start` → `next start -H 127.0.0.1 -p 3100`, Restart=always, автозапуск.
- nginx: блок `plaix.ru` в `/etc/nginx/sites-enabled/yooapp.ru.conf` проксирует на `127.0.0.1:3100`; HTTP → HTTPS и ACME сохранены.
- Production env: `PLAIX_NOTIFY_EMAIL=in@plaix.ru`, `PLAIX_MAIL_FROM="Plaix <in@plaix.ru>"`, `PLAIX_NOTIFICATIONS_DISABLED=false`. SMTP-релей и Telegram не заданы.
- Логи доставки: `journalctl -u plaix-site -n 50 --no-pager | grep lead-notify`.
- Резервные копии: `/var/backups/plaix/` (ежедневный cron, `VACUUM INTO` + gzip, хранение 14 дней).
- Health: `/api/health`.

## 8. Что остаётся владельцу

1. Для Telegram-уведомлений — прислать новый токен бота и chat_id (старый токен недействителен). Они добавляются в `/var/www/plaix-data/plaix.env` и сервис перезапускается.
2. Для максимальной доставляемости email — по возможности выдать SMTP-доступ ящика `in@plaix.ru` (хост, порт, логин, пароль). Сейчас письмо доставляется напрямую на MX Beget и уже принято сервером; при SPF `include:beget.com ~all` письмо с IP сервера может попасть в спам, поэтому спам-фильтр стоит проверить.
3. Заполнить юридические документы полными реквизитами оператора и провести юридическую проверку.
4. По желанию — подключить Sentry/метрику посещений; сейчас внешней аналитики нет.
