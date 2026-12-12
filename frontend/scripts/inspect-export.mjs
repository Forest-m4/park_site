import fs from 'node:fs';
import path from 'node:path';

const file = path.resolve(
  process.cwd(),
  '..',
  'design',
  'html-to-design',
  'standalone',
  process.argv[2] || '01-home.html',
);
const html = fs.readFileSync(file, 'utf8');

const fontBlock = html.match(/<style id="h2d-fonts">([\s\S]*?)<\/style>/);
const fonts = fontBlock ? fontBlock[1] : '';

console.log('file:', path.basename(file), (Buffer.byteLength(html) / 1024 / 1024).toFixed(2), 'MB');
console.log('scripts:', (html.match(/<script/g) || []).length);
console.log('styles:', (html.match(/<style/g) || []).length);
console.log('@font-face:', (fonts.match(/@font-face/g) || []).length);
console.log('font-weight:', [...new Set(fonts.match(/font-weight:[^;]+;/g) || [])].join(' '));
console.log('families:', [...new Set(fonts.match(/font-family:[^;]+;/g) || [])].join(' '));
console.log('lazy imgs:', (html.match(/loading="lazy"/g) || []).length);
console.log('eager imgs:', (html.match(/loading="eager"/g) || []).length);
console.log('non-data img refs:', (html.match(/src="(?!data:)[^"]*"/g) || []).length);
console.log('google refs:', (html.match(/fonts\.googleapis/g) || []).length);
console.log('assets refs:', (html.match(/\/assets\//g) || []).length);
console.log('image path refs:', (html.match(/\/images\//g) || []).length);
