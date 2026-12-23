import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright-core";

const root = process.cwd();
const base = (process.env.CAPTURE_BASE_URL || "http://127.0.0.1:3100").replace(/\/$/, "");
const chrome = process.env.CHROME_PATH || "C:/Program Files/Google/Chrome/Application/chrome.exe";
const outRoot = path.join(root, "deliverables", "screenshots");

function readJson(file) {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch {
    return null;
  }
}

const adminCreds =
  process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD
    ? { email: process.env.ADMIN_EMAIL, password: process.env.ADMIN_PASSWORD }
    : readJson(path.join(root, ".secrets", "admin-credentials.local.json"));
const clientCreds =
  process.env.DEMO_CLIENT_EMAIL && process.env.DEMO_CLIENT_PASSWORD
    ? { email: process.env.DEMO_CLIENT_EMAIL, password: process.env.DEMO_CLIENT_PASSWORD }
    : readJson(path.join(root, ".secrets", "demo-credentials.local.json"));

for (const sub of ["desktop", "mobile", "account"]) {
  fs.mkdirSync(path.join(outRoot, sub), { recursive: true });
}

const browser = await chromium.launch({ executablePath: chrome, headless: true });
const created = [];

async function loadLazyImages(page) {
  await page.evaluate(async () => {
    const step = Math.max(Math.round(window.innerHeight * 0.72), 520);
    const total = document.documentElement.scrollHeight;
    for (let y = 0; y <= total; y += step) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 110));
    }
    window.scrollTo(0, 0);
    await new Promise((resolve) => setTimeout(resolve, 260));
  });
  await page
    .waitForFunction(() => Array.from(document.images).every((img) => img.complete), { timeout: 6000 })
    .catch(() => {});
}

async function shot(page, relativePath, { fullPage = false, png = false } = {}) {
  const target = path.join(outRoot, `${relativePath}.${png ? "png" : "jpg"}`);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  if (fullPage) await loadLazyImages(page);
  await page.screenshot({
    path: target,
    fullPage,
    type: png ? "png" : "jpeg",
    ...(png ? {} : { quality: 86 }),
  });
  created.push(path.relative(root, target).replaceAll("\\", "/"));
  console.log("shot", path.relative(root, target));
}

async function login(page, creds, targetPath) {
  await page.goto(`${base}/login`, { waitUntil: "networkidle" });
  await page.fill('input[name="email"]', creds.email);
  await page.fill('input[name="password"]', creds.password);
  await page.getByRole("button", { name: "Войти в кабинет" }).click();
  await page.waitForURL((url) => url.pathname.startsWith(targetPath), { timeout: 30000 });
  await page.waitForLoadState("networkidle");
}

