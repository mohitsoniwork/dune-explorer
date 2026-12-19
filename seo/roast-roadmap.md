# SEO, GEO & AEO Roast Roadmap (`duneexplorer.com`)

Method: `Illyism/seo-skills` (`seo-roast`, `on-page`, `internal-linking`, `unslop-seo`, `proof-kb`)
Verdict: AI search engines and non-JS bots previously saw 30-word HTML stubs, zero pricing tables, 24 orphan money routes, and mislinked breadcrumbs; those technical, structural, and routing blockers are now shipped in code.

## 1. Fatal & Technical Fixes (Shipped)
- **Raw SSR HTML visibility for AI bots (`GPTBot`, `OAI-SearchBot`, `PerplexityBot`, `ClaudeBot`, `Bingbot`):** Upgraded `scripts/prerender-routes.mjs` + `src/data/seoSnapshots.js` so all 45 prerendered `dist/*.html` shells include semantic `<nav>`, single `<h1>`, direct 40-word answer leads, structured pricing/route `<table>`s, visible Q&As, and JSON-LD (`BreadcrumbList`, `TouristTrip`, `AggregateOffer`, `FAQPage`, `Article`).
- **Crawler access (`public/robots.txt`):** Explicitly allows `Googlebot`, `Bingbot`, `Applebot`, `OAI-SearchBot`, `GPTBot`, `ChatGPT-User`, `PerplexityBot`, `ClaudeBot`, and `Claude-SearchBot`, disallows `/api/`, and declares `https://duneexplorer.com/sitemap.xml`.
- **Soft-404 protection (`src/hooks/usePageMeta.js`, `src/pages/NotFound.jsx`):** Added `noindex, nofollow` robots meta directive on unmatched routes.
- **Zero contradictory counts (`llms.txt`):** Auto-generated `public/llms.txt` and `dist/llms.txt` during build from `destinationsList.length` (6), `experiencesData.length` (7), `PRERENDER_ROUTES` (45), and verified `seo/kb/brand-ssot.md` rates ($360-$1,400+/day).

## 2. Revenue & On-Page Fixes (Shipped)
- **Title truncation & canonical mismatch (`src/data/routeMeta.js`, `public/.htaccess`, `scripts/prerender-routes.mjs`):** All 45 routes now enforce `<= 60` character `<title>` tags (max 58) and flat `.html` prerender files with 301 trailing-slash removal to stop Apache `DirectorySlash` canonical drift.
- **Reverse internal linking (`scripts/internal-link-graph.mjs`):** Fixed `/stories` -> `/guides` breadcrumbs across all 13 guides, corrected `/experience/2` mislinks in `UsPackages.jsx` and `JapanPackages.jsx`, and injected upper-40% + body contextual links so **0 concrete money pages** remain orphaned (`24 -> 0`).
- **Answer-first leads & HTML `<table>` structure (all 13 guides):** Every guide now opens with a 40-word direct answer, includes a semantic comparison/cost/itinerary/safari `<table className="guide-table">`, and uses sentence-case buyer-question `<h2>`s.
- **Unslop editorial pass (`unslop-seo`):** Removed curly quotes, em/en dashes, unverified percentages (removed unsupported `95%` claim in `PrivateDriverGuide.jsx`), and AI filler across all 13 guides, core pages, and `src/data/*.js`.

## 3. Compounding & Off-Site Roadmap (Next Actions)
| Priority | Owner | Action |
| --- | --- | --- |
| P1 | Site Owner | Deploy updated `dist/` + `.htaccess` to MilesWeb, then test live `curl -sI https://duneexplorer.com/destinations/` (expect 301 to `/destinations`) and submit `https://duneexplorer.com/sitemap.xml` in Google Search Console & Bing Webmaster Tools. |
| P1 | Site Owner | Collect verified first-party proof for `seo/kb/proof/` (e.g. anonymized guest itinerary case studies, verified Tripadvisor/Google review count, sample custom timelines) so `proof-kb` can back guide claims with named metrics. |
| P2 | Marketing | Earn brand mentions and editorial links on destination travel blogs, Reddit `r/indiatravel`, and YouTube Rajasthan itinerary videos (`seo-geo` brand citation leverage). |
| P3 | Engineering | Optional pre-commit/CI gate running `node scripts/internal-link-graph.mjs` and `npm run build` verification check to keep `orphanMoneyPages` at 0 and titles `<= 60` chars. |
