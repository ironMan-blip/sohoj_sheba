# Shohoj Sheba (সহজ সেবা)

**Government services, one tap away.**

A redesign of **brta.gov.bd** (Bangladesh Road Transport Authority), made as a solo entry for the a2i **UI Design Challenge** ([challenge.gov.bd/challenges/uichallenge](https://challenge.gov.bd/challenges/uichallenge)).

The designs are written as plain HTML/CSS/JS. A Playwright script renders them to the 4 frames and the 4-page PDF that the challenge needs, and a second script checks accessibility.

## The challenge

| | |
|---|---|
| Organizer | Aspire to Innovate (a2i). Contact: innovation@a2i.gov.bd |
| Task | Redesign any existing Bangladesh government website |
| Window | Submissions opened 7 Dec 2026; deadline 31 Dec 2026 (target: submit 29 Dec) |
| Deliverables | Homepage (desktop + mobile) and one inner page (desktop + mobile) as 4 editable Figma frames; one PDF with exactly 4 pages; a Figma link set to "Anyone with the link – Can view" |
| Asks for | A modern card and tile layout, simple and clear service information, accessibility for all citizens |
| Prize | A high-performance GPU for each of the top 3 entries |

The full plan, schedule and submission checklist are in [`shohoj-sheba-plan.html`](shohoj-sheba-plan.html) (PDF: [`shohoj-sheba-plan.pdf`](shohoj-sheba-plan.pdf)).

## What was redesigned

- **Home page** ([`design/home.html`](design/home.html)): search and 8 service tiles first, each with its real fee and time taken. The "যাচাই ও ফলাফল" lookups, which need no login, sit beside the search.
- **Inner page: Smart card driving licence** ([`design/service.html`](design/service.html)): steps, document checklist, fee table, FAQ, a tap-to-call helpline and an "এই পাতায়" (on this page) jump list. An amateur/professional switch changes the fee, the age limit and the documents. The frame also shows an error state ("বিএসপি সাড়া না দিলে").
- **Accessibility bar on every page:** English, অ− অ অ+ (text size) and উচ্চ কনট্রাস্ট (high contrast). The modes are remembered between visits. The home frame has an inset with four states: high contrast, larger text, English and empty search.
- **Live service search:** every word must match, in any order ("নবায়ন লাইসেন্স", "token tax"), with an empty state when nothing matches.
- **Bangla first:** Noto Sans Bengali, line height 1.65 so conjuncts are not clipped, and tiles tested with the longest real labels.
- **Marked as a concept when hosted:** served over http(s), each page shows a "নমুনা নকশা / Design concept, not the official BRTA site" bar and carries `noindex`. Opened from `file://` (as the export and check do), the bar is off so the frames stay as designed.

Each page is responsive and gives two frames: **1440** (desktop) and **360** (mobile, common for Android in Bangladesh).

## Problems found on the live site

Audit of brta.gov.bd on 17 Dec 2026. Screenshots are in [`design/audit/`](design/audit/).

1. A pop-up poster, with its text inside an image, covers the homepage on load.
2. On mobile, the first screen is an office picker. No BRTA service is visible.
3. The whole driving licence process is an image, so screen readers, search and copy get nothing.
4. Fees are only in downloadable PDFs. One of them is a scanned 2014 table with no text layer.
5. Fees disagree across pages (৳4,497 vs ৳4,628 for the amateur smart card licence).
6. Homepage tiles describe the organisation, not citizen services.
7. The 16107 helpline is part of an image, so it cannot be tapped to call.
8. About 250 homepage links. Some point to "#", and one downloads NVDA 2020.4.
9. Labels mix Bangla and English, and one item is linked three times.

The details, how the redesign answers each problem, and the content sources (with the dates they were checked) are in [`design/README.md`](design/README.md).

## Project structure

```
.
├── shohoj-sheba-plan.html / .pdf   Challenge plan, schedule, checklist
├── design/
│   ├── tokens.css      Design system: colours, Bangla type scale, spacing, 48px tap target, components, high-contrast and text-size modes
│   ├── site.js         Icon sprite, accessibility toolbar, live service search with empty state, amateur/professional switch
│   ├── home.html       Home page
│   ├── service.html    Smart card driving licence page
│   ├── export.mjs      Renders frames and the 4-page PDF
│   ├── check.mjs       Accessibility self-test
│   ├── fonts/          Self-hosted Noto Sans Bengali (Bengali + Latin subsets, woff2) and its OFL licence
│   ├── audit/          Screenshots of the live site's problems
│   └── README.md       Audit, design decisions, content sources, Figma steps
└── dist/
    ├── frames/         1-home-desktop, 2-home-mobile, 3-service-desktop, 4-service-mobile (PNG)
    └── shohoj-sheba-brta-redesign.pdf   The 4-page submission PDF
```

## Class diagram

The project has no real classes. Each box is a file, with its main data and functions.

```mermaid
classDiagram
  class tokens_css {
    colours, type scale, spacing
    .text-sm / .text-lg
    .hc (high contrast)
  }
  class site_js {
    ICONS
    mode: size, hc
    apply()
    concept label
    search run()
    kind switch()
  }
  class home_html {
    search
    8 service tiles
    lookups
  }
  class service_html {
    steps, documents, fees
    FAQ, helpline
    amateur/professional switch
  }
  class export_mjs {
    render 4 frames to PNG
    join into 4-page PDF
  }
  class check_mjs {
    contrast >= 4.5:1
    tap target >= 48px
  }
  home_html --> tokens_css : styles
  home_html --> site_js : script
  service_html --> tokens_css : styles
  service_html --> site_js : script
  export_mjs ..> home_html : renders
  export_mjs ..> service_html : renders
  check_mjs ..> home_html : tests
  check_mjs ..> service_html : tests
```

## Setup

Needs Node.js and, for the export, poppler (`pdfunite`, `pdfinfo`).

```sh
npm install
npx playwright install chromium
brew install poppler
```

The Noto Sans Bengali font is self-hosted in `design/fonts/` (SIL OFL 1.1), so the export works offline.

To view the designs, open `design/home.html` or `design/service.html` in a browser. Add `?size=lg` or `?hc=1` to the URL to open a page in larger text or high contrast.

## Commands

| Command | What it does |
|---|---|
| `npm run export` | Renders the 4 frames to `dist/frames/*.png` and joins them into `dist/shohoj-sheba-brta-redesign.pdf`, one frame per page, each page sized to its frame. Fails if the font does not load or the PDF does not have exactly 4 pages. |
| `npm run check` | Accessibility self-test: text contrast of at least 4.5:1 on every visible text node, in normal and high-contrast mode, at 1440 and 360 widths; and 48px tap targets at 360. |

## Into Figma

1. Run `npm run export`.
2. In Figma, use the **html.to.design** plugin to import each page at 1440 and at 360 wide. This gives 4 frames with editable text layers.
3. Install **Noto Sans Bengali** so the text does not fall back to another font.
4. Turn the header, toolbar, tile, alert and footer into Auto Layout components. Name the frames "Home – Desktop", "Home – Mobile", "Service – Desktop" and "Service – Mobile".
5. Set sharing to "Anyone with the link – Can view", and test the link in a private window.

## Before submitting

- The PDF has exactly 4 pages, all text is readable, and the file is small.
- The Figma link is view-only for anyone with the link, and its layers are editable.
- The entry form has a valid mobile number and email.
- Keep a screenshot of the filled form and copies of the PDF and the Figma version.

The full checklist and the open questions for a2i are in the plan.
