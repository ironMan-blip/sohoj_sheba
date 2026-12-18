// Renders the 4 competition frames to PNG and to one 4-page PDF (one frame per page, page sized to the frame).
// Needs poppler (pdfunite, pdfinfo): `brew install poppler`.
import { chromium } from 'playwright';
import { execFileSync } from 'node:child_process';
import { mkdirSync, rmSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(here, '..', 'dist');
const frames = [
  ['1-home-desktop', 'home.html', 1440],
  ['2-home-mobile', 'home.html', 360],
  ['3-service-desktop', 'service.html', 1440],
  ['4-service-mobile', 'service.html', 360],
];

rmSync(out, { recursive: true, force: true });
mkdirSync(path.join(out, 'frames'), { recursive: true });
const browser = await chromium.launch();
const parts = [];
for (const [name, file, width] of frames) {
  const page = await browser.newPage({ viewport: { width, height: 800 } }); // fresh context: no saved toolbar mode
  await page.emulateMedia({ media: 'screen', reducedMotion: 'reduce' });
  await page.goto(pathToFileURL(path.join(here, file)).href, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const loaded = await page.evaluate(() => document.fonts.check('16px "Noto Sans Bengali"', 'অ'));
  if (!loaded) throw new Error(`${name}: Noto Sans Bengali did not load (check design/fonts/)`);
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  await page.screenshot({ path: path.join(out, 'frames', `${name}.png`), fullPage: true });
  const pdf = path.join(out, `${name}.pdf`);
  await page.pdf({ path: pdf, width: `${width}px`, height: `${height + 2}px`, printBackground: true, pageRanges: '1' });
  parts.push(pdf);
  console.log(`${name}: ${width} × ${height}`);
  await page.close();
}
await browser.close();

const final = path.join(out, 'shohoj-sheba-brta-redesign.pdf');
execFileSync('pdfunite', [...parts, final]);
parts.forEach(p => rmSync(p));
const pages = Number(/Pages:\s+(\d+)/.exec(execFileSync('pdfinfo', [final], { encoding: 'utf8' }))[1]);
if (pages !== 4) throw new Error(`PDF has ${pages} pages, the rules require exactly 4`);
console.log(`OK ${final}: ${pages} pages`);
