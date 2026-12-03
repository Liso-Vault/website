# Liso 2 — Captioned App Store & Google Play Screenshot Blueprint

> Ready-to-produce visual storyboard, device export matrix, real asset mapping, and 11-locale caption copy deck for App Store (iOS, iPadOS, macOS) and Google Play.
>
> **Why captions matter for ASO (June 2025+):** Apple's App Store search now extracts text from screenshot captions via OCR and indexes those terms alongside `name`, `subtitle`, and `keywords`. Every slide headline below is engineered to stay ≤ 5–6 words (readable at search-result thumbnail scale) while naturally embedding high-intent, non-trademarked search terms (`Zero-Knowledge`, `Password Manager`, `2FA`, `Encrypted Files`, `Self-Host`, `Offline`, `Shared Vaults`, `Open Source`, `Zero Tracking`).

---

## 1. Export Matrix & Specs

| Target Store & Slot | Dimensions (px) | Aspect | Required Count | Notes |
| --- | --- | --- | --- | --- |
| **App Store — iPhone 6.9"** | `1320 × 2868` | 9:19.5 | 6 slides | Primary search-result thumbnail (first 3 visible on iOS search). |
| **App Store — iPad 13"** | `2064 × 2752` | 3:4 | 6 slides | Use desktop/tablet split-pane vault capture. |
| **Mac App Store** | `2880 × 1800` | 16:10 | 6 slides | Full-bleed macOS window frame on obsidian canvas. |
| **Google Play — Phone** | `1080 × 1920` | 9:16 | 6 slides | First 3–4 visible in Play search carousel; clean sans-serif, zero badges/prices. |
| **Google Play — Feature Graphic** | `1024 × 500` | ~2:1 | 1 banner | Left: Liso mark + `"Zero-Knowledge Password Vault"` + `"Open Source • 2FA • Encrypted Files"`. Right: angled dark iPhone + macOS vault preview. |
| **App Preview / Promo Video** | `1080 × 1920` (iOS) / `1920 × 1080` (Play) | — | 15–25s muted | Stitch `sync-arrive.mp4` (5s) → `inline-fill.mp4` (5s) → `pair-qr.mp4` (5s) → `share-accept.mp4` (5s) with bold chapter captions. |

---

## 2. Visual Direction (Consistent Across All 6 Slides)

- **Canvas:** Deep obsidian `#090B0E` with subtle radial spotlight behind device frame (`rgba(16, 185, 129, 0.14)` emerald glow — matches `lisovault.com`).
- **Typography:** Inter / SF Pro Display Bold for headlines (`84–96px` on `1320×2868`), Regular/Medium `#A1A1AA` for subheadlines (`40–44px`). Top-aligned in the upper 24% safe zone; device frame fills bottom 74%.
- **No clutter:** One focal UI moment per slide, 1 subtle pill badge or callout max, zero fake 5-star badges, zero competitor logos, zero pricing text (avoids regional currency mismatch & store rejection).

---

## 3. 6-Slide Storyboard & Real Asset Mapping

