/**
 * Export index.html to a print-ready A4 PDF with live hyperlinks.
 *
 *   npm install --no-save playwright
 *   npx playwright install chromium
 *   node tools/build-pdf.mjs
 *
 * Output: "מדריך רומניה - טיול משפחתי.pdf" in the repo root (~14 pages, gitignored).
 */
import { chromium } from 'playwright';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, resolve } from 'node:path';
import { existsSync } from 'node:fs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const source = resolve(root, 'index.html');
const output = resolve(root, 'מדריך רומניה - טיול משפחתי.pdf');

if (!existsSync(source)) {
  console.error(`index.html not found at ${source}`);
  process.exit(1);
}

const browser = await chromium.launch();
const page = await browser.newPage();

const errors = [];
page.on('pageerror', (e) => errors.push(e.message));

// networkidle matters: the Assistant webfont must finish loading, or the PDF
// falls back to Arial and the Hebrew looks wrong.
await page.goto(pathToFileURL(source).href, { waitUntil: 'networkidle' });
await page.waitForTimeout(1500);

await page.emulateMedia({ media: 'print' });
await page.pdf({
  path: output,
  format: 'A4',
  printBackground: true,
  margin: { top: '0', bottom: '0', left: '0', right: '0' },
});

await browser.close();

if (errors.length) {
  console.warn('Page errors during render:', errors);
}
console.log(`Wrote ${output}`);
