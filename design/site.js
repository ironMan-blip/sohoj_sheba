// Icon sprite: one source for both pages. Icons are decorative (aria-hidden); every one sits next to a text label.
const P = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
const ICONS = {
  learner: `<rect x="3" y="4" width="18" height="16" rx="2" ${P}/><path d="M9 8v8h6" ${P}/>`,
  card: `<rect x="2" y="5" width="20" height="14" rx="2" ${P}/><circle cx="8" cy="11" r="2" ${P}/><path d="M5 16c.8-1.5 1.8-2 3-2s2.2.5 3 2M14 10h5M14 14h3" ${P}/>`,
  renew: `<path d="M20 11a8 8 0 0 0-14.6-4.5M4 4v4h4M4 13a8 8 0 0 0 14.6 4.5M20 20v-4h-4" ${P}/>`,
  car: `<path d="M3 16v-4l2.5-5h13L21 12v4M3 16h18M3 16v2h3v-2M18 16v2h3v-2" ${P}/><circle cx="7.5" cy="13" r="1" ${P}/><circle cx="16.5" cy="13" r="1" ${P}/>`,
  transfer: `<path d="M4 8h14l-3-3M20 16H6l3 3" ${P}/>`,
  fitness: `<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z" ${P}/><path d="M8.5 12l2.5 2.5 4.5-5" ${P}/>`,
  token: `<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z" ${P}/><path d="M9 8h6M9 12h6" ${P}/>`,
  route: `<path d="M6 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM18 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM8 18h7a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h7" ${P}/>`,
  search: `<circle cx="11" cy="11" r="7" ${P}/><path d="M20 20l-4-4" ${P}/>`,
  phone: `<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z" ${P}/>`,
  check: `<path d="M5 12.5l4.5 4.5L19 7" ${P}/>`,
  doc: `<path d="M7 3h7l5 5v13H7z" ${P}/><path d="M14 3v5h5M10 13h6M10 17h6" ${P}/>`,
  alert: `<circle cx="12" cy="12" r="9" ${P}/><path d="M12 7v6M12 16.5v.5" ${P}/>`,
  arrow: `<path d="M5 12h14M13 6l6 6-6 6" ${P}/>`,
  menu: `<path d="M4 7h16M4 12h16M4 17h16" ${P}/>`,
  pin: `<path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" ${P}/><circle cx="12" cy="9" r="2.5" ${P}/>`,
};
document.body.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${
  Object.entries(ICONS).map(([id, d]) => `<symbol id="i-${id}" viewBox="0 0 24 24">${d}</symbol>`).join('')}</svg>`);
// Served from the web, label the copy so nobody takes it for brta.gov.bd. Off under file:// so the competition
// frames that export.mjs and check.mjs render stay as designed.
if (location.protocol !== 'file:') document.body.insertAdjacentHTML('afterbegin',
  '<p class="concept" role="note">নমুনা নকশা: এটি বিআরটিএর আসল ওয়েবসাইট নয়। আসল সাইট brta.gov.bd · Design concept, not the official BRTA site</p>');

// Toolbar (text size, high contrast) and the service search. Modes live on <html> and persist per visitor.
const root = document.documentElement;
const SIZES = ['sm', 'md', 'lg'];
let saved = {};
try { const s = JSON.parse(localStorage.getItem('ss-mode')); if (s && typeof s === 'object') saved = s; } catch {} // blocked or corrupt storage: use defaults
const params = new URLSearchParams(location.search); // ?size=lg&hc=1 lets the export render a mode, without saving it
const pick = s => SIZES.includes(s) ? s : null;
const mode = { size: pick(params.get('size')) || pick(saved.size) || 'md', hc: params.has('hc') ? params.get('hc') === '1' : saved.hc === true };

function apply() {
  // a mode switch repaints every colour at once: skip the hover transitions for that frame, so nothing fades
  root.classList.add('no-anim');
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('no-anim')));
  root.classList.toggle('text-sm', mode.size === 'sm');
  root.classList.toggle('text-lg', mode.size === 'lg');
  root.classList.toggle('hc', mode.hc);
  document.querySelectorAll('[data-size]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.size === mode.size)));
  document.querySelectorAll('[data-hc]').forEach(b => b.setAttribute('aria-pressed', String(mode.hc)));
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-size],[data-hc]');
  if (!b) return;
  // only the setting clicked is saved, so a mode forced by ?size= or ?hc= never sticks
  const choice = b.dataset.size ? { size: (mode.size = b.dataset.size) } : { hc: (mode.hc = !mode.hc) };
  apply();
  try { localStorage.setItem('ss-mode', JSON.stringify({ ...saved, ...choice })); } catch {}
  saved = { ...saved, ...choice };
});
apply();

// Phone-width menu: the button shows the nav and the BSP login, which CSS hides below 760px.
const masthead = document.querySelector('.masthead');
const menuBtn = masthead?.querySelector('.menu-btn');
if (menuBtn) {
  const setMenu = open => { masthead.classList.toggle('open', open); menuBtn.setAttribute('aria-expanded', String(open)); };
  menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
  masthead.querySelector('.nav').addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && masthead.classList.contains('open')) { setMenu(false); menuBtn.focus(); }
  });
}

// Search filters the service tiles as you type; the empty state names the query and offers the helpline.
const form = document.querySelector('#service-search');
if (form) {
  const input = form.querySelector('input');
  const tiles = [...document.querySelectorAll('#services .tiles > li')];
  const empty = document.querySelector('#search-empty');
  // direction controls (RLO, isolates, marks) would let a crafted ?q= reorder the echoed text, so they never show
  const BIDI = /[\u061c\u200e\u200f\u202a-\u202e\u2066-\u2069]/g;
  const status = document.querySelector('#search-status');
  // NFC folds keyboard variants (য় as one or two code points); joiners some Bangla keyboards insert are dropped;
  // Bangla digits become ASCII and thousands commas go, so "4152", "৪১৫২" and "৪,১৫২" all match
  const norm = s => s.normalize('NFC').replace(/[\u200c\u200d]/g, '')
    .replace(/[০-৯]/g, d => d.charCodeAt(0) - 0x09e6).replace(/(\d),(?=\d)/g, '$1')
    .toLowerCase().replace(/\s+/g, ' ').trim();
  const run = () => {
    const q = norm(input.value);
    const words = q.split(' '); // every word must match, in any order: "নবায়ন লাইসেন্স", "token tax"
    let shown = 0;
    for (const li of tiles) {
      const text = norm(li.textContent + ' ' + (li.dataset.keywords || ''));
      const hit = !q || words.every(w => text.includes(w));
      li.hidden = !hit;
      shown += hit;
    }
    empty.hidden = shown > 0;
    empty.querySelector('q').textContent = input.value.replace(BIDI, '').trim();
    status.textContent = q ? (shown ? `${shown.toLocaleString('bn-BD')}টি সেবা পাওয়া গেছে` : 'কোনো সেবা পাওয়া যায়নি') : '';
  };
  input.addEventListener('input', run);
  // ?q= from a suggestion chip or a no-JS submit. Capped like the input's maxlength, since a crafted link's
  // text is echoed in the empty state. shortcut: a cap limits a spoofed message, it does not stop one.
  if (params.get('q')) { input.value = params.get('q').replace(BIDI, '').slice(0, input.maxLength); run(); }
  form.addEventListener('submit', e => { e.preventDefault(); run(); document.querySelector('#services').scrollIntoView(); });
  document.querySelector('#search-clear')?.addEventListener('click', () => { input.value = ''; run(); input.focus(); });
}

// Service page: professional / non-professional switch changes fee and document list.
document.querySelectorAll('[data-kind]').forEach(b => b.addEventListener('click', () => {
  const kind = b.dataset.kind;
  document.querySelectorAll('[data-kind]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  document.querySelectorAll('[data-for]').forEach(el => { el.hidden = el.dataset.for !== kind; });
}));
