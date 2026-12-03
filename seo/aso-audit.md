# Liso 2 — App Store & Google Play ASO Audit & Optimization

Audited: 2026-12-03 | Brand Maturity Tier: **Challenger** (<100K ratings; currently 7 US App Store ratings at 5.0★ on legacy v1.3.5)
- **Apple App Store:** `https://apps.apple.com/app/id1621225567` (live listing still on legacy v1.3.5 `"Crypto Password Manager: Liso"`)
- **Google Play:** `https://play.google.com/store/apps/details?id=com.liso.app`
- **Local canonical metadata updated:** `liso-fluttter/metadata/asc/en-US/*` and `liso-fluttter/metadata/gplay/en-US/*`

## Executive Score Card (Before → After Local Metadata Optimization)

| # | Dimension | Weight | Live v1.3.5 / Pre-Audit | Post-Optimization (v2.0 Ready) | Notes |
|---|---|---|---|---|---|
| 1 | Title & Subtitle / Short Desc | 20% | 5/10 | 9/10 | Replaced legacy "Crypto Password Manager" framing; 30/30 Name, 29/30 Subtitle, 77/80 Play Short Desc, zero overlap |
| 2 | Description & Keywords | 15% | 6/10 | 9/10 | Fixed `[TBD URL]` App Review blocker; removed duplicate `vault` waste; 100/100 byte Apple keyword utilization; 100% keyword coverage in descriptions |
| 3 | Visual Assets | 25% | 6/10 | 7/10 | Real Liso 2 captures exist in `Marketing/liso/captures/`; needs final captioned store screenshot sets + 15–30s preview video cut for v2.0 submission |
| 4 | Ratings & Reviews | 20% | 6/10 | 6/10 | 5.0★ avg on US App Store (7 ratings) — high quality, low volume; add non-intrusive `SKStoreReviewController` / Play In-App Review prompt after meaningful milestone (e.g. 5th autofill/save) |
| 5 | Metadata & Freshness | 10% | 5/10 | 9/10 | Last live App Store release was Feb 2026 (`1.3.5`); shipping v2.0 + localizing across Liso's 34 supported languages will dramatically widen organic reach |
| 6 | Conversion Signals | 10% | 7/10 | 8/10 | Clear free-forever + 14-day trial + no-card + free self-hosting value prop; transparent IAP disclosure |

## Offline ASO Checks (Apple `metadata/asc/en-US` — Fixed)

| Check | Before | After | Status |
|---|---|---|---|
| **App Review Blocker (`[TBD URL]`)** | `Terms of Use: [TBD URL]` & `Privacy Policy: [TBD URL]` | `https://lisovault.com/terms` & `https://lisovault.com/privacy` | Fixed |
| **Name utilization (30 char limit)** | `Liso: Password Manager` (22/30, 73%) | `Liso: Password Manager & Vault` (30/30, 100%) | Fixed |
| **Subtitle utilization (30 char limit)** | `Encrypted vault, open source` (28/30, duplicated `vault`) | `Open-Source 2FA, Files & Sync` (29/30, 97%, zero overlap) | Fixed |
| **Keywords utilization (100 byte limit)** | 93/100 bytes; duplicated `vault` (-6 wasted bytes) | 100/100 bytes; zero duplicates; zero spaces after commas | Fixed |
| **Bad separators** | None | None (commas only, no spaces) | Pass |
| **Description keyword coverage** | Missing `passkey`, `autofill`, `backup`, `e2ee`, `private` | 13/13 keywords naturally present in `description.txt` | Pass |
| **Competitor trademark risk** | Clean | Clean (zero third-party brand names in indexed fields) | Pass |

## Apple App Store (`en-US`) Field Summary

| Field | Optimized Value | Length | Limit | Usage |
|---|---|---|---|---|
| **Name** | `Liso: Password Manager & Vault` | 30 | 30 | 100% |
| **Subtitle** | `Open-Source 2FA, Files & Sync` | 29 | 30 | 97% |
| **Keywords** | `authenticator,totp,otp,passkey,autofill,encrypted,offline,private,notes,generator,breach,backup,e2ee` | 100 | 100 bytes | 100% |
| **Promotional Text** | `Liso 2 is here: zero-knowledge passwords, 2FA, and encrypted files. Sync with Liso Cloud, self-host free on Cloudflare, or stay offline. Zero tracking, ever.` | 157 | 170 | 92% |
| **Description** | Updated in `liso-fluttter/metadata/asc/en-US/description.txt` | ~2,720 | 4,000 | 68% |

## Google Play (`en-US`) Field Summary

| Field | Optimized Value | Length | Limit | Usage |
|---|---|---|---|---|
| **Title** | `Liso: Password Manager & Vault` | 30 | 30 | 100% |
| **Short Description** | `Open-source zero-knowledge password manager, 2FA, passkeys & encrypted files.` | 77 | 80 | 96% |
| **Full Description** | Updated in `liso-fluttter/metadata/gplay/en-US/full_description.txt` | ~3,370 | 4,000 | 84% |

## Next Store-Launch Actions (When Shipping Liso 2.0 Binaries)
1. **Sync localized metadata across Liso's top locales:** Use `asc-localize-metadata` and `gplay-metadata-sync` across your 34 app languages (highest ROI first: `es-ES`, `es-MX`, `de-DE`, `fr-FR`, `pt-BR`, `ja`, `ko`, `zh-Hans`, `it`, `nl-NL`, `pl`, `tr`, `vi`, `id`).
2. **Design captioned v2.0 screenshots (first 3 carry 90% of conversion):**
   - Shot 1: *"Passwords, 2FA & Encrypted Files — Zero Tracking"* (main vault UI)
   - Shot 2: *"No Email Login. 12-Word Recovery Phrase."* (zero-knowledge / Emergency Kit)
   - Shot 3: *"Sync via Cloud, Free Self-Host, or Offline"* (sync choices + QR pairing)
   - Shot 4: *"Shared Vaults with Safety Numbers & Emergency Access"* (`desktop-sharing` / mobile share UI)
   - Shot 5: *"Built-in 2FA Codes & Password Breach Scanner"*
   - Shot 6: *"Encrypted File Vault with Instant Local Previews"*
   - Plus 1024×500 Google Play Feature Graphic and 15–30s muted autoplay App Preview cut from `Marketing/liso/showreel`.
3. **Sync IAP / Subscription localization & PPP pricing:** Run `asc-subscription-localization`, `asc-ppp-pricing`, `gplay-populate-iap-info`, and `gplay-ppp-pricing` for Liso Cloud Premium, Lifetime, and Liso Families.
4. **Confirm App Privacy & Data Safety labels:** Declare **Data Not Collected** for core client/self-hosted/offline usage, and verify exact RevenueCat / ML Kit disclosures in `site/legal/privacy.md` match Apple's Privacy Nutrition Label and Play's Data Safety form.
