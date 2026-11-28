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
- Featured project: AnyJuanPOS (`.project-feature`)
- #projects: "More projects" carousel (`ul.pj-track`, js/projects.js). Counter text "1-4 of 7".
- Tools, Experience, Contact (see file)

## More projects carousel order
1. AnyJuanMEET  -> /projects/anyjuanmeet (old /projects/anycalendario redirects here via _redirects)
2. TEGOWA  -> /projects/tegowa
3. AnyJuanCLERK  -> /projects/anyjuanclerk (old /projects/document-processor redirects here via _redirects)
4. AnyJuandraft  -> /projects/anyjuandraft (old /projects/outlook-email-templates redirects here via _redirects)
5. AnyJuanPDF  -> /projects/anyjuanpdf
6. Automation & integration tool  -> /projects/automation-integration
7. More small tools  -> /projects/small-tools

Prev/Next links at the bottom of each project page (`nav.pj-pn`) follow this order.
AnyJuanPOS (featured) has no prev/next; AnyJuanMEET's "previous" points to it and small-tools' "next" points to it.
Also exists: projects/allaboutpdf.html, projects/retailer-pos.html (not in carousel).

## CSS / JS
- css/styles.css (main; diagram classes `.hs-*`), photo-intro.css (ROOT, About photo intro), css/photo-grid.css (old, no longer linked), enhancements.css, styles.css (root)
- js/main.js, projects.js, chat.js (site chatbot answers), gallery.js, photo-intro.js (ROOT; About photo intro; photos from assets/photo-grid/photos.json, final portrait = photo-19-full.webp), photo-grid.js (old, no longer linked), access.js, services.js
- Icons: assets/project-icons.svg (symbols `#i-*`)
- Cache: bump `?v=YYYYMMDD` on changed CSS/JS/icon links.

## Facts
(Jonnel to fill: employers, dates, metrics, tools. Do not invent.)

## Locked
(Jonnel to fill: anything that must not change without explicit approval.)

## Pending
- AnyJuanMEET: send the SVG logo for a sharper icon (current one is cropped from a screenshot). Add a live demo link if one should be public.
- Confirm 2026-11-22 changes work after upload.

## Log
- 2026-11-28: Home featured AnyJuanPOS block: the photo is replaced by the embedded ad video (YouTube n6BG3G6IRag, youtube-nocookie, lazy iframe, 16:9, same column). Card is an <article>; only "View project details" links to the project page. CSS inline in index.html. Pending: confirm it plays live.
- 2026-11-28: About photo gallery replaced by the photo intro. Its css/js live in the site root (uploaded flat), index.html links /photo-intro.css and /photo-intro.js. Pending: confirm it works live.
- 2026-11-28: Smart Document Processor replaced by AnyJuanCLERK (page, 5 screenshots with sample data only, hero, card, icon, redirect, links, chatbot text). AI check is not connected yet, so the copy says so.
- 2026-11-27: AnyCALENDARIO replaced by AnyJuanMEET (page, 8 screenshots with personal details hidden, card, redirect).
- 2026-11-25: Outlook email template generator replaced by AnyJuandraft (card, page, 6 screenshots, icon, redirects, links).
- 2026-11-22: Card iv diagram made circular; "Current focus" -> "Current area"; "Currently learning" -> "Ongoing development"; AnyCALENDARIO added first in carousel + stub page; SITE_MAP.md created.
