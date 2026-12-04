<!--
DRAFT — pending legal review. Not published. Closed (site/, Liso Engine License).
Written 2026-12-02 against commit b331881 from the actual data flows in client/, apps/extension,
dart/cli, server/sync and cloud/. Items marked [UNVERIFIED] or [TBD] must be resolved before
publication. Replaces the v1 PRIVACY.md (which still names Filebase and Firebase Analytics).
Open questions for counsel are collected at the end.
-->

# Liso Privacy Policy

**DRAFT — pending legal review.** Effective date: [TBD]. Last updated: 2026-12-04.

Liso is an end-to-end encrypted password manager and file vault made by Stackwares
("we", "us") [TBD: legal entity name, form, registered address]. This policy explains what
information Liso handles, where it goes, and your choices. It covers the Liso apps (iOS, Android,
macOS, Windows, Linux, and the web vault at `app.lisovault.com`), the Liso browser extension, the
`liso` command-line tool and MCP server, the hosted sync service **Liso Cloud**, and the public
marketing website **`lisovault.com`**.

## 1. The short version

- **We cannot read your vault.** Your items, passwords, notes, item titles, files and keys are
  encrypted on your device (XChaCha20-Poly1305; keys derived with Argon2id) before anything is
  synced. We never receive your master password, recovery phrase or unencrypted keys.
- **No tracking in Liso clients.** Liso apps, the web vault (`app.lisovault.com`), the browser
  extension, and the `liso` CLI/MCP server contain no analytics, crash-reporting, advertising or
  attribution SDKs, no session replay, and do not ask to track you across apps.
- **Marketing website analytics (`lisovault.com` only).** Our public documentation and landing site
  at `lisovault.com` uses privacy-configured Google Analytics 4 (with Google Signals and ad
  personalization disabled, honoring Global Privacy Control) to understand documentation visits and
  download clicks (§4.1). It is never loaded in any Liso app or `app.lisovault.com`.
- **No email or name needed.** A Liso account is identified by random IDs and public keys.
- **You choose where data lives:** Liso Cloud (run by us), a server you host yourself, or only on
  your device.

## 2. Ways to use Liso, and who is responsible

| Mode                   | Who stores your encrypted data                                | Who is the controller                                                     |
| ---------------------- | ------------------------------------------------------------- | ------------------------------------------------------------------------- |
| **This Device Only**   | Only your device                                              | You. Nothing is sent to us (except the optional breach check, §5).        |
| **Self-hosted server** | The server you (or someone you trust) run, e.g. on Cloudflare | The operator of that server. We do not receive, host or access that data. |
| **Liso Cloud**         | Our servers, on Cloudflare                                    | Stackwares, for the data described in §3–§4.                              |

If you use a self-hosted server, its operator decides what is logged and kept; this policy then
applies to us only for the apps themselves and any purchases you make from us.

## 3. What Liso Cloud stores

### 3.1 Encrypted content (we cannot read it)

- Vault records (items, folders, templates, settings, installed packs) as ciphertext, with up to
  20 earlier revisions of each record kept for up to 90 days.
- Encrypted files, split into encrypted chunks.
- Your wrapped key material (encrypted copies of your account key, unlockable only with your
  recovery phrase, master password or an enrolled device) and sealed vault keys for shared vaults.

### 3.2 Account and sync metadata (visible to us)

To sync and secure your account, the server necessarily sees:

- Random account ID, your public **Liso ID**, and your public keys (identity, sharing, recovery
  authentication).
- Vault IDs, record IDs, the record type (e.g. "item", "folder"), sizes, revision numbers and
  timestamps, deletion markers, file sizes, and which device last changed a record.
- Shared-vault membership: which accounts belong to which vault, their roles, and who invited whom.
- For each device: a device ID, its public key, platform (e.g. iOS), the **device name you chose
  or your device reported**, when it was added, when it was last seen, and whether it was revoked.
- Daily usage totals per account (bytes written, file bytes, number of changes) for quotas.
- Hashes of invite and setup codes.
- **Operator alerts:** the Liso Cloud operator receives internal alerts about account and billing
  events (for example a new account, a purchase, a refund or an account deletion), built only
  from the metadata in this section and §3.4. No new data is collected for them. An alert record
  holds at most the random account ID, the plan, product and price, is kept for 30 days, and loses
  the account ID when the account is deleted. Push notifications of these alerts to the
  operator's own phones (through Google Firebase Cloud Messaging and Apple Push Notification
  service) contain no account ID or other identifier of you. Device names and device network
  data are never part of them.