| Slide | Conversion Job | English Headline (OCR-Indexed) | English Subheadline | Source Capture Asset |
| --- | --- | --- | --- | --- |
| **1. Hero Vault** | Instant clarity + trust in search results | **Zero-Knowledge Password Vault** | Encrypted on your device with libsodium. Open source & zero tracking. | `public/images/screenshots/mobile-vault.webp` (mobile) / `desktop-vault.webp` (iPad/Mac) |
| **2. Autofill & 2FA** | Daily habit & core utility | **Instant Autofill & Built-In 2FA** | Logins, passkeys, TOTP codes & cards—filled in one tap. | `Marketing/liso/captures/video/chrome-en-US/inline-fill.mp4` (best frame) / `metadata/extension/assets/01-autofill.png` |
| **3. Encrypted File Vault** | Differentiator vs. basic password managers | **Encrypted Files, Notes & Cards** | Preview PDFs, photos & docs privately with 64 KiB AEAD encryption. | `Marketing/liso/captures/video/phone-web-en-US/vault-scroll.mp4` (file preview frame) |
| **4. Sync Your Way** | Killer differentiator (Cloud / Self-Host / Offline) | **Cloud, Self-Host, or 100% Offline** | Realtime sync via Liso Cloud, your own Cloudflare server, or device-only. | `Marketing/liso/captures/video/web-en-US/sync-arrive.mp4` + `pair-qr.mp4` (QR pairing inset) |
| **5. Sharing & Safety** | Family/team upgrade & security depth | **Shared Vaults & Safety Numbers** | Verify keys out-of-band, set roles, and configure Emergency Access. | `public/images/screenshots/desktop-sharing.webp` / `Marketing/liso/captures/video/web-en-US/share-accept.mp4` |
| **6. Breach & Open Source** | Final trust closer + migration friction removal | **Breach Alerts. Zero Tracking.** | Check leaked passwords privately & import from any manager in seconds. | `metadata/extension/assets/04-security-selfhost.png` + Password Health screen capture |

---

## 4. Localized 6-Slide Caption Matrix (All 11 Markets)

### `en-US` (English)
1. **Zero-Knowledge Password Vault** — *Encrypted on your device with libsodium. Open source & zero tracking.*
2. **Instant Autofill & Built-In 2FA** — *Logins, passkeys, TOTP codes & cards—filled in one tap.*
3. **Encrypted Files, Notes & Cards** — *Preview PDFs, photos & docs privately with 64 KiB AEAD encryption.*
4. **Cloud, Self-Host, or 100% Offline** — *Realtime sync via Liso Cloud, your own Cloudflare server, or device-only.*
5. **Shared Vaults & Safety Numbers** — *Verify keys out-of-band, set roles, and configure Emergency Access.*
6. **Breach Alerts. Zero Tracking.** — *Check leaked passwords privately & import from any manager in seconds.*

### `es-ES` (Spanish — Spain)
1. **Bóveda de Contraseñas Zero-Knowledge** — *Cifrado en tu dispositivo con libsodium. Código abierto y cero rastreo.*
2. **Autorrelleno y 2FA Integrado** — *Inicios de sesión, passkeys, códigos TOTP y tarjetas en un toque.*
3. **Archivos, Notas y Tarjetas Cifrados** — *Abre PDF, fotos y documentos en privado con cifrado AEAD.*
4. **Nube, Autoalojado o 100 % Offline** — *Sincroniza con Liso Cloud, tu servidor Cloudflare o solo en tu dispositivo.*
5. **Bóvedas Compartidas y Seguridad** — *Verifica claves con Números de seguridad y activa Acceso de emergencia.*
6. **Alertas de Filtraciones. Cero Rastreo.** — *Comprueba claves filtradas en privado e importa en segundos.*

### `es-MX` / `es-419` (Spanish — Latin America)
1. **Bóveda de Contraseñas Zero-Knowledge** — *Cifrado en tu dispositivo con libsodium. Código abierto y cero rastreo.*
2. **Autocompletado y 2FA Integrado** — *Inicios de sesión, passkeys, códigos TOTP y tarjetas con un toque.*
3. **Archivos, Notas y Tarjetas Cifrados** — *Abre PDF, fotos y documentos en privado con cifrado AEAD.*
4. **Nube, Autoalojado o 100 % Offline** — *Sincroniza con Liso Cloud, tu servidor Cloudflare o solo en tu equipo.*
5. **Bóvedas Compartidas y Seguridad** — *Verifica claves con Números de seguridad y configura Acceso de emergencia.*
6. **Alertas de Filtraciones. Cero Rastreo.** — *Revisa claves filtradas en privado e importa en segundos.*

