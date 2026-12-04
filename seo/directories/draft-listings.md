# Liso: draft directory listings

Drafted 2026-12-04 for Liso 2.1.0 (`liso-crypto-v2` v2.2, post-quantum). Nothing here is submitted.
Each section lists the form's fields as the directory shows them, with copy ready to paste. Shared
facts, assets and longer copy live in `listing-kit.md` and `positioning-variants.md`; update all three
together when facts change.

## Before you submit anything

- **Shipping platforms are Web, iOS/iPadOS, Android and macOS.** (GitHub repo description fixed 2026-12-04.) Windows, Linux, the browser
  extension and the `liso` CLI/MCP are not released (`available: false` in `lib/siteConfig.js`).
  Don't tick those platforms on any form yet.
- **MCP directories (Smithery, MCP.so, MCP Market, Glama, Official MCP Registry, awesome-mcp-servers)
  wait for the first tagged `liso` CLI release.** Their reviewers install and run the server; a
  listing nobody can install gets rejected or flagged as broken.
- **GitHub hygiene first.** `Liso-Vault/liso`'s latest GitHub release is still `v1.0.0+42` (2022). Selfh.st, SourceForge, AlternativeTo and
  Wikidata read version and platform data from GitHub, so publish a `v2.1.0` release (even
  source-only) before submitting there.
- Contact address on every form: `hello@lisovault.com`. Never a personal address.
- awesome-selfhosted forbids AI-written entries; write that one yourself.

---

## Ready now (no CLI needed)

### llms.txt Directory: https://directory.llmstxt.cloud/submit
| Field | Value |
|---|---|
| Name | `Liso` |
| URL | `https://lisovault.com` |
| Category | Products |
| Description | `Open-source, post-quantum zero-knowledge password manager and encrypted file vault. llms.txt, llms-full.txt, SKILL.md and per-page Markdown mirrors on lisovault.com and docs.lisovault.com.` |
| Email | `hello@lisovault.com` |
| Plan | Free |
| Notes | `Docs site has its own index: https://docs.lisovault.com/llms.txt` |

### AlternativeTo: https://alternativeto.net/manage-apps/
| Field | Value |
|---|---|
| Name | `Liso` |
| Website | `https://lisovault.com/` |
| Short description (≤150) | `Open-source, zero-knowledge password manager, 2FA authenticator and encrypted file vault. No email sign-in, post-quantum crypto, free self-hosting.` |
| Description | Tier 2B long copy from `positioning-variants.md` |
| License | Open Source (AGPL-3.0) |
| Pricing | Freemium |
| Platforms | Web, iPhone, iPad, Android, Mac |
| Alternative to | Bitwarden, 1Password, Vaultwarden, KeePassXC, Proton Pass, LastPass |
| Features (tags) | Password manager, Zero-knowledge, End-to-end encryption, Self-hosted, Two-factor authentication, Encrypted file storage, No registration required, Ad-free, No tracking, Post-quantum cryptography |
| Logo | `public/logo512.png` |
| Screenshots | `desktop-vault.webp`, `desktop-sharing.webp`, `mobile-vault.webp` (convert to PNG if WebP is refused) |

### SaaSHub: https://www.saashub.com/services/submit
The form takes only the URL; SaaSHub scrapes the rest, then you edit the profile.
| Field | Value |
|---|---|
| Website URL | `https://lisovault.com/` |
| Tagline (after scrape) | `Open-source Bitwarden & 1Password alternative with files.` |
| Description | 500-char overview from `listing-kit.md` |
| Categories | Password Managers, Security & Privacy, Open Source |
| Alternatives | Bitwarden, 1Password, Proton Pass, KeePassXC, LastPass |
| Pricing | Freemium; Premium $19.99/yr, Lifetime $99, Families $39.99/yr |

### Selfh.st: https://selfh.st/submit/
| Field | Value |
|---|---|
| App name | `Liso` |
| Repository | `https://github.com/Liso-Vault/liso` |
| Website | `https://lisovault.com/self-host` |
| Category | Password Managers |
| License | AGPL-3.0 (server and apps), Apache-2.0 (crypto spec, SDKs, CLI) |
| Description | `Open-source, post-quantum zero-knowledge password and file vault. The sync server runs on your own Cloudflare account (Workers, Durable Objects, D1, optional R2) inside the free tier, with every feature unlocked. No VPS, no email sign-in.` |
| Deployment | Cloudflare Workers via `selfhost/deploy.sh` (not Docker; say so plainly) |

Wait for the `v2.1.0` GitHub release first (see top).

### SourceForge: https://sourceforge.net/p/add_project
| Field | Value |
|---|---|
| Project name | `Liso` |
| URL slug | `liso-vault` (check availability) |
| Summary (≤70) | `Open-source zero-knowledge password manager and encrypted file vault` |
| Description | Tier 2A long copy from `positioning-variants.md` |
| Import | "Import from GitHub": `Liso-Vault/liso` (mirrors releases; do it after the v2.1.0 release) |
| Categories | Password Managers, Cryptography, Security |
| Platforms | Web, iOS, Android, macOS |
| Website | `https://lisovault.com/` |

