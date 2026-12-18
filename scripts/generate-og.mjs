import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright-core";

const root = process.cwd();
const chrome = process.env.CHROME_PATH || "C:/Program Files/Google/Chrome/Application/chrome.exe";
const logo = `data:image/svg+xml;base64,${fs.readFileSync(path.join(root, "public/images/brand/logo.svg")).toString("base64")}`;
const outDir = path.join(root, "public/og");
fs.mkdirSync(outDir, { recursive: true });

const css = `
  * { box-sizing: border-box; }
  html, body { width: 1200px; height: 630px; margin: 0; overflow: hidden; }
  body {
    position: relative; padding: 54px 68px 50px; display: flex; flex-direction: column;
    background: #070a10; color: #fff; font-family: "Segoe UI", Arial, sans-serif;
  }
  .glow { position: absolute; border-radius: 50%; filter: blur(70px); pointer-events: none; }
  .g1 { width: 600px; height: 600px; left: -150px; top: -270px; background: #1537a8; opacity: .85; }
  .g2 { width: 520px; height: 520px; right: -160px; top: 110px; background: #1b5cff; opacity: .5; }
  .g3 { width: 400px; height: 400px; left: 440px; bottom: -250px; background: #2a8e80; opacity: .42; }
  .grid { position: absolute; inset: 0; background-image: radial-gradient(rgba(255,255,255,.16) 1.2px, transparent 1.2px); background-size: 36px 36px; opacity: .38; }
  .wave { position: absolute; inset: 0; width: 100%; height: 100%; }
  .top { position: relative; display: flex; align-items: center; justify-content: space-between; }
  .top img { width: 112px; height: auto; filter: brightness(0) invert(1); }
  .top .label { font-family: Consolas, monospace; font-size: 15px; letter-spacing: .04em; color: #cfff83; }
  .main { position: relative; margin-top: auto; }
  .eyebrow { font-family: Consolas, monospace; font-size: 17px; letter-spacing: .05em; color: #cfff83; text-transform: uppercase; }
  h1 { max-width: 1000px; margin: 19px 0 0; font-size: 78px; line-height: 1.04; letter-spacing: -.045em; font-weight: 800; }
  .sub { margin-top: 22px; font-size: 24px; line-height: 1.35; color: #cdd7e9; max-width: 820px; letter-spacing: -.01em; }
  .bottom { position: relative; display: flex; align-items: center; justify-content: space-between; margin-top: 32px; }
  .pill { display: inline-flex; background: #cfff83; color: #111; padding: 11px 20px; border-radius: 999px; font-weight: 700; font-size: 20px; }
  .domain { font-family: Consolas, monospace; color: #b6c4da; font-size: 20px; }
  .dot { display: inline-block; width: 9px; height: 9px; border-radius: 50%; background: #cfff83; margin-right: 12px; vertical-align: middle; }
  .article-title { max-width: 715px; margin-top: 20px; font-size: 58px; line-height: 1.1; font-weight: 800; letter-spacing: -.04em; }
  .article-tag { display: inline-block; width: max-content; padding: 9px 17px; border: 1px solid rgba(255,255,255,.28); border-radius: 999px; font-family: Consolas, monospace; font-size: 18px; color: #fff; background: rgba(4,9,17,.42); }
  .article-foot { margin-top: 22px; display: flex; align-items: center; gap: 18px; font-size: 22px; color: #d4ddee; }
  .article-foot .line { width: 88px; height: 3px; border-radius: 99px; background: #cfff83; }
  .article-art { position: absolute; right: 38px; bottom: 26px; width: 380px; height: 290px; opacity: .95; }
`;

const wave = `
  <svg class="wave" viewBox="0 0 1200 630" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <linearGradient id="w1" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#3262ff" stop-opacity=".8"/><stop offset="1" stop-color="#cfff83" stop-opacity="0"/></linearGradient>
      <linearGradient id="w2" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#b06bff" stop-opacity=".7"/><stop offset="1" stop-color="#38d5df" stop-opacity="0"/></linearGradient>
    </defs>
    <g fill="none" stroke-linecap="round">
      <path d="M-40 580C190 430 290 610 500 450S850 160 1040 350s120 210 250 130" stroke="url(#w1)" stroke-width="3"/>
      <path d="M-50 540C200 400 330 600 560 400S930 110 1100 300s80 160 180 150" stroke="url(#w2)" stroke-width="2" opacity=".65"/>
      <path d="M760 640C800 470 930 500 1000 380s170-130 280-80" stroke="url(#w1)" stroke-width="2" opacity=".55"/>
    </g>
  </svg>`;

function shell(content) {
  return `<!doctype html><html lang="ru"><head><meta charset="utf-8"><style>${css}</style></head><body>
    ${wave}<div class="glow g1"></div><div class="glow g2"></div><div class="glow g3"></div><div class="grid"></div>
    <div class="top"><img src="${logo}" alt="Plaix"/><span class="label">DIGITAL STUDIO · SINCE 2022</span></div>
    ${content}
  </body></html>`;
}

