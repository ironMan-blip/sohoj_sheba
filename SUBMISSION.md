# Submission pack: a2i UI Design Challenge

Entry form: https://challenge.gov.bd/challenges/uichallenge (sign in first). Deadline 31 Dec 2026, plan to submit 29 Dec.

## Files to upload

| What | Where |
|---|---|
| 4-page PDF (1 frame per page, 2.6 MB) | `dist/shohoj-sheba-brta-redesign.pdf` |
| Figma link (Anyone with the link, can view) | https://www.figma.com/design/k8ZnHB6woUMLOxGmVB1cMF/Shohoj-Sheba-%E2%80%93-BRTA-redesign |

Rebuild the PDF with `npm run export` after any design change, then `npm run check`.

## Text for the form

**Project name:** Shohoj Sheba (সহজ সেবা): BRTA website redesign

**Website redesigned:** brta.gov.bd (Bangladesh Road Transport Authority)

**Pages:** Homepage and "Smart card driving licence" service page, desktop (1440) and mobile (360).

**Short description (English):**
Shohoj Sheba puts BRTA's citizen services first. The homepage opens with search and 8 service tiles, each showing the real fee and time taken, beside the "check results" lookups that need no login. The driving licence page replaces the current image-only process with real text: steps, a document checklist, a fee table, an FAQ and a tap-to-call 16107 helpline. An amateur/professional switch changes the fee, age limit and documents. Every page has an accessibility bar (English, text size, high contrast). All text passes 4.5:1 contrast and every tap target is at least 48px.

**সংক্ষিপ্ত বিবরণ (বাংলা):**
সহজ সেবা বিআরটিএর নাগরিক সেবাকে সামনে আনে। হোমপেজে প্রথমেই খোঁজার ঘর আর ৮টি সেবার টাইল, প্রতিটিতে আসল ফি আর কত দিন লাগে লেখা; পাশে লগইন ছাড়াই যাচাই ও ফলাফল দেখার লিংক। ড্রাইভিং লাইসেন্সের পাতায় ছবির বদলে লেখা আছে ধাপ, কাগজের তালিকা, ফির টেবিল, প্রশ্নোত্তর আর এক চাপে ১৬১০৭ হেল্পলাইনে কল। অপেশাদার/পেশাদার বদলালে ফি, বয়সসীমা আর কাগজ বদলে যায়। প্রতিটি পাতায় English, লেখার আকার আর উচ্চ কনট্রাস্টের বার আছে।

**Problems found on the live site (if the form asks):**
1. A pop-up poster with text inside an image covers the homepage.
2. On mobile, the first screen is an office picker; no BRTA service is visible.
3. The driving licence process is a single image: screen readers get nothing.
4. Fees are only in PDFs, one a scanned 2014 table.
5. Fees disagree across pages (৳4,497 vs ৳4,628).
6. Homepage tiles describe the organisation, not services.
7. The 16107 helpline is part of an image and cannot be tapped.

## Checklist

- [x] PDF has exactly 4 pages, Bangla font embedded, 2.6 MB (checked 18 Dec)
- [x] Accessibility self-test passes: 16/16 (checked 18 Dec)
- [x] Figma link is "Anyone, can view" (checked 17 Dec)
- [ ] **Figma frames match the PDF.** Not yet: Figma has the 17 Dec design; the PDF has the 18 Dec redesign (green hero, pill buttons). Re-import, delete the "নমুনা নকশা" strip the import adds, rebuild components.
- [ ] Decide whether to keep or delete the Figma page "Archive – first design" before submitting.
- [ ] Open the Figma link in a private window and check it.
- [ ] Valid mobile number and email in the form (entry is rejected without them).
- [ ] Screenshot the filled form; keep a copy of the PDF and the Figma version.
- [ ] Student or freelancer ID ready in case winners are checked.
