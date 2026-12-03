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
- [x] OpenSEO project created at `https://seo.stackwares.com/p/2691c9fe-e153-4041-85c7-9607939713a6` with Business Overview, Current Goal, Positioning, Writing Preferences, 4 competitors, 7 key pages, GSC + GA4 linked, and 23-page site audit passed (0 errors, 0 warnings)

## Next High-Impact Growth Opportunities
- [ ] Replace `ScreenshotPlaceholder` slots in `lib/siteConfig.js` with real Liso 2 desktop & mobile WebP screenshots (`public/images/screenshots/`) and add `ImageObject` screenshots to `SoftwareApplication` JSON-LD
- [ ] Publish dedicated head-to-head comparison pages once search impressions show demand: `/vs/bitwarden`, `/vs/1password`, `/vs/vaultwarden`, `/vs/keepassxc`, `/vs/proton-pass`
- [ ] Publish developer tutorial cluster around MCP secrets security: e.g., `/guides/claude-code-mcp-secrets`, `/guides/cursor-mcp-secrets`, `/guides/cloudflare-workers-password-manager`
- [ ] Submit Liso to high-authority open-source & MCP directories (MCP official registry, Awesome MCP Servers, AlternativeTo, Privacy Guides discussion/submission, Selfh.st, GitHub topics) — third-party mentions drive AI citation share
- [ ] Publish the independent third-party security audit report when completed before GA and link it from `/cryptography`, `/security`, `/compare`, and `sameAs`/OKF
- [ ] Track first 30 days of GSC queries, GA4 `store_click` / `pricing_plan_click` funnel rates, and OpenSEO AI visibility baseline across the 24 prompts in `seo/ai-prompts.md`