### `de-DE` (German)
1. **Zero-Knowledge Passwort-Tresor** — *Auf deinem Gerät mit libsodium verschlüsselt. Open Source, kein Tracking.*
2. **Schnelles Ausfüllen & 2FA-Codes** — *Logins, Passkeys, TOTP-Codes und Karten mit einem Tipp.*
3. **Verschlüsselte Dateien & Notizen** — *PDFs, Fotos und Dokumente privat per AEAD-Verschlüsselung ansehen.*
4. **Cloud, Selbstgehostet oder Offline** — *Echtzeit-Sync per Liso Cloud, eigenem Cloudflare-Server oder lokal.*
5. **Geteilte Tresore & Sicherheitsnummern** — *Schlüssel verifizieren, Rollen vergeben und Notfallzugriff einrichten.*
6. **Datenleck-Check. Null Tracking.** — *Geleakte Passwörter privat prüfen und in Sekunden importieren.*

### `fr-FR` (French)
1. **Coffre Mots de Passe Zéro Connaissance** — *Chiffré sur votre appareil via libsodium. Open source, zéro pistage.*
2. **Remplissage Auto & 2FA Intégré** — *Identifiants, passkeys, codes TOTP et cartes en un geste.*
3. **Fichiers, Notes et Cartes Chiffrés** — *Consultez PDF, photos et documents en privé avec chiffrement AEAD.*
4. **Cloud, Auto-Hébergé ou 100 % Hors Ligne** — *Synchronisez via Liso Cloud, votre serveur Cloudflare ou en local.*
5. **Coffres Partagés & Numéros de Sécurité** — *Vérifiez les clés, gérez les rôles et activez l'Accès d'urgence.*
6. **Alertes de Fuites. Zéro Pistage.** — *Vérifiez les fuites en privé et importez votre coffre en quelques secondes.*

### `pt-BR` (Portuguese — Brazil)
1. **Cofre de Senhas Zero-Knowledge** — *Criptografado no seu dispositivo com libsodium. Open source e zero rastreamento.*
2. **Preenchimento Rápido e 2FA Integrado** — *Logins, passkeys, códigos TOTP e cartões com um toque.*
3. **Arquivos, Notas e Cartões Cifrados** — *Visualize PDFs, fotos e documentos com criptografia AEAD.*
4. **Nuvem, Auto-Hospedado ou Offline** — *Sincronize no Liso Cloud, no seu servidor Cloudflare ou só no aparelho.*
5. **Cofres Compartilhados e Segurança** — *Verifique chaves com Números de Segurança e ative Acesso de Emergência.*
6. **Alertas de Vazamentos. Zero Rastreio.** — *Verifique senhas vazadas em privado e importe em segundos.*

### `ja` / `ja-JP` (Japanese)
1. **ゼロ知識パスワード金庫** — *libsodiumで端末内暗号化。オープンソース＆追跡ゼロ。*
2. **高速自動入力と内蔵2FA認証** — *ログイン、パスキー、TOTPコード、カードをワンタップ入力。*
3. **暗号化ファイル・メモ・カード** — *PDF・写真・書類をAEAD暗号化のまま端末内で安全プレビュー。*
4. **クラウド・セルフホスト・完全オフライン** — *Liso Cloud、自分のCloudflareサーバー、端末のみから自由に選択。*
5. **共有金庫と安全番号** — *鍵の帯域外検証、権限管理、緊急アクセスで家族も安心。*
6. **漏洩チェック。トラッキングゼロ。** — *流出パスワードを匿名検査。他社マネージャーからも数秒で移行。*