try {
  // Public desktop pages
  const desktop = await browser.newContext({
    viewport: { width: 1440, height: 1000 },
    deviceScaleFactor: 1,
    reducedMotion: "reduce",
  });
  const page = await desktop.newPage();
  page.setDefaultTimeout(30000);

  await page.goto(`${base}/`, { waitUntil: "networkidle" });
  await shot(page, "desktop/home-top", { png: true });
  await shot(page, "desktop/home-full", { fullPage: true });

  const publicPages = [
    ["services", "/services", true],
    ["services-web", "/services/web", true],
    ["cases", "/cases", true],
    ["case-dent", "/cases/dent", true],
    ["blog", "/blog", true],
    ["article-dating", "/blog/dating-apps-demand", true],
    ["blog-tag-products", "/blog/tag/produkty", true],
    ["about", "/about", true],
    ["contacts", "/contacts", true],
    ["brief", "/brief", true],
    ["login", "/login", true],
    ["privacy", "/privacy", true],
    ["credits", "/credits", true],
    ["not-found", "/404-page", false],
  ];
  for (const [name, route, fullPage] of publicPages) {
    await page.goto(`${base}${route}`, { waitUntil: "networkidle" });
    await shot(page, `desktop/${name}`, { fullPage });
  }

  // Brief form: validation state and success state
  await page.goto(`${base}/brief?service=web`, { waitUntil: "networkidle" });
  await page.locator("label.form-service", { hasText: "Web-разработка" }).click();
  await page.getByRole("button", { name: "Продолжить" }).click();
  await page.getByRole("button", { name: "Отправить заявку" }).click();
  await page.waitForSelector(".form-error");
  await shot(page, "desktop/brief-validation", { fullPage: true });
  await page.fill('input[name="name"]', "Демо-заявка для скриншота");
  await page.fill('input[name="contact"]', "demo-lead@example.com");
  await page.fill('textarea[name="message"]', "Нужен новый сайт клиники с онлайн-записью и каталогом врачей.");
  await page.check('input[name="consent"]');
  await page.getByRole("button", { name: "Отправить заявку" }).click();
  await page.waitForSelector(".form-success", { timeout: 30000 });
  await shot(page, "desktop/brief-success", { fullPage: true });

  // Account area
  if (adminCreds) {
    await login(page, adminCreds, "/admin");
    await shot(page, "account/admin-dashboard", { fullPage: true });
    await page.goto(`${base}/admin/leads`, { waitUntil: "networkidle" });
    await shot(page, "account/admin-leads", { fullPage: true });

    const preferredLead = page.locator(".admin-table tbody tr", { hasText: "Мария Лебедева" }).first();
    const leadRow = (await preferredLead.count()) > 0 ? preferredLead : page.locator(".admin-table tbody tr").first();
    if ((await leadRow.count()) > 0) {
      await leadRow.locator("td a.text-link").first().click();
      await page.waitForURL(/\/admin\/leads\/\d+/);
      await page.waitForLoadState("networkidle");
      await shot(page, "account/admin-lead", { fullPage: true });
    }

    await page.goto(`${base}/admin/clients`, { waitUntil: "networkidle" });
    await shot(page, "account/admin-clients", { fullPage: true });
    await page.goto(`${base}/admin/projects`, { waitUntil: "networkidle" });
    await shot(page, "account/admin-projects", { fullPage: true });

    const projectLink = page.locator(".admin-table tbody tr td a.text-link", { hasText: "Открыть" }).first();
    if ((await projectLink.count()) > 0) {
      await projectLink.click();
      await page.waitForURL(/\/admin\/projects\/\d+/);
      await page.waitForLoadState("networkidle");
      await shot(page, "account/admin-project", { fullPage: true });
    }

    if (clientCreds) {
      await page.getByRole("button", { name: "Выйти" }).first().click();
      await page.waitForURL("**/login");
      await login(page, clientCreds, "/cabinet");
      await shot(page, "account/cabinet-dashboard", { fullPage: true });

      const projectRow = page.locator("a.project-row").first();
      if ((await projectRow.count()) > 0) {
        await projectRow.click();
        await page.waitForURL(/\/cabinet\/projects\/\d+/);
        await page.waitForLoadState("networkidle");
        await shot(page, "account/cabinet-project", { fullPage: true });
      }

      await page.goto(`${base}/cabinet/requests`, { waitUntil: "networkidle" });
      await shot(page, "account/cabinet-requests", { fullPage: true });
      await page.goto(`${base}/cabinet/requests/new`, { waitUntil: "networkidle" });
      await shot(page, "account/cabinet-new-request", { fullPage: true });
      await page.goto(`${base}/cabinet/documents`, { waitUntil: "networkidle" });
      await shot(page, "account/cabinet-documents", { fullPage: true });
      await page.goto(`${base}/account/profile`, { waitUntil: "networkidle" });
      await shot(page, "account/profile", { fullPage: true });
    }
  } else {
    console.log("No admin credentials found: account screenshots skipped");
  }
  await desktop.close();

  // Mobile public pages
  const mobile = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 1,
    reducedMotion: "reduce",
    isMobile: true,
    hasTouch: true,
  });
  const mobilePage = await mobile.newPage();
  mobilePage.setDefaultTimeout(30000);
  const mobilePages = [
    ["home-top", "/", false, true],
    ["home-full", "/", true, false],
    ["services", "/services", true, false],
    ["service-web", "/services/web", true, false],
    ["cases", "/cases", true, false],
    ["case-dent", "/cases/dent", true, false],
    ["blog", "/blog", true, false],
    ["article-dating", "/blog/dating-apps-demand", true, false],
    ["contacts", "/contacts", true, false],
    ["brief", "/brief", true, false],
    ["login", "/login", true, false],
  ];
  for (const [name, route, fullPage, png] of mobilePages) {
    await mobilePage.goto(`${base}${route}`, { waitUntil: "networkidle" });
    await shot(mobilePage, `mobile/${name}`, { fullPage, png });
  }
  await mobile.close();

  fs.writeFileSync(
    path.join(root, "deliverables", "screenshots.json"),
    JSON.stringify({ generatedAt: new Date().toISOString(), base, files: created }, null, 2),
  );
  console.log(`Captured ${created.length} screenshots to deliverables/screenshots`);
} finally {
  await browser.close();
}
