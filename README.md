# Plaix — сайт студии

Production-сайт Plaix на Next.js. Дизайн намеренно повторяет прежнюю тёмную главную: крупный hero в рамке, сине-лаймовая палитра, bento-плитки услуг, тикеры, двойная лента проектов, блок опыта с диаграммой, CTA-баннер и новости.

От исходного сайта сохранены композиция, типографика и цвета. Тяжёлые фоновые изображения, GIF-плитки, стоковые портреты и обложки заменены лёгкой CSS/SVG-графикой. Реальные скриншоты восьми проектов оставлены и отдаются через `next/image`.

Статус: сайт опубликован на [plaix.ru](https://plaix.ru). Прежняя статика сохранена на сервере в резервной копии.

## Стек

- Next.js 16.5.3 (App Router, Server Components, Server Actions), React 19.3.1, TypeScript 5.9;
- `node:sqlite` — встроенная база SQLite (WAL), без внешнего ORM;
- собственные CSS-файлы и CSS-переменные; локальные вариативные шрифты Montserrat / Manrope / JetBrains Mono через `@fontsource-variable`;
- `lucide-react`, `sharp`, `next/image` (AVIF/WebP);
- `playwright-core` для финальных скриншотов и e2e-проверок.

## Структура

```
app/                    маршруты, метаданные, серверные действия
  page.tsx              главная
  services/             список и 6 страниц услуг
  cases/                список и 8 кейсов
  blog/                 журнал, статьи, рубрики, RSS
  about, contacts, brief, privacy, consent
  login, reset-password, account/  вход, сброс пароля, общий профиль
  cabinet/              личный кабинет клиента
  admin/                админ-панель
  api/health/           health-check
  robots.ts, sitemap.ts, manifest.ts, not-found.tsx
components/             шапка/подвал, арт-компоненты, формы, навигация
  art/                  SVG/CSS-графика hero, услуг, статей и команды
  forms/                клиентские формы (useActionState)
  admin/                формы админки
lib/
  content.ts            услуги, кейсы, процесс, принципы, контакты
  articles.ts           три полные статьи, рубрики, хелперы
  db.ts                 схема SQLite и запросы
  auth.ts               сессии, роли, сброс пароля
  password.ts           scrypt-хеши, генерация паролей
  validation.ts         серверная валидация
  seo.ts                metadata, JSON-LD-схемы
  format.ts, rate-limit.ts
public/                 логотип, фавиконы, 8 WebP-скриншотов, файл Яндекса
scripts/capture-final.mjs  финальные скриншоты
docs/                   аудит и описание реализации
deliverables/           свежие скриншоты и отчёт о качестве
legacy/                 старый CRA-сайт как контентный архив (в деплой не входит)
```

## Запуск локально

Нужен Node.js 22.13+ (проверено на 22.23 и 24). В проекте уже есть `package-lock.json`.

```powershell
npm ci
# .env.local создан локально и не коммитится; для нового окружения создайте свой по таблице ниже
npm run dev          # http://localhost:3100
```

Проверка production-сборки:

```powershell
npm run typecheck
npm run build
npm run start        # http://127.0.0.1:3100
```

`npm run capture` делает финальные скриншоты через установленный Chrome (или путь из `CHROME_PATH`), сервер должен быть запущен на `http://127.0.0.1:3100`.

### Переменные окружения

| Переменная | Назначение |
|---|---|
| `PLAIX_DB_PATH` | Путь к SQLite-файлу. Локально `.data/plaix.sqlite`, на сервере `/var/www/plaix-data/plaix.sqlite`. Каталог создаётся автоматически. |
| `PLAIX_ADMIN_EMAIL`, `PLAIX_ADMIN_PASSWORD` | Начальный администратор. Создаётся один раз, только если в БД ещё нет администратора; пароль ≥ 10 символов. |
| `PLAIX_COOKIE_SECURE` | `false` только для локального HTTP-превью; в production должно быть `true` (или не задано). |
| `PLAIX_PUBLIC_URL` | Публичный адрес для ссылок из админки (например, `https://plaix.ru`). |

Секреты не хранятся в репозитории: локальные — в `.secrets/*.local.json`, production — только на сервере в `/var/www/plaix-data/plaix.env` (chmod 600).

## Что реализовано

### Публичная часть
- `/` — прежняя композиция: hero, 6 услуг, бегущие строки, 2 ряда проектов, опыт/стек/диаграмма, CTA, новости с интерактивным превью.
- `/services` + 6 страниц (`web`, `mobile`, `b2b`, `design`, `growth`, `subcontract`): состав работ, результаты, этапы, FAQ, связанные кейсы и статьи.
- `/cases` + 8 кейсов: задача, решение, состав работ, услуги, теги, другие проекты.
- `/blog`, `/blog/[slug]`, `/blog/tag/[slug]`, RSS — три полные статьи, рубрики, оглавление, ключевые тезисы, перелинковка.
- `/about`, `/contacts`, `/brief` (двухшаговая заявка), `/privacy`, `/consent`.
- Настоящая 404-страница, мобильное меню, доступный фокус, `prefers-reduced-motion`.

### Заявки
- Двухшаговая форма: направление → имя, контакт, компания, задача, согласие.
- Серверная и клиентская валидация, honeypot, лимит частоты по IP, экран успеха с номером обращения.
- Заявка из кабинета клиента; все заявки видны администратору со статусом, заметкой и источником.

### Аккаунты и роли
- Регистрации нет: клиента создаёт администратор, временный пароль показывается один раз.
- Сессия — случайный токен в httpOnly cookie (`SameSite=Lax`, `Secure` в production), в БД хранится только SHA-256 хеш; срок 7 дней.
- Пароли — scrypt с солью; смена пароля завершает остальные сессии.
- Одноразовая ссылка сброса пароля (2 часа) генерируется в админке; после использования повторно не работает.
- `/cabinet`: обзор, свои заявки, документы, проекты, прогресс, этапы, менеджер, новая заявка. Чужие проекты недоступны (404).
- `/admin`: дашборд, заявки с фильтром и обработкой, клиенты, проекты, этапы, документы, ссылки сброса пароля. Каждое серверное действие проверяет роль.
- `/account/profile`: общее имя и смена пароля для обеих ролей.

### SEO и производительность
- Серверный рендеринг/SSG; уникальные title, description, canonical, OG/Twitter на страницах.
- JSON-LD: Organization, WebSite, WebPage, Service, OfferCatalog, FAQPage, CreativeWork, BlogPosting, Blog, CollectionPage, ItemList, BreadcrumbList, ContactPage.
- `robots.txt`, `sitemap.xml` (29 публичных URL), `/blog/rss.xml`, `manifest.webmanifest`, `/api/health`.
- 301-редиректы: `/portfolio` → `/cases`, `/portfolio/:slug` → `/cases/:slug`, `/article` → `/blog`, `/article/0|1|2` → соответствующие статьи.
- Приватные разделы закрыты в robots и получают `noindex`.
- Файл подтверждения Яндекса `/yandex_abfafb9aedba691e.html` сохранён.
- Вес публичной медиатеки — около 1 МБ изображений (вместо 56 МБ на старом сайте); тяжёлые GIF не используются.

## Проверки

- `npm run typecheck`, `npm run build` — без ошибок.
- E2E в headless Chromium: 42 проверки (валидация, заявка, вход, роли, клиент/админ-сценарии, сброс пароля, 404, отсутствие горизонтального переполнения на 390 и 768 px) — все пройдены.
- HTTP/SEO-аудит: редиректы 301, robots, sitemap (29 URL), RSS, health, файл Яндекса, canonical/OG, JSON-LD, security-заголовки, 40 внутренних ссылок без 404.

Финальные артефакты — в `deliverables/` (см. `deliverables/README.md`).

## Эксплуатация

На VPS сайт работает как отдельный systemd-сервис `plaix-site.service`, слушает только `127.0.0.1:3100`; nginx для `plaix.ru` проксирует HTTPS на него. База и env лежат в `/var/www/plaix-data/`, код — в `/var/www/plaix-site/`.

```bash
systemctl status plaix-site
journalctl -u plaix-site -n 100 --no-pager
curl -fsS http://127.0.0.1:3100/api/health
```

Резервная копия SQLite выполняется в `/var/backups/plaix/` (cron). При обновлении кода: выгрузить новую версию, `npm ci`, `npm run build`, затем `systemctl restart plaix-site`. В production использовать `npm ci --omit=dev` не получится до сборки — devDependencies нужны для TypeScript/Playwright, но Playwright в рантайме не используется.

## Что важно знать владельцу

- **Отозвать старый токен Telegram-бота.** Он остался в `legacy/src/services/callback.js` и в старом репозитории; новая версия его не использует. Перевыпустите токен в BotFather.
- Внешние уведомления (email/Telegram) в новой версии не подключены: заявки видны администратору в `/admin/leads`. Новый токен/почтовый сервис можно добавить в серверное окружение позже.
- Юридические тексты (`/privacy`, `/consent`) — рабочий шаблон без реквизитов юрлица; перед юридически значимым использованием добавьте полные реквизиты оператора и проведите проверку.
- Локальная БД и тестовые аккаунты после e2e остаются только на рабочей машине в `.data/` (в git и деплой не входят). Production-база создаётся чистой.

План и результаты — в [docs/audit-and-plan.md](docs/audit-and-plan.md).