### `ko` / `ko-KR` (Korean)
1. **영지식 암호화 비밀번호 금고** — *libsodium 기기 내 암호화. 오픈소스 & 추적 제로.*
2. **즉시 자동 완성과 내장 2FA** — *로그인, 패스키, TOTP 코드, 카드를 한 번의 탭으로 입력.*
3. **암호화 파일·메모·결제 카드** — *PDF, 사진, 문서를 AEAD 암호화 상태로 안전하게 미리보기.*
4. **클라우드·셀프 호스팅·완전 오프라인** — *Liso Cloud, 내 Cloudflare 서버, 기기 전용 중 자유롭게 선택.*
5. **공유 금고와 안전 번호** — *키 대역 외 검증, 역할 관리 및 비상 접근 설정.*
6. **유출 알림. 추적 제로.** — *유출 비밀번호를 익명으로 확인하고 몇 초 만에 가져오기.*

### `zh-Hans` / `zh-CN` (Simplified Chinese)
1. **零知识加密密码保险库** — *libsodium 本地端到端加密，开源透明，零追踪。*
2. **极速自动填充与内置 2FA** — *一键填充登录凭据、通行密钥、TOTP 验证码与银行卡。*
3. **加密文件、安全笔记与卡片** — *64 KiB 分块 AEAD 加密，本地私密预览 PDF、照片与文档。*
4. **云同步、自托管或纯离线** — *自由选择 Liso Cloud、自建 Cloudflare 服务器或仅限本设备。*
5. **共享保险库与安全码校验** — *带外核验成员密钥、精细权限分配与紧急访问保护。*
6. **泄露预警，绝无追踪** — *匿名检测泄露密码，数秒从任意密码管理器本地导入。*

### `it` / `it-IT` (Italian)
1. **Cassaforte Password Zero-Knowledge** — *Cifrata sul tuo dispositivo con libsodium. Open source e zero tracciamento.*
2. **Compilazione Rapida e 2FA Integrato** — *Accessi, passkey, codici TOTP e carte in un solo tocco.*
3. **File, Note e Carte Cifrati** — *Apri PDF, foto e documenti in privato con crittografia AEAD.*
4. **Cloud, Self-Host o 100% Offline** — *Sincronizza con Liso Cloud, il tuo server Cloudflare o solo sul dispositivo.*
5. **Cassaforti Condivise e Sicurezza** — *Verifica le chiavi con i Numeri di sicurezza e imposta l'Accesso di emergenza.*
6. **Avvisi Violazioni. Zero Tracciamento.** — *Controlla password compromesse in privato e importa in pochi secondi.*

### `nl-NL` (Dutch)
1. **Zero-Knowledge Wachtwoordkluis** — *Op je apparaat versleuteld met libsodium. Open source & nul tracking.*
2. **Direct Invullen & Ingebouwde 2FA** — *Logins, passkeys, TOTP-codes en kaarten met één tik.*
3. **Versleutelde Bestanden & Notities** — *Bekijk pdf's, foto's en documenten privé met AEAD-versleuteling.*
4. **Cloud, Zelfgehost of 100% Offline** — *Synchroniseer via Liso Cloud, je eigen Cloudflare-server of lokaal.*
5. **Gedeelde Kluizen & Veiligheidsnummers** — *Verifieer sleutels, beheer rollen en stel Noodtoegang in.*
6. **Datalek-Alerts. Nul Tracking.** — *Controleer gelekte wachtwoorden privé en importeer in seconden.*

---

## 5. Production Checklist (Before Store Submission)

1. Generate all 6 slides × 11 locales using the `app-store-screenshots` Next.js/HTML-to-image template or Figma batch export, placing exports in `metadata/asc/<locale>/screenshots/` and `metadata/gplay/<locale>/images/phoneScreenshots/`.
2. Spot-check CJK (`ja`, `ko`, `zh-Hans`) and German (`de-DE`) line wraps at thumbnail size (`160px` wide) to ensure zero clipping.
3. Verify zero real credentials or PII appear in any screenshot frame (use synthetic demo vault entries like `acme-cloud.example`, `Alex Rivera`).
4. Upload metadata + screenshots together via `asc` and `gplay` when submitting the Liso 2.0 release binaries.