### 3.3 Network information

- Your **IP address** is used, in memory, to rate-limit sign-in, recovery, registration and device
  pairing requests. We do not store raw IP addresses in our databases.
- To limit abuse, Liso Cloud stores a **keyed one-way hash** of the IP address that created an
  account, with a daily counter. [TBD: retention — currently not pruned; set and implement a
retention period, e.g. 30 days, before publishing.]
- **Device pairing:** when you pair a new device by QR code, our hosting provider's approximate
  location of the new device (city and country) is shown on your approving device so you can spot
  a pairing request that is not yours. It is held for at most 2 minutes and not stored afterwards.
- Our hosting provider, Cloudflare, processes connection data (including IP addresses and request
  URLs) to deliver and protect the service, and our Worker logs may include request metadata
  (never request bodies or vault content). [UNVERIFIED: Cloudflare Workers Logs retention for our
account; confirm in the dashboard and state the period, e.g. "up to 7 days".]
- Error logs contain error messages and stack traces, not vault content or keys.

### 3.4 Purchases (official store and web builds only)

- **App Store, Google Play, Mac App Store:** purchases are made with Apple or Google, which process
  your payment under their own privacy policies. We use **RevenueCat** to validate purchases. The
  app sends RevenueCat your Liso account ID (as the RevenueCat app user ID) and store receipt
  information; RevenueCat tells our server which plan is active. [UNVERIFIED: list the device
data the RevenueCat SDK collects — e.g. platform, OS and app version, IP-based country — from
RevenueCat's current documentation.]
- **Web, Windows, Linux:** purchases are handled by **Dodo Payments**, our merchant of record,
  which collects the name, email, billing address and payment details it needs to charge you and
  meet tax obligations. We receive your Liso account ID, a Dodo customer ID, the product and the
  subscription status — not your card details.
- We keep plan records (account ID, store or Dodo reference, product ID, status, dates) and
  billing event records to provide your plan, prevent duplicate processing and meet accounting
  obligations.
- **Gift codes:** when you redeem a gift code we store your account ID, which code you used (we
  keep only a one-way hash of each code, never the code) and the dates of the gifted plan. To
  stop code guessing we keep a keyed one-way hash of the IP address with daily counts of
  redemptions and failed attempts; the key changes every day and the counts are deleted after 7
  days. The gift record is deleted with your account.
- Billing code is only active in official builds when you choose Liso Cloud. Self-hosted,
  This Device Only and self-built apps never contact RevenueCat or Dodo. [UNVERIFIED: confirm
the RevenueCat SDK, which is compiled into every build, makes no network calls until
configured.]

### 3.5 Liso v1 migration (Liso Cloud only)

If you restore a Liso v1 cloud vault or carry over a v1 Pro purchase, we verify ownership of your
v1 wallet address by a signature made on your device, and record a one-time claim containing the
v1 wallet address, the legacy account and purchase reference (RevenueCat ID, or a hash of a Gumroad
licence key) and your new account ID, so a purchase can be claimed only once. Your v1 recovery
phrase never leaves your device.

## 4. What we do not collect

We do not collect your name, email address, phone number, contacts, location (other than the
transient pairing hint in §3.3), advertising identifiers, browsing history, or the contents of
your vault. There are no analytics or crash reports in any Liso app, web vault
(`app.lisovault.com`), browser extension, or CLI/MCP binary. The browser extension declares to
Firefox that it collects no data, and it reads web pages only on your device to find login forms.

### 4.1 Public marketing website (`lisovault.com` only)

When you browse the public marketing and documentation site at **`https://lisovault.com`**, we load
**Google Analytics 4 (GA4)** solely to measure aggregate page views, documentation usefulness, and
outbound clicks to app stores, GitHub, or `app.lisovault.com`.

- **Strictly separated from your vault:** GA4 is never loaded in `app.lisovault.com`, our iOS,
  Android, macOS, Windows, or Linux apps, the browser extension, or the `liso` CLI/MCP server. We
  never link website analytics to any Liso account ID or vault.
- **Privacy-hardened configuration:** Google Signals and ad personalization signals are disabled in
  our GA4 setup (`allow_google_signals: false`, `allow_ad_personalization_signals: false`), and we
  do not run ads or retargeting pixels.
- **Your browser controls are respected:** If your browser sends the **Global Privacy Control
  (GPC)** signal (`navigator.globalPrivacyControl === true`), `lisovault.com` does not load GA4 at
  all. You can also block `googletagmanager.com` / `google-analytics.com` with any content blocker
  without affecting site functionality.

## 5. Breach check (Have I Been Pwned)

When you tap **Check for Breaches**, the app sends the first 5 characters of the SHA-1 hash of
each password to the Have I Been Pwned "Pwned Passwords" range service (k-anonymity), with
response padding. Your passwords and full hashes never leave your device. That service sees your
IP address. This check runs only when you start it.

## 6. On your device

- Your vault is stored encrypted on your device. Keys are kept in the operating system's secure
  storage where available; biometric unlock uses the device's secure hardware.
- Exports: an encrypted `.liso` backup (passphrase-protected) or, if you choose, an unencrypted
  CSV/JSON file that you control.
- The camera is used only to scan QR codes (2FA setup and device pairing); images are not stored or
  uploaded. [UNVERIFIED: on Android the QR scanner uses Google ML Kit; check whether ML Kit sends
usage or diagnostic data to Google and disclose it if so.]
- The CLI keeps an MCP audit log on your computer; it is never sent to us.

## 7. Legal bases (EEA/UK) [for counsel]

- Providing Liso Cloud and syncing your encrypted data: performance of a contract.
- Security, rate-limiting and abuse prevention (IP processing, IP hash): legitimate interests.
- Billing and accounting records: contract and legal obligation.

## 8. Sharing

We do not sell or rent personal information and do not share it for advertising. We use these
processors: **Cloudflare** (hosting, databases, file storage, network security), **RevenueCat**
(store purchase validation), **Dodo Payments** (merchant of record for web purchases), **Google
Analytics 4** (public marketing website `lisovault.com` only; never in Liso apps, extension, CLI,
or `app.lisovault.com`), and Apple and Google for store purchases. We may disclose information if
required by law; because vault content is end-to-end encrypted, we cannot disclose its contents.
[TBD: list processor locations and transfer mechanisms (e.g. SCCs); Liso Cloud's database primary
is in the Asia-Pacific region.]

## 9. Retention and deletion

- **Delete Account** (Settings → Account) deletes your account, vaults you own, their records and
  revisions, and your files from Liso Cloud and from the device. If you own shared vaults with
  other members, they are deleted for everyone after a warning.
- Plan and billing records may be kept after deletion where needed for accounting, tax or fraud
  prevention. [TBD: state the period; and align the code — today `cloud_entitlements` and related
rows are not removed on account deletion.]
- Deleting your account does **not** cancel an App Store or Google Play subscription; cancel it in
  your store settings.
- Record revisions are pruned after 90 days or 20 versions; deleted items stay in Trash for 30
  days unless you empty it.
- [TBD: retention of backups/snapshots, if any are enabled for Liso Cloud.]

## 10. Your rights

Depending on where you live, you may have rights to access, correct, delete, export or object to
the processing of your personal information. Most can be exercised in the app: export (Settings →
Export Vault) and deletion (Settings → Account → Delete Account). Because we cannot identify you by
name or email, we may need you to prove control of your account (for example from a signed-in
device) before acting on a request. Contact: [TBD: privacy@lisovault.com or hello@lisovault.com].
You can also complain to your local data-protection authority.

## 11. Security

Vault content is end-to-end encrypted with published, standard algorithms (libsodium). We cannot
recover your vault if you lose your recovery phrase and every signed-in device. Security reports:
security@lisovault.com.

## 12. Children

Liso is not directed to children under 13 (or the minimum age in your country) and we do not
knowingly collect their personal information.

## 13. Open source

The apps, browser extension and sync server are open source, so anyone can check these
statements against the code.

## 14. Changes

We will post changes here and update the date above; material changes will be announced in the app
or on our website.

---

<!--
Open questions for counsel / owner:
1. Legal entity, address, privacy contact, governing law, EU/UK representative (GDPR Art. 27) if
   required.
2. IP-hash retention (code currently never prunes `cloud_registration_counters`).
3. Account deletion vs `cloud_entitlements` / `billing_webhook_events` / `legacy_migration_claims`
   retention (code currently keeps them).
4. Cloudflare Workers Logs: retention and whether to sample or disable to minimise IP/URL logging
   (observability is on with no sampling in server/sync, cloud/worker and selfhost configs; the
   socket URL carries account_id and device_id as query parameters).
5. Device names are stored in plaintext server-side; consider encrypting them or disclosing as
   above (PLAN §5.4's metadata list omits device names, last_seen_at and the pairing location).
6. RevenueCat SDK data collection and ML Kit (Android QR scanner) disclosures; App Store privacy
   "nutrition label" and Play Data safety form must match this policy.
-->
