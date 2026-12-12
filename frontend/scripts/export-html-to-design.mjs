/**
 * Экспорт всех экранов сайта в автономные HTML-файлы,
 * готовые для импорта в Figma через плагин html.to.design.
 *
 * Запуск: node scripts/export-html-to-design.mjs
 * Требует: запущенный preview-сервер на http://localhost:4173
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import puppeteer from 'puppeteer-core';

const ROOT = process.cwd();
const OUT_DIR = path.resolve(ROOT, '..', 'design', 'html-to-design');
const PAGES_DIR = path.join(OUT_DIR, 'standalone');
const BASE = process.env.PREVIEW_URL || 'http://localhost:4173';
const EDGE =
  process.env.EDGE_PATH ||
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const screens = [
  { file: '01-home', route: '/', title: 'Главная' },
  { file: '02-news', route: '/news', title: 'Новости' },
  { file: '03-news-zimniy-dzhaz', route: '/news/zimniy-dzhaz-u-bashen', title: 'Новость — Зимний джаз' },
  { file: '04-news-lavochki', route: '/news/novye-lavochki', title: 'Новость — Новые лавочки' },
  { file: '05-news-attrakciony', route: '/news/zapusk-attrakcionov-zimoy', title: 'Новость — Запуск аттракционов' },
  { file: '06-news-itogi', route: '/news/itogi-vtoroy-ocheredi', title: 'Новость — Итоги второй очереди' },
  { file: '07-news-vr', route: '/news/virtualnaya-realnost-otkrytie', title: 'Новость — Виртуальная реальность' },
  { file: '08-news-newyear', route: '/news/novogodnyaya-programma-v-parke', title: 'Новость — Новогодняя программа' },
  { file: '09-events', route: '/events', title: 'Афиша' },
  { file: '10-map', route: '/map', title: 'Карта парка' },
  { file: '11-attractions', route: '/attractions', title: 'Аттракционы' },
  { file: '12-guest-card', route: '/guest-card', title: 'Карта гостя' },
  { file: '13-about', route: '/about', title: 'О парке' },
  { file: '14-visitors', route: '/visitors', title: 'Посетителям' },
  { file: '15-documents', route: '/documents', title: 'Документы' },
  { file: '16-contacts', route: '/contacts', title: 'Контакты' },
];

const CHROME_UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

const MIME = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
};

const EXTRA_CHARS =
  'АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯабвгдеёжзийклмнопрстуфхцчшщъыьэюя' +
  'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789' +
  ' .,:;!?()[]{}«»""\'\'—–-…№₽%+/\\|@#*=&<>~^`°×·•→←↑↓';

let sharp = null;
try {
  sharp = (await import('sharp')).default;
} catch {
  console.warn('! sharp не установлен — изображения будут без пережатия');
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function countSizes(files) {
  return files.reduce(
    (acc, item) => {
      acc[item.file] = Buffer.byteLength(item.html, 'utf8');
      return acc;
    },
    {},
  );
}

async function capture(browser, screen) {
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
  await page.setUserAgent(CHROME_UA);

  await page.goto(`${BASE}${screen.route}`, { waitUntil: 'networkidle2', timeout: 90000 });

  const text = await page.evaluate(async () => {
    const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

    await document.fonts.ready;

    // прогрев: прокручиваем страницу, чтобы сработали IntersectionObserver
    const height = document.documentElement.scrollHeight;
    for (let y = 0; y < height; y += 700) {
      window.scrollTo(0, y);
      await wait(35);
    }
    window.scrollTo(0, 0);
    await wait(150);

    // принудительно раскрываем все анимации появления
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-in'));
    document.querySelectorAll('.split').forEach((el) => el.classList.add('is-in'));

    // убираем служебные оверлеи, которых нет в дизайне
    document
      .querySelectorAll('.mega, .search-dialog, .cursor-dot, .cursor-ring')
      .forEach((el) => el.remove());

    await wait(120);

    return document.body.innerText;
  });

  const html = await page.content();
  await page.close();
  return { html, text, title: screen.title, file: screen.file };
}

async function buildImageMap() {
  const dir = path.join(ROOT, 'public', 'images');
  const files = await fs.readdir(dir);
  const map = new Map();
  let before = 0;
  let after = 0;

  for (const name of files) {
    const ext = path.extname(name).toLowerCase();
    if (!MIME[ext]) continue;

    const filePath = path.join(dir, name);
    const raw = await fs.readFile(filePath);
    before += raw.length;
    let data = raw;

    if (sharp && ext === '.jpg') {
      data = await sharp(raw)
        .resize({ width: 1600, withoutEnlargement: true })
        .jpeg({ quality: 82, mozjpeg: true })
        .toBuffer();
    }
    after += data.length;

    map.set(`/images/${name}`, `data:${MIME[ext]};base64,${data.toString('base64')}`);
  }

  console.log(
    `  images: ${map.size} файлов, ${(before / 1024 / 1024).toFixed(2)} MB -> ${(after / 1024 / 1024).toFixed(2)} MB`,
  );
  return map;
}

async function buildFonts(text) {
  const chars = [...new Set((text + EXTRA_CHARS).split(''))].join('');
  const url =
    'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600' +
    '&family=Onest:wght@400;500;600;700' +
    '&family=Unbounded:wght@400;500;600;700;800' +
    `&display=swap&text=${encodeURIComponent(chars)}`;

  const response = await fetch(url, { headers: { 'User-Agent': CHROME_UA } });
  if (!response.ok) throw new Error(`Google Fonts: HTTP ${response.status}`);

  let css = await response.text();
  const urls = [...new Set([...css.matchAll(/url\((https:[^)]+)\)/g)].map((m) => m[1]))];

  let bytes = 0;
  for (const fontUrl of urls) {
    const fontResponse = await fetch(fontUrl, { headers: { 'User-Agent': CHROME_UA } });
    if (!fontResponse.ok) throw new Error(`Font file: HTTP ${fontResponse.status}`);
    const buffer = Buffer.from(await fontResponse.arrayBuffer());
    bytes += buffer.length;
    const type = fontUrl.endsWith('.woff2') ? 'font/woff2' : 'font/ttf';
    css = css.split(fontUrl).join(`data:${type};base64,${buffer.toString('base64')}`);
  }

  console.log(
    `  fonts: ${urls.length} файлов, ${(bytes / 1024).toFixed(0)} KB (подмножество под текст сайта)`,
  );
  return css;
}

function extractCss(html) {
  const match = html.match(/<link[^>]+rel="stylesheet"[^>]+href="([^"]+)"[^>]*>/i);
  return match ? match[1] : null;
}

function inlinePage(rawHtml, { css, fontCss, images, title, keepGoogleFonts }) {
  let html = rawHtml;

  html = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  html = html.replace(/<link[^>]+rel="(?:modulepreload|preconnect|dns-prefetch)"[^>]*>/gi, '');
  html = html.replace(/\s*<link[^>]+rel="stylesheet"[^>]*>/gi, '');
  if (!keepGoogleFonts) {
    html = html.replace(/\s*<link[^>]+fonts\.googleapis\.com[^>]*>/gi, '');
  }

  const fontsStyle = fontCss ? `<style id="h2d-fonts">${fontCss}</style>` : '';
  const siteStyle = css ? `<style id="h2d-site">${css}</style>` : '';
  const baseStyle = `<style id="h2d-base">
html{scroll-behavior:auto!important}
*,*::before,*::after{animation:none!important;transition:none!important}
.reveal{opacity:1!important;transform:none!important;clip-path:none!important;filter:none!important}
.split-word>span{transform:none!important;opacity:1!important}
.mega,.search-dialog,.cursor-dot,.cursor-ring{display:none!important}
</style>`;

  html = html.replace('</head>', `${baseStyle}${siteStyle}${fontsStyle}</head>`);

  html = html.replace(
    /<title>[^<]*<\/title>/i,
    `<title>Парк Белинского — ${title}</title>`,
  );

  // html.to.design не прокручивает страницу — грузим все картинки сразу
  html = html.replace(/loading="lazy"/g, 'loading="eager"');

  html = html.replace(/\/images\/([A-Za-z0-9._-]+)/g, (whole, name) => {
    return images.get(`/images/${name}`) ?? whole;
  });

  return html;
}

async function main() {
  await fs.mkdir(PAGES_DIR, { recursive: true });

  console.log('1/4 Снимаю DOM всех экранов через headless Edge…');
  const browser = await puppeteer.launch({
    executablePath: EDGE,
    headless: true,
    args: ['--no-sandbox', '--disable-gpu', '--force-device-scale-factor=1'],
  });

  const captured = [];
  try {
    for (const screen of screens) {
      process.stdout.write(`  ${screen.route} … `);
      const result = await capture(browser, screen);
      captured.push(result);
      console.log(`${(result.html.length / 1024).toFixed(0)} KB`);
    }
  } finally {
    await browser.close();
  }

  console.log('2/4 Собираю изображения…');
  const images = await buildImageMap();

  console.log('3/4 Собираю шрифты…');
  let fontCss = '';
  let keepGoogleFonts = false;
  try {
    fontCss = await buildFonts(captured.map((item) => item.text).join(' '));
  } catch (error) {
    keepGoogleFonts = true;
    console.warn(`  ! шрифты не встроены (${error.message}), оставляю ссылку на Google Fonts`);
  }

  const css = await fs.readFile(
    path.join(ROOT, 'dist', 'assets', (await fs.readdir(path.join(ROOT, 'dist', 'assets'))).find((f) => f.endsWith('.css'))),
    'utf8',
  );

  console.log('4/4 Пишу HTML-файлы…');
  const written = [];
  for (const item of captured) {
    const html = inlinePage(item.html, {
      css,
      fontCss,
      images,
      title: item.title,
      keepGoogleFonts,
    });
    const target = path.join(PAGES_DIR, `${item.file}.html`);
    await fs.writeFile(target, html, 'utf8');
    written.push({ file: `${item.file}.html`, html });
    console.log(`  ${item.file}.html — ${(Buffer.byteLength(html) / 1024).toFixed(0)} KB`);
  }

  const total = countSizes(written);
  const totalBytes = Object.values(total).reduce((a, b) => a + b, 0);
  console.log(`\nГотово: ${written.length} экранов, ${(totalBytes / 1024 / 1024).toFixed(1)} MB суммарно`);
  console.log(`Папка: ${PAGES_DIR}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
