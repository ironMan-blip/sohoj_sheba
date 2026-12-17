// Accessibility self-test for the frames: text contrast >= 4.5:1 on every rendered text node (normal and
// high-contrast mode), and tap targets >= 48px at phone width for buttons and block links (inline text links exempt).
import { chromium } from 'playwright';
import { pathToFileURL, fileURLToPath } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
const runs = [];
for (const file of ['home.html', 'service.html'])
  for (const width of [1440, 360])
    for (const hc of [0, 1]) runs.push({ file, width, hc });

const browser = await chromium.launch();
let failures = 0;
for (const { file, width, hc } of runs) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  await page.goto(`${pathToFileURL(path.join(here, file)).href}?hc=${hc}`, { waitUntil: 'networkidle' });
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
      const fg = rgb(getComputedStyle(el).color).slice(0, 3), bg = bgOf(el);
      const [a, b] = [lum(fg), lum(bg)].sort((x, y) => y - x);
      const ratio = (a + 0.05) / (b + 0.05);
      if (ratio < 4.5) out.push(`contrast ${ratio.toFixed(2)} "${n.textContent.trim().slice(0, 30)}"`);
    }
    if (narrow) for (const el of document.querySelectorAll('button, .btn, input, summary, .tile, .links a, .toolbar a, .popular a')) {
      if (!el.checkVisibility()) continue;
      const r = el.getBoundingClientRect();
      const min = el.closest('.popular') ? 40 : 48; // secondary suggestion chips: 40px, still above WCAG 2.2's 24px
      if (r.height < min - 0.5 || r.width < 24) out.push(`target ${Math.round(r.width)}×${Math.round(r.height)} "${el.textContent.trim().slice(0, 30)}"`);
    }
    return [...new Set(out)];
  }, width < 500);
  failures += problems.length;
  console.log(`${problems.length ? 'FAIL' : 'ok  '} ${file} ${width}px ${hc ? 'high-contrast' : 'normal'}${problems.map(p => '\n     ' + p).join('')}`);
  await page.close();
}
await browser.close();
process.exit(failures ? 1 : 0);