### DevHunt: https://devhunt.org/ (GitHub sign-in, launch week queue)
| Field | Value |
|---|---|
| Name | `Liso` |
| Slogan (≤60) | `Zero-knowledge vault with a self-host server on Cloudflare` |
| URL | `https://lisovault.com/` |
| GitHub | `https://github.com/Liso-Vault/liso` |
| Description | `Liso 2 is an open-source password manager and encrypted file vault. Post-quantum crypto (X-Wing, ML-DSA-65) via libsodium with a public spec and shared Dart/TS test vectors, no email sign-in, and a sync server you can deploy to your own Cloudflare account for free.` |
| Pricing | Free / Freemium |
| Tags | security, open-source, self-hosted, cloudflare, cryptography |
| Launch week | Pick one after the CLI ships so the MCP angle can be included. |

### BetaList: https://betalist.com/submit
BetaList is for pre-launch or recently launched startups and rejects mature products. Liso v1 dates
from 2022; submit only if framing Liso 2 as a new product is honest for this audience. Otherwise skip.
| Field | Value |
|---|---|
| Website URL | `https://lisovault.com/` |
| Pitch (≤140) | `Password manager and encrypted file vault with no email sign-in, post-quantum crypto and free self-hosting on Cloudflare.` |
| Email | `hello@lisovault.com` |

### Crunchbase: https://www.crunchbase.com/ (create organization profile)
| Field | Value |
|---|---|
| Organization | `Stackwares` (publisher); add Liso as a product, or a separate `Liso` org if Crunchbase forces it |
| Website | `https://stackwares.com/` (Stackwares), `https://lisovault.com/` (Liso) |
| Short description | `Stackwares makes consumer apps, including Liso, an open-source zero-knowledge password manager and encrypted file vault.` |
| Industries | Cyber Security, Privacy, Software, Open Source |
| Headquarters | Fill in yourself (not in any repo) |
| Founded | Fill in yourself |
| Contact | `hello@lisovault.com` |

### Wikidata: https://www.wikidata.org/ (new item)
Status 2026-12-04: the vault account (Vaultwarden item "Wikimedia / Wikidata account (Casama)")
logs in, but creating an item hits an hCaptcha, so it has to be done in a browser. The account
username is Casama-branded; Wikidata expects personal accounts, so consider a personal one.
Disclose the conflict of interest in the edit summary (Wikimedia Terms of Use).

Fastest route: sign in, open https://www.wikidata.org/wiki/Special:NewItem, create the item with
the label, description and aliases below, then add the statements. Or paste this into
QuickStatements (https://quickstatements.toolforge.org/, needs an autoconfirmed account):

```
CREATE
LAST|Len|"Liso"
LAST|Den|"open-source zero-knowledge password manager and encrypted file vault"
LAST|Aen|"Liso Vault"
LAST|Aen|"Liso Password Manager"
LAST|P31|Q1281199
LAST|P31|Q506883
LAST|P856|"https://lisovault.com/"
LAST|P1324|"https://github.com/Liso-Vault/liso"|P8423|Q186055
LAST|P275|Q27017232
LAST|P275|Q13785927
LAST|P277|Q406009
LAST|P277|Q978185
LAST|P306|Q48493
LAST|P306|Q64350339
LAST|P306|Q94
LAST|P306|Q14116
LAST|P400|Q6368
LAST|P348|"2.1.0"
LAST|P2078|"https://docs.lisovault.com/"
```

Q-ids checked against the Wikidata API on 2026-12-04: Q1281199 password manager, Q506883 free and
open-source software, Q186055 Git, Q27017232 AGPL-3.0, Q13785927 Apache-2.0, Q406009 Dart,
Q978185 TypeScript, Q48493 iOS, Q64350339 iPadOS, Q94 Android, Q14116 macOS, Q6368 web browser.
No Stackwares item exists, so developer (P178) is left out. Notability still rests on official
sources only; independent coverage, once it exists, makes the item much safer from deletion.

### Dev.to / Hashnode: article, not a listing
Post the same article on both, with `canonical_url` set to a lisovault.com blog post so the sites
don't compete in search. Suggested first article, repurposed from the existing blog:
- Title: `Inside Liso 2: post-quantum vault crypto with libsodium and Cloudflare Durable Objects`
- Canonical: `https://lisovault.com/blog/inside-liso-2-architecture-libsodium-cloudflare-mcp`
- Tags: `security`, `cryptography`, `opensource`, `cloudflare`
- Body: the blog post's Markdown mirror (`/blog/inside-liso-2-architecture-libsodium-cloudflare-mcp.md`), with
  the MCP section cut or marked "coming soon" until the CLI ships.

---

## Hold until the `liso` CLI release

Copy for all of these: Tier 4 in `positioning-variants.md`. Repository: `https://github.com/Liso-Vault/liso`.
Destination: `https://lisovault.com/cli-mcp`.

| Directory | Fields | Draft |
|---|---|---|
| Official MCP Registry | `server.json` (already validated) | `mcp-publisher login github && mcp-publisher publish` after tagging the CLI release |
| Glama | Claim via GitHub | `glama.json` already live; sign in at glama.ai/mcp/servers, claim `@Liso-Vault/liso`, then add the Glama badge to `public-root/README.md` |
| Smithery | GitHub repo + config | Name `Liso`; description = 100-char summary from `listing-kit.md` |
| MCP.so | Name, Repository URL, Description (≤120) | Name `Liso`; Repo above; `Zero-knowledge vault MCP: scoped agent tokens, biometric approval for secret reads, redacted run_with_secrets.` (110 chars) |
| MCP Market | Repo URL, Try Now link, email | Repo above; Try Now `https://lisovault.com/cli-mcp`; email `hello@lisovault.com`; free queue |
| awesome-mcp-servers | PR | After Glama claim; entry under Security |
