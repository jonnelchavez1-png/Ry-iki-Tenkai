# SITE_MAP.md

Repo: jonnelchavez1-png/Ry-iki-Tenkai (main). Live: jldechavezworks.com (Cloudflare Workers `ry-iki-tenkai`).
Read this first. Open only the file the request touches.

## Pages
| Path | File |
|---|---|
| / | index.html |
| /tools | tools.html (+ tools-gate.js) |
| /experience | experience.html |
| /projects/* | projects/<slug>.html |

## index.html sections (in order)
- #about (intro + photo/video block)
- #services: "How I can help" cards i.-vii. Card i. is the wide "Current area" card (Ongoing development chips). Card iv. = Order & supply chain coordination (circular SVG diagram + "How the loop works" in More detail).
- Featured projects (two `.project-feature` blocks): AnyJuanPOS (video), then AnyJuanApp (`.is-flip`, mirrored; sample picture, Google Play text only, no store link yet)
- #projects: "More projects" carousel (`ul.pj-track`, js/projects.js). Counter text "1-4 of 8".
- Tools, Experience, Contact (see file)

## More projects carousel order
1. Website design & build  -> /projects/website-design-build ("Service" chip; client cards hold SAMPLE content until real details are added)
2. AnyJuanMEET  -> /projects/anyjuanmeet (old /projects/anycalendario redirects here via _redirects)
3. AnyJuanPDF  -> /projects/anyjuanpdf
4. AnyJuanCLERK  -> /projects/anyjuanclerk (old /projects/document-processor redirects here via _redirects)
5. AnyJuandraft  -> /projects/anyjuandraft (old /projects/outlook-email-templates redirects here via _redirects)
6. TEGOWA  -> /projects/tegowa
7. Automation & integration tool  -> /projects/automation-integration
8. More small tools  -> /projects/small-tools

Prev/Next links at the bottom of each project page (`nav.pj-pn`) follow this order.
AnyJuanPOS (featured) has no prev/next; website-design-build's "previous" points to it and small-tools' "next" points to it.
projects/anyjuanapp.html is a "Details coming soon" stub (noindex, not in sitemap.xml). Add it to sitemap.xml and remove noindex once it has real content.
Also exists: projects/allaboutpdf.html, projects/retailer-pos.html (not in carousel).

## CSS / JS
- css/styles.css (main; diagram classes `.hs-*`), photo-intro.css (ROOT, About photo intro), css/photo-grid.css (old, no longer linked), enhancements.css, styles.css (root)
- js/main.js, projects.js, chat.js (site chatbot answers), gallery.js, photo-intro.js (ROOT; About photo intro; photos from assets/photo-grid/photos.json, final portrait = photo-19-full.webp), photo-grid.js (old, no longer linked), access.js, services.js
- Icons: assets/project-icons.svg (symbols `#i-*`)
- Cache: bump `?v=YYYYMMDD` on changed CSS/JS/icon links.

## Facts
(Jonnel to fill: employers, dates, metrics, tools. Do not invent.)
- AnyJuanPOS (confirmed by Jonnel 2026-12-20): web app only, with its own server. Works offline. Installable from the browser if the user wants it as an app on a phone.
- AnyJuanApp (confirmed 2026-12-20): app on Google Play for small businesses, no server, works offline, can save data and restore it.

## Locked
(Jonnel to fill: anything that must not change without explicit approval.)

## Pending
- AnyJuanMEET: add a live demo link if one should be public. (SVG logo applied 2026-12-20.)
- Confirm 2026-11-22 changes work after upload (card iv diagram, "Ongoing development" wording).
- Confirm 2026-11-28 photo intro and project cards work live.
- Website design & build page: card 1 is still a sample (real client later). Confirm services list (design, build, maintenance) and the "How a project goes" steps. Merged to main 2026-12-19.
- AnyJuanApp: add Google Play link, video, screenshots, fuller description; replace sample picture.
- AnyJuanPOS: the YouTube ad was not checked against the new offline wording; confirm it does not contradict it.
- After merge of 2026-12-20 changes, check on the live site: Google Fonts and the YouTube video still load (new CSP in `_headers`; if either breaks, remove the Content-Security-Policy line). The 404 page only shows if the Worker is set to `not_found_handling = 404-page` (dashboard/deploy command); until then Cloudflare's default 404 appears.
- Open from audit: phone number is still visible on pages (removed only from structured data); old branches add-anyjuanclerk-replace-document-processor and feature/anyjuandraft-portfolio not deleted.
- AI assistant: only a chip "AI assistant (in planning)" in card i.; make it a project when a demo exists.

## Log
- 2026-12-20 (branch site-updates-1220): POS page, home and Tinker now say it works offline, has its own server and can be installed from the browser. AnyJuanApp (home, stub page, Tinker): small businesses, no server, offline, save and restore data. AnyJuanMEET SVG logo applied (assets/anyjuanmeet-icon.svg replaces the PNG). Audit fixes: Content-Security-Policy and Permissions-Policy in `_headers` (tested on all pages, no violations), `/tools` removed from sitemap.xml (page is noindex), phone number removed from index.html structured data only, new noindex 404.html. CSS v=20261220a.
- 2026-12-20 (branch site-updates-1220): Unfinished items now show only a short label (Coming soon / Planned / Ongoing), with no guide text: Website design & build card 1 and intro, AnyJuanApp stub details, home AnyJuanApp media line, Tinker anyjuanapp answer, automation-integration and small-tools pages. Rule: do not add explanatory text to unfinished items.
- 2026-12-19 (branch cleanup-unused-files): removed 71 unused files (~5.3 MB): old root styles.css/services.js/enhancements.css/tools-gate.js, js/photo-grid.js + css/photo-grid.css, projects/retailer-pos.html (still redirects to AnyJuanPOS via _redirects), unused photo-grid -lg/-full variants (photo-19-full and the photo-NN.webp set stay), old POS sign-in images, offline-sync.webp, unused logos, anyjuanpdf-icon.webp. All 13 pages checked: no 404s, no JS errors.
- 2026-12-19 (branch website-design-build): Tinker (js/chat.js, v=11 on every page) now knows: website design & build (two setups: existing domain/hosting vs full setup as a separate package, pricing via Book a call or email), examples (Gladys De Chavez's portfolio and this site; client personal info/credentials are confidential), Book a call link in contact/rates answers, and the AI assistant being only "in planning". New entries: website-setup, website-examples, ai-assistant. Older pages (tools, experience, small-tools) had chat.js v=6; now v=11.
- 2026-12-19 (branch): `wrangler.jsonc` deleted (was only for Cloudflare Previews). Preview of website-design-build checked and approved by owner; ready to merge to main. Mark items Done only after the live site is confirmed.
- 2026-12-19 (branch): Phone view row now shows 4 phones at a time on desktop (CSS v=20261219b).
- 2026-12-19 (branch): Gladys card now has every page: 12 desktop slides (Home, Services, About, Work, 5 sample project windows, Credentials Training & Honors, Contact, Request CV) + 9 phone screens; her email/LinkedIn are hidden on the Contact shots; certificate images are not shown. Card 3 (jldechavezworks.com) = real Home desktop + phone shots and 2 short lines (what it is, built with). Slider keeps its slide on resize (js/wd-slider.js v=4).
- 2026-12-19 (branch website-design-build): Book a call (https://meet.jldechavezworks.com) + Email me buttons on every project page (`.cta-actions`), under the two hero buttons on Home, and in Contact (`.contact-book`). Home intro line reworded. Website page: domain/hosting section rewritten (existing domain & hosting vs full setup as a separate package; no prices stated). Gladys card: fresh screenshots rendered from her GitHub repo (commit 5e8f521; live domain is blocked in my sandbox, headings use a fallback font), no certificate images. Phone screenshots now sit in a swipeable "Phone view" row under each card's slider (`.wd-phones`, js/wd-slider.js v=2). CSS v=20261219a.
- 2026-12-18 (branch): Website design & build card 2 is Gladys De Chavez's portfolio (real screenshots in assets/websites/gladys/; her credential-certificate screenshots were left out because they are placeholders). Live at gladys.jldechavezworks.com (button + section links added). Built with: HTML, CSS, JavaScript (checked in her repo). Page has a "kept private" note: no personal info or work credentials shown. Card 1 is still a sample.
- 2026-12-18 (branch): website cards now have a screenshot slider with < > buttons, dots and a counter (one slide per page; desktop and phone slides; js/wd-slider.js, CSS `.wd-*`) and a "Visit website" button. Client cards show "Website link: to be added" until real URLs are given. To add a slide, copy a `<li class="wd-slide">` in projects/website-design-build.html.
- 2026-12-18 (branch website-design-build): POS offline claims removed (home, project page incl. offline-sync screenshot figure, chatbot). New Website design & build page + carousel slide 1 (8 slides, order changed: PDF moved up, TEGOWA moved down, prev/next updated). Second featured block AnyJuanApp + stub page. Icons #i-web, #i-app. Chatbot: websites + AnyJuanApp answers. New CSS appended (`.wd-*`, `.is-flip`, `.pj-chip.service`). Sample images: assets/website-design-build-card.webp, anyjuanapp-sample.webp, assets/websites/sample-*.webp. MEET logo trace not applied (preview only).
- 2026-11-28: Home featured AnyJuanPOS block: the photo is replaced by the embedded ad video (YouTube n6BG3G6IRag, youtube-nocookie, lazy iframe, 16:9, same column). Card is an <article>; only "View project details" links to the project page. CSS inline in index.html. Pending: confirm it plays live.
- 2026-11-28: About photo gallery replaced by the photo intro. Its css/js live in the site root (uploaded flat), index.html links /photo-intro.css and /photo-intro.js. Pending: confirm it works live.
- 2026-11-28: Smart Document Processor replaced by AnyJuanCLERK (page, 5 screenshots with sample data only, hero, card, icon, redirect, links, chatbot text). AI check is not connected yet, so the copy says so.
- 2026-11-27: AnyCALENDARIO replaced by AnyJuanMEET (page, 8 screenshots with personal details hidden, card, redirect).
- 2026-11-25: Outlook email template generator replaced by AnyJuandraft (card, page, 6 screenshots, icon, redirects, links).
- 2026-11-22: Card iv diagram made circular; "Current focus" -> "Current area"; "Currently learning" -> "Ongoing development"; AnyCALENDARIO added first in carousel + stub page; SITE_MAP.md created.
