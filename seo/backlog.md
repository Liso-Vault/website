# Liso SEO / AEO / GEO Backlog

Last updated: 2026-12-03

## Completed
- [x] SSR / agent-readability fixes across FAQ (`<details>`), Dev/MCP tabs, Pricing (annual + monthly static HTML), and ScreenshotPlaceholder
- [x] Unified JSON-LD `@graph` (`Organization`, `WebSite`, `SoftwareApplication` + 7 `Offer`s, `BreadcrumbList`, `FAQPage`, `HowTo`, `TechArticle`, `speakable`)
- [x] 7 dedicated topical cluster pages (`/pricing`, `/cli-mcp`, `/self-host`, `/cryptography`, `/compare`, `/migrate`, `/support`)
- [x] Automated `prebuild` generation of `robots.txt` (with `Content-Signal`), `sitemap.xml`, `llms.txt`, `llms-full.txt`, `pricing.md`, `SKILL.md`, `.well-known/ai-catalog.json`, 11 per-page `*.md` mirrors, and 10 OKF v0.1 files
- [x] HTTP `Link` headers, explicit `Content-Type` headers, and immutable static caching in `public/_headers`
- [x] `app.lisovault.com` robots.txt, Open Graph, `WebApplication` JSON-LD, and `<noscript>` fallback (with zero tracking)
- [x] Google Search Console domain verification (`sc-domain:lisovault.com`) + `sitemap.xml` submitted (11 URLs discovered)
- [x] Bing Webmaster Tools verification (`https://lisovault.com/` via Cloudflare DNS CNAME) + `sitemap.xml` submitted
- [x] GA4 web stream (`G-BGFBXHM31H`) configured for `https://lisovault.com`, linked to GSC, Key Events (`store_click`, `cta_click`, `pricing_plan_click`) registered, and wired for marketing funnel events (strictly `lisovault.com` only, GPC-honoring)
- [x] IndexNow key (`b4ebbd96b104d3b898168d8307005596`) + automated snapshot/diff deploy ping (`scripts/indexnow.mjs`, verified HTTP 200 for all 11 URLs)
- [x] OpenSEO project created at `https://seo.stackwares.com/p/2691c9fe-e153-4041-85c7-9607939713a6` with Business Overview, Current Goal, Positioning, Writing Preferences, 4 competitors, key pages, GSC + GA4 linked, and site audit clean
- [x] Replaced `ScreenshotPlaceholder` slots in `lib/siteConfig.js` with real Liso 2 Retina WebP captures (`public/images/screenshots/{desktop-vault,desktop-sharing,mobile-vault}.webp`) and wired `ImageObject` screenshots into `SoftwareApplication` JSON-LD
- [x] Fixed heading-level skips (`pricing.html` & footer nav headings) for 100% sequential heading outlines across all 20 HTML pages
- [x] Published 5 dedicated 1-on-1 comparison pages (`/vs/bitwarden`, `/vs/vaultwarden`, `/vs/1password`, `/vs/keepassxc`, `/vs/proton-pass`) and 3 developer/self-host guides (`/guides/claude-code-mcp-secrets`, `/guides/cursor-mcp-secrets`, `/guides/cloudflare-workers-password-manager`) with per-page `.md` mirrors, `HowTo`/`FAQPage`/`TechArticle` JSON-LD, and HTTP `Link` headers
- [x] Prepared directory submission kit (`seo/directories/listing-kit.md`, `positioning-variants.md`, `submission-tracker.csv`) and added `glama.json` + `server.json` to `liso-fluttter/public-root/`
- [x] Completed App Store & Google Play offline ASO audit (`seo/aso-audit.md`) and optimized `liso-fluttter/metadata/{asc,gplay}/en-US/`

## Next High-Impact Growth Opportunities
- [ ] Execute directory submissions from `seo/directories/submission-tracker.csv` (Tier 4 MCP registries first after tagging first CLI release, then AlternativeTo, Selfh.st, awesome-selfhosted, DevHunt, BetaList, Crunchbase, Wikidata)
- [ ] Publish Liso 2.0 to App Store & Google Play with the optimized `metadata/{asc,gplay}/en-US` copy, localized across Liso's 34 supported languages (`asc-localize-metadata` + `gplay-metadata-sync`) and captioned screenshots
- [ ] Flip `available: true` in `lib/siteConfig.js` as Windows, Linux, Chrome/Firefox extension, and `liso` CLI releases ship
- [ ] Publish Stackwares' Google OAuth client (`578003999476`) out of Testing mode in Google Cloud Console so OpenSEO's GSC/GA4 tokens don't expire weekly
- [ ] Submit `https://lisovault.com/` manually at `https://search.brave.com/submit-url`
- [ ] Publish the independent third-party security audit report when completed before GA and link it from `/cryptography`, `/security`, `/compare`, and `sameAs`/OKF
- [ ] Review first 30 days of GSC queries, GA4 `store_click` / `pricing_plan_click` funnel rates, and OpenSEO AI visibility baseline across the 24 prompts in `seo/ai-prompts.md`
