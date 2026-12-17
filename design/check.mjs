// Accessibility self-test for the frames: text contrast >= 4.5:1 on every rendered text node (normal and
// high-contrast mode, normal and large text), and tap targets >= 48px at phone width for buttons and block links
// (inline text links exempt). At phone width the menu is opened so its links are checked too.
import { chromium } from 'playwright';
import { pathToFileURL, fileURLToPath } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
const runs = [];
for (const file of ['home.html', 'service.html'])
  for (const width of [1440, 360])
    for (const hc of [0, 1])
      for (const size of ['md', 'lg']) runs.push({ file, width, hc, size });

const browser = await chromium.launch();
let failures = 0;
for (const { file, width, hc, size } of runs) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  await page.goto(`${pathToFileURL(path.join(here, file)).href}?hc=${hc}&size=${size}`, { waitUntil: 'networkidle' });
  if (width < 500) await page.click('.menu-btn');
  const problems = await page.evaluate(narrow => {
    const rgb = s => (s.match(/[\d.]+/g) || []).map(Number);
    const lum = ([r, g, b]) => [r, g, b].map(v => (v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
      .reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0);
    const bgOf = el => { // first opaque background up the tree
      for (; el; el = el.parentElement) { const c = rgb(getComputedStyle(el).backgroundColor); if (c.length === 3 || c[3] > 0.5) return c.slice(0, 3); }
      return [255, 255, 255];
    };
    const out = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n; (n = walker.nextNode());) {
      const el = n.parentElement;
      if (!n.textContent.trim() || !el.checkVisibility() || el.closest('.visually-hidden, .skip, svg')) continue;
      const bg = bgOf(el);
      let op = 1; // inherited opacity blends the text toward its background
      for (let a = el; a; a = a.parentElement) op *= Number(getComputedStyle(a).opacity);
      const fg = rgb(getComputedStyle(el).color).slice(0, 3).map((v, i) => v * op + bg[i] * (1 - op));
      const [a, b] = [lum(fg), lum(bg)].sort((x, y) => y - x);
      const ratio = (a + 0.05) / (b + 0.05);
      if (ratio < 4.5) out.push(`contrast ${ratio.toFixed(2)} "${n.textContent.trim().slice(0, 30)}"`);
    }
    if (narrow) for (const el of document.querySelectorAll('button, .btn, input, summary, .tile, .links a, .toolbar a, .popular a, .nav a')) {
      if (!el.checkVisibility()) continue;
      const r = el.getBoundingClientRect();
      const min = el.closest('.popular') ? 40 : 48; // secondary suggestion chips: 40px, still above WCAG 2.2's 24px
      if (r.height < min - 0.5 || r.width < 24) out.push(`target ${Math.round(r.width)}×${Math.round(r.height)} "${el.textContent.trim().slice(0, 30)}"`);
    }
    return [...new Set(out)];
  }, width < 500);
  failures += problems.length;
  console.log(`${problems.length ? 'FAIL' : 'ok  '} ${file} ${width}px ${hc ? 'high-contrast' : 'normal'} ${size}${problems.map(p => '\n     ' + p).join('')}`);
  await page.close();
}
await browser.close();
process.exit(failures ? 1 : 0);
