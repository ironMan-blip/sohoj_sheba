# Shohoj Sheba: BRTA redesign

The a2i UI Design Challenge entry, built from `shohoj-sheba-plan.html`.
Site chosen: **brta.gov.bd** (Bangladesh Road Transport Authority). It has many citizen services and a cluttered UI, and the plan suggested it first.
Inner page: **Smart card driving licence** (`service.html`).

## Files

| File | What it is |
|---|---|
| `tokens.css` | Design system: colours, Bangla type scale, spacing, the 48px tap target, buttons, tiles, toolbar, alerts, footer, and the high-contrast and text-size modes |
| `site.js` | Icon sprite, toolbar (text size, high contrast, remembered between visits), live service search with an empty state, and the amateur/professional switch |
| `home.html` / `service.html` | The two pages. Each one is responsive and gives two frames: 1440 desktop and 360 mobile |
| `export.mjs` | `npm run export` renders the 4 frames to `dist/frames/*.png` and to `dist/shohoj-sheba-brta-redesign.pdf`. The PDF has one frame per page, each page sized to its frame, and the script fails if the PDF does not have exactly 4 pages |
| `check.mjs` | `npm run check` is the accessibility self-test. It checks text contrast of at least 4.5:1 on every visible text node, in normal and high-contrast mode, at 1440 and 360 widths. It also checks for 48px tap targets at 360 |
| `audit/` | Screenshots of the live site's problems, taken 17 Dec 2026 |

Setup: `npm install`, plus `brew install poppler` for `pdfunite`/`pdfinfo`. The Noto Sans Bengali font is self-hosted in `design/fonts/`, so export works offline.

## Audit of brta.gov.bd (17 Dec 2026)

1. **A pop-up covers the homepage on load**, on desktop and on mobile. It is a campaign poster, and its text is inside an image (`audit/1-home-popup.jpg`).
2. **On mobile the first screen is the national-portal office picker** (three dropdowns and a "দেখুন" button). No BRTA service is visible (`audit/2-home-mobile.jpg`).
3. **The whole driving licence process is an image.** The page's readable text is only its title, so screen readers, search and copy get nothing (`audit/3-licence-page-text-as-image.jpg`).
4. **Fees are only in downloadable PDFs.** The page says "ফাইল প্রিভিউ ওয়েব ব্রাউজারে সমর্থিত নয়", and the "বিভিন্ন ফিস" PDF is a scanned 2014 table with no text layer (`audit/4-fees-pdf-only.jpg`).
5. **Fees on the site disagree with each other.** For the smart card licence, the process page says ৳4,497 (amateur) and ৳2,772 (professional). The citizen charter says ৳4,628 and ৳2,832.
6. **Homepage tiles describe the organisation, not citizen services.** The tiles are আমাদের সম্পর্কে, মানব সম্পদ, শুদ্ধাচার কৌশল and GPMS. Licence and registration are only in the mega-menu.
7. **The helpline (16107) in the header is part of an image**, so it cannot be tapped to call.
8. **The homepage has about 250 links.** Several of them only point to "#" (চুক্তিসমূহ, অর্জন…), and the "স্ক্রিন রিডার ডাউনলোড করুন" link downloads NVDA 2020.4.
9. **Labels mix Bangla and English**, for example "FAQ (সচরাচর জিজ্ঞাসিত প্রশ্নাবলি)" and "GPMS". The same item (সেবা প্রদান প্রতিশ্রুতি) is linked three times.

## How the redesign answers it

- **Search and 8 service tiles come first.** Each tile shows the real fee and time taken. The "যাচাই ও ফলাফল" lookups, which need no login, sit beside the search.
- **The service page is plain HTML.** It has steps, a document checklist, a fee table, an FAQ and a tap-to-call helpline. The amateur/professional switch changes the fee, the age limit and the required documents.
- **The accessibility bar is on every page:** English, অ− অ অ+, and উচ্চ কনট্রাস্ট. The home frame has an inset with four states: high contrast, larger text, English, and empty search. The service frame shows the error state ("বিএসপি সাড়া না দিলে").
- **Bangla first.** Line height is 1.65 so conjuncts are not clipped. Tiles were tested with the longest real labels ("শিক্ষানবিশ ড্রাইভিং লাইসেন্স", "ফিটনেস সনদ ইস্যু ও নবায়ন").

## Content sources (checked 17 Dec 2026)

- **Fees, documents, ages and steps:** brta.gov.bd "ড্রাইভিং লাইসেন্স পাওয়ার প্রক্রিয়া" (updated 30 Jun 2026).
- **Learner, retest and renewal fees and timings:** BRTA citizen charter PDF (page updated 26 Nov 2026).
- **Motorcycle registration ৳9,313 and fitness ৳1,892:** the citizen charter.
- **Route permit application fee ৳150:** the "বিভিন্ন ফিস" 2014 table.
- **Helpline 16107 / +880 9610 990998:** the brta.gov.bd header image.
- **Notices:** the brta.gov.bd homepage, 17 Dec 2026.

Where the site disagrees with itself (item 5), the design uses the process page's figures, because that page is newer and gives the validity periods.

## Hosting it

The pages copy BRTA's look and link to its real login, so a hosted copy must not pass for the official site:

- Over http(s), `site.js` adds a "নমুনা নকশা / Design concept" strip on top. It stays off under `file://`, so the exported frames are unchanged. Both pages also carry `noindex`.
- A `<meta>` CSP cannot forbid framing. Have the host send these headers so another site cannot embed the pages:
  `Content-Security-Policy: frame-ancestors 'none'` and `X-Frame-Options: DENY`.

## Into Figma

1. Run `npm run export`.
2. In Figma, use the **html.to.design** plugin to import each page twice: once at 1440 and once at 360 wide. This gives 4 frames with editable text layers.
3. Install **Noto Sans Bengali** (Google Fonts) so the text does not fall back to another font.
4. Turn the header, toolbar, tile, alert and footer into components with Auto Layout (the plan's step for Dec 19–20). Then name the frames "Home – Desktop", "Home – Mobile", "Service – Desktop" and "Service – Mobile".
5. Set sharing to "Anyone with the link – Can view", and open the link in a private window to test it.
