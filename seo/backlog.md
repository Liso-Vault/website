# Liso SEO / AEO / GEO Backlog

Last updated: 2026-12-04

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

- [x] Submitted `https://lisovault.com/` to Brave Search (`search.brave.com/submit-url`), launched `/blog` + 4 posts + `/rss.xml`, and shipped 4 free client-side tools (`/tools/*`, 28 sitemap URLs)
- [x] Localized App Store & Google Play metadata for top 10 global markets (11 locales total) and synced to App Store Connect (`1.3.6` iOS & macOS drafts) and Google Play (`com.liso.app`)
- [x] Exported `glama.json` + `server.json` to `Liso-Vault/liso` (`server.json` passes `mcp-publisher validate`)
- [x] Redesigned & replaced App Store (`IPHONE_67`, `IPAD_PRO_3GEN_129`, `DESKTOP`) and Google Play (`phoneScreenshots`, `sevenInchScreenshots`, `tenInchScreenshots`, `featureGraphic`) plus Browser Extension (`1280x800`, `440x280`, `1400x560`) and Windows/Linux 16:9 (`2560x1440` + `1440x480` Snap banner) screenshots with the **Midnight Glow Pro** suite
- [x] Added full SEO & GEO to `liso-flutter/docs-site/` (`sitemap.xml`, `robots.txt` with `Content-Signal`, `llms.txt`, `llms-full.txt`, per-page `.md` mirrors, canonical/OG/Twitter tags, JSON-LD `@graph`, Cloudflare `_headers`) and added `public-root/media/screenshot.png` to `public-root/README.md`
- [x] Synced `lisovault.com` (`lib/seoData.mjs`, `lib/schema.js`, `lib/clusterContent.mjs`, `lib/blogPosts.mjs`, pages, `llms.txt`, `SKILL.md`) and `docs-site` to Liso `2.1.0` / `liso-crypto-v2` v2.2 post-quantum facts (X-Wing ML-KEM-768, hybrid Ed25519 + ML-DSA-65, 24-word BIP-39 default, TLS `X25519MLKEM768`, `liso ssh-agent`)

## Next High-Impact Growth Opportunities
- [ ] Deploy `liso-website` (`npm run deploy`) and wire `docs.lisovault.com` Cloudflare Pages/Workers + DNS, then submit `https://docs.lisovault.com/sitemap.xml` in GSC & Bing
- [ ] Execute human-gated directory submissions from `seo/directories/submission-tracker.csv`: sign into Glama (`glama.ai/mcp/servers`) to claim `@Liso-Vault/liso` + add backlink in `README.md` → open `punkpeye/awesome-mcp-servers` PR; run `mcp-publisher login github && mcp-publisher publish` after tagging v2 CLI release; submit `awesome-selfhosted` manually (human-only per their `CONTRIBUTING.md`, PR #3390 was closed); submit Smithery, MCP.so, MCP Market, `directory.llmstxt.cloud`, AlternativeTo, SaaSHub, Selfh.st, Crunchbase, Wikidata, Dev.to/Hashnode cross-posts, Product Hunt, Show HN
- [ ] Flip `available: true` in `lib/siteConfig.js` as Windows, Linux, Chrome/Firefox extension, and `liso` CLI releases ship
- [ ] Publish Stackwares' Google OAuth client (`578003999476`) out of Testing mode in Google Cloud Console so OpenSEO's GSC/GA4 tokens don't expire weekly
- [ ] Publish the independent third-party security audit report when completed before GA and link it from `/cryptography`, `/security`, `/compare`, and `sameAs`/OKF
- [ ] Review first 30 days of GSC queries, GA4 `store_click` / `pricing_plan_click` funnel rates, and OpenSEO AI visibility baseline across the 24 prompts in `seo/ai-prompts.md`
