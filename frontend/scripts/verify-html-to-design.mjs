import fs from 'node:fs/promises';
import path from 'node:path';
import puppeteer from 'puppeteer-core';

const OUT = path.resolve(process.cwd(), '..', 'design', 'html-to-design', 'standalone');
const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const files = (await fs.readdir(OUT)).filter((f) => f.endsWith('.html')).sort();

const browser = await puppeteer.launch({ executablePath: EDGE, headless: true, args: ['--no-sandbox'] });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });

for (const file of files) {
  const url = 'file:///' + path.join(OUT, file).replace(/\\/g, '/');
  await page.goto(url, { waitUntil: 'load', timeout: 60000 });
  await page.evaluate(() => document.fonts.ready);
  await new Promise((r) => setTimeout(r, 250));

  const info = await page.evaluate(() => {
    const imgs = [...document.images];
    const external = [...document.querySelectorAll('[src], [href]')]
      .map((el) => el.getAttribute('src') || el.getAttribute('href'))
      .filter((v) => v && !v.startsWith('data:') && !v.startsWith('#'));
    const h1 = document.querySelector('h1');
    const revealHidden = [...document.querySelectorAll('.reveal')].filter(
      (el) => getComputedStyle(el).opacity === '0',
    ).length;
    return {
      title: document.title,
      height: document.documentElement.scrollHeight,
      width: document.documentElement.scrollWidth,
      imgs: imgs.length,
      broken: imgs.filter((i) => !i.complete || i.naturalWidth === 0).length,
      external: [...new Set(external)].slice(0, 8),
      h1: h1 ? h1.textContent?.slice(0, 60) : null,
      font: h1 ? getComputedStyle(h1).fontFamily : null,
      revealHidden,
      bg: getComputedStyle(document.body).backgroundColor,
    };
  });

  console.log(
    `${file}: ${info.width}x${info.height}, imgs ${info.imgs - info.broken}/${info.imgs}, reveal-hidden ${info.revealHidden}, ext ${info.external.length ? info.external.join(' | ') : 'none'}`,
  );
  console.log(`   h1: ${info.h1} | font: ${info.font} | bg: ${info.bg}`);
}

await browser.close();