const defaultHtml = shell(`
  <div class="main">
    <div class="eyebrow">Веб · Мобильные · B2B · Дизайн · Продвижение</div>
    <h1>Plaix — разработка<br/>цифровых сервисов</h1>
    <div class="sub">Сайты, мобильные приложения и B2B-сервисы. Проектирование архитектуры, дизайн, разработка и запуск.</div>
    <div class="bottom"><span class="pill">100+ реализованных проектов</span><span class="domain"><span class="dot"></span>plaix.ru</span></div>
  </div>`);

const articleData = [
  {
    slug: "dating-apps-demand",
    tag: "#Продукты",
    title: "Ажиотаж вокруг приложений знакомств",
    background: "radial-gradient(circle at 78% 46%, #4f36d8 0, transparent 44%), radial-gradient(circle at 88% 70%, #2467ff 0, transparent 36%), #0a0c1c",
    art: `<div style="position:absolute;inset:0"><div style="position:absolute;right:150px;top:40px;width:180px;height:205px;border-radius:50% 50% 44% 44%;background:radial-gradient(circle at 38% 46%,#ffdcb8 0 16px,transparent 17px),linear-gradient(155deg,#f2bea0,#a86b58);box-shadow:0 20px 50px rgba(0,0,0,.3);transform:rotate(-5deg)"></div><div style="position:absolute;right:18px;top:70px;width:170px;height:195px;border-radius:50% 50% 44% 44%;background:radial-gradient(circle at 62% 46%,#ffdcb8 0 15px,transparent 16px),linear-gradient(155deg,#dcb8e8,#845296);box-shadow:0 20px 50px rgba(0,0,0,.3);transform:rotate(6deg)"></div><div style="position:absolute;right:155px;top:100px;width:76px;height:76px;border-radius:50%;background:#cfff83;color:#111;display:grid;place-items:center;font-size:38px">♥</div></div>`,
  },
  {
    slug: "from-foodtech-to-ecommerce",
    tag: "#Разработка",
    title: "Вкладываем свой опыт в платформу для интернет-магазинов",
    background: "radial-gradient(circle at 22% 18%, #1a6bff 0, transparent 50%), linear-gradient(135deg,#0a38b8,#071541)",
    art: `<div style="position:absolute;inset:20px 0 0 35px;transform:rotate(-3deg)"><div style="height:250px;border-radius:18px;background:#f4f1e8;padding:18px;color:#111;box-shadow:0 25px 50px rgba(0,0,0,.35)"><div style="font:13px Consolas,monospace;color:#6e7380;border-bottom:1px solid #d5d0c4;padding-bottom:12px">shop / витрина</div><div style="margin-top:16px;height:78px;border-radius:12px;background:linear-gradient(120deg,#075eff,#7ea8ff);padding:18px;color:#fff;font-weight:800;font-size:26px">онлайн-магазин</div><div style="display:flex;gap:10px;margin-top:14px"><div style="height:92px;flex:1;border-radius:10px;background:#ded9cc"></div><div style="height:92px;flex:1;border-radius:10px;background:#d6d1c4"></div><div style="height:92px;flex:1;border-radius:10px;background:#e7e2d6"></div></div></div></div>`,
  },
  {
    slug: "online-return",
    tag: "#Новости студии",
    title: "Возвращаемся к работе над «Онлайном»",
    background: "radial-gradient(circle at 75% 42%, #145648 0, transparent 47%), linear-gradient(135deg,#071613,#030708)",
    art: `<div style="position:absolute;inset:0"><div style="position:absolute;right:110px;top:65px;width:200px;height:200px;border-radius:50%;border:2px dashed rgba(207,255,131,.36)"></div><div style="position:absolute;right:140px;top:94px;width:143px;height:143px;border-radius:50%;border:2px solid rgba(207,255,131,.55)"></div><div style="position:absolute;right:159px;top:114px;width:105px;height:105px;border-radius:50%;background:#cfff83;display:grid;place-items:center;color:#0c1709;font-weight:800;font-size:54px;letter-spacing:-4px">ON</div></div>`,
  },
];

const browser = await chromium.launch({ executablePath: chrome, headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.setContent(defaultHtml, { waitUntil: "load" });
  await page.screenshot({ path: path.join(root, "public/og-image.jpg"), type: "jpeg", quality: 90 });
  console.log("generated public/og-image.jpg");

  for (const item of articleData) {
    const html = `<!doctype html><html lang="ru"><head><meta charset="utf-8"><style>${css}</style></head><body style="background:${item.background.replaceAll('"', "&quot;")}">
      ${wave}<div class="grid"></div>
      <div class="top"><img src="${logo}" alt="Plaix"/><span class="label">ЖУРНАЛ PLAIX</span></div>
      <div class="article-art">${item.art}</div>
      <div class="main" style="max-width:715px"><span class="article-tag">${item.tag}</span><h1 class="article-title">${item.title}</h1><div class="article-foot"><span class="line"></span><span>Статьи и новости студии · plaix.ru</span></div></div>
    </body></html>`;
    await page.setContent(html, { waitUntil: "load" });
    const target = path.join(outDir, `blog-${item.slug}.jpg`);
    await page.screenshot({ path: target, type: "jpeg", quality: 90 });
    console.log(`generated public/og/blog-${item.slug}.jpg`);
  }
} finally {
  await browser.close();
}
