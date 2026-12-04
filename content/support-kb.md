# Liso In-App Guide & Troubleshooting Knowledge Base

## Vault, Items, Folders & Protected Items

- **Templates & custom fields:** Create items via the `+` button ("Choose a template" for Login, Secure Note, Payment Card, Identity, Wi-Fi Network, Document, or More Templates). Build custom templates in **Settings → Templates → Build a Custom Template**.
- **Folders:** One folder tree per vault, shared by items and files. Manage folders in **Settings → Folders**, in the **Files** tab, or in the desktop/tablet sidebar under **Collections**. Deleting a folder moves its items up one level; nothing inside is deleted. Move items via multi-select ("Move to Folder") or drag onto a sidebar folder on desktop.
- **Multi-select & swipe:** Hold an item (or Cmd/Ctrl-click) for Select All, Favorite, Move to Folder, and Move to Trash (with Undo). On phones, swipe right to favorite and swipe left to move to Trash.
- **Protected items:** Toggling **Protect** on an item requires authentication every time it is opened (biometrics/screen lock, passkey, PIN, or master password) and hides it again when you leave or lock. Protected 2FA codes stay hidden in the 2FA tab until authenticated.
- **Trash:** Deleted items move to **Settings → Trash** and are permanently deleted after 30 days, or immediately with **Empty Trash**.
- **Desktop/tablet vs phone layout:** Tablets and desktops show Vault, 2FA, Files, Password Health, Password Generator, Encryption Tool, Account, and Settings in the left sidebar (with Cmd/Ctrl+K command palette). On phones, Password Generator, Password Health, Encryption Tool, Account, and Lock Vault live inside Settings.
- **Website autofill URLs:** A login's Website field controls browser extension autofill. Additional domains go under **More Options → Other Websites**.

## 2FA Authenticator & Moving Codes

- **Adding 2FA:** In the **2FA** tab tap `+ → Add 2FA` to scan a QR code or enter a setup key (or paste an `otpauth://` URI). Inside a login item, tap **Set Up 2FA** to attach a code to that login.
- **Actions:** Tap any code to copy. Hold a code on phones (or click on desktop/tablet) to Copy Code, Rename, **Show QR Code**, Open Item, or Delete/Remove 2FA.
- **Exporting/moving to another authenticator app:** Use **Show QR Code** (requires authentication) and scan the QR code with the other app.
- **Liso Cloud Free vs Premium:** On Liso Cloud Free, 2FA secrets can still be stored, renamed, exported, and viewed via Show QR Code, while live TOTP codes require Liso Premium (or Families/Lifetime). This Device Only and self-hosted accounts are never locked.

## Password Health & Breach Scanner

- **Password Health** checks for weak, reused, and old passwords, missing 2FA, insecure HTTP websites, and pack audits — all locally on your device.
- **Breach Scanner ("Check for Breaches"):** Runs only when you tap it. Uses Have I Been Pwned k-anonymity with padding (only the first 5 characters of each password's SHA-1 hash are sent; passwords never leave your device).
- **Liso Cloud Free:** Shows the on-device count of items needing attention per category; viewing the specific items and running the breach check require Premium. Self-hosted and This Device Only are unrestricted.

## Encrypted Files & In-Memory Previews

- **File vault:** Upload files in the **Files** tab; every file is encrypted on-device before upload. Supports folders, path bar navigation, search across all folders, sorting, Grid/List view, multi-select, and drag-and-drop on desktop.
- **In-memory previews:** Previews run 100% locally on-device with no file contents or filenames sent anywhere. Supported previews include images (JPG, PNG, GIF, WebP, BMP, ICO; HEIC on Apple devices), SVG, PDF (with password support), video/audio (iOS, Android, macOS, and web; Windows/Linux use Save), Markdown, JSON/GeoJSON, Jupyter notebooks, CSV/TSV, Excel (`.xlsx`), Word (`.docx`), PowerPoint (`.pptx`), ZIP/TAR/GZ archive listings, `.ics`, `.vcf`, `.eml`, subtitles, diffs, fonts, SQLite (read-only), and syntax-highlighted code.
- **Not previewed (use Save):** Legacy `.doc`/`.xls`/`.ppt`, RTF, EPUB, Pages/Keynote, RAW/PSD/TIFF, 7z/RAR, and MKV/AVI/WMV video.
- **Server requirement:** File storage requires Liso Cloud (Premium: 10 GiB / 2 GiB per file; Lifetime: 5 GiB / 800 MiB per file; Families: 10 GiB per member) or a self-hosted server with Cloudflare R2 enabled. Otherwise the app shows `"File storage is not available on this server"`.

## Shared Vaults & Safety Numbers

- **Sharing:** Invite another Liso user by their **Liso ID** (found at the top of Settings; it is a public identifier, not a secret) via **Settings → Vaults → [Vault] → Invite Member**. Roles: Owner, Admin, Editor, Viewer.
- **Safety Numbers:** Compare Safety Numbers in person or over a call and tap **Mark as Verified**. If a member's status shows **Safety Number changed**, their security key changed (e.g., after account recovery) — verify with them directly before tapping **Mark as Verified**.
- **Removing a member:** **Remove Member** rotates the vault key immediately; note that a removed member may still hold copies of items they previously viewed.

## Emergency Access (View-Only)

- **Location:** **Settings → Account → Emergency Access** (phones) or **Account → Emergency Access** (tablets/desktops). Requires a sync server. Adding trusted contacts requires Premium/Lifetime/Families on Liso Cloud (accepting an invite works on Free; self-hosted is unrestricted).
- **How it works:** View-only access to vaults you **own** (items only; encrypted file attachments are not included). Trusted contacts cannot edit, delete, take over your account, or reset your master password.
- **Setup (up to 5 trusted contacts on the same server):**
  1. Tap **Add Trusted Contact**, enter their Liso ID, and pick a waiting period (1–30 days, default 7).
  2. The contact opens **Emergency Access → Granted to Me**, compares the Safety Number, and taps **Accept**.
  3. You compare the Safety Number and tap **Confirm Contact** to seal vault keys to them.
  4. In an emergency, the contact taps **Request Access**. You see a red banner in the app and can **Reject Request** or **Approve Now**. If not rejected before the waiting period ends, the contact can view and export an encrypted `.liso` backup.
- **Important:** Liso has no email or push notifications for emergency requests — only the in-app banner. Choose a longer waiting period if you rarely open Liso. You can **Stop Access**, **Remove Contact**, or **Change Wait Period** anytime.

## Devices Management

- **Settings → Devices** groups signed-in devices into **This Device**, **Other Devices**, and **Revoked Devices**.
- Tap any device to see status, how it was added (Created account, Approved with QR code, or Signed in with recovery phrase), platform/OS/browser details, approximate location & shortened IP, and Device Key Fingerprint.
- **Rename** syncs your custom device name across devices. **Revoke** immediately ends a lost or stolen device's live session and wipes its local vault the next time it connects. If your recovery phrase may also be exposed, rotate it in **Settings → Security → Rotate Recovery Phrase**.

## Security Settings, Quick Unlock & Clipboard

- **Biometrics & Device Passcode:** Available on iOS, Android, and macOS (**Settings → Security**). Turning on biometrics requires a passkey or master password.
- **PIN Unlock:** Available on mobile and desktop (not web). 6–12 digits on mobile/macOS; 8–12 digits on Windows/Linux (protected by the system keychain). Simple PINs like `123456` are blocked. After 5 wrong PINs, PIN unlock is disabled and the master password is required. PINs are per-device and never synced.
- **Passkey Unlock (WebAuthn PRF):** Available on Web, iOS 18+, macOS 15+, Android, and Windows (requires a passkey provider or hardware security key supporting PRF/hmac-secret; not available on Linux). Set up per device; it unlocks Liso on that device only and does not replace the recovery phrase.
- **Unlock order & periodic master password check:** Biometrics/screen lock → Passkey → PIN → Master Password. By default, every **14 days** (configurable to 7, 14, or 30 days) Liso asks for your master password once when using PIN, passkey, or screen lock.
- **High-security confirmations:** Changing the master password, viewing the Emergency Kit, rotating the recovery phrase, turning off Travel Mode, or enabling PIN/device passcode always require the master password. Changing the master password or rotating the recovery phrase turns off quick unlock (PIN, passkeys, biometrics) on that device until re-enabled.
- **Auto-lock & Clipboard:** Auto-lock options: 1 min, 5 min (default), 15 min, 1 hr, Never, plus Lock in Background. Clear Clipboard After: 15 s, 30 s (default), 60 s, Never (also clears on lock). On Android 10+, background clipboard clearing may also clear a newer item copied in another app; set Clear Clipboard After to Never if needed.

## Desktop Quick Panel (macOS, Windows, Linux)

- **What it is:** A compact menu bar / system tray window for quickly copying passwords, usernames, and 2FA codes without opening the full app.
- **Shortcut:** **⌘⇧Space** on macOS, **Ctrl+Shift+Space** on Windows/Linux (customizable in **Settings → Security → Desktop → Quick Panel Shortcut**). On Linux, `liso --quick-panel` also opens it.
- **Keyboard inside Quick Panel:** Up/Down to navigate, Enter to copy the main value, ⌘C/Ctrl+C for password, ⌘B/Ctrl+B for username, ⌘O/Ctrl+O to open in the main window, Esc to close.
- **Linux notes:** Stock GNOME requires the AppIndicator extension for a tray icon; Wayland desktops may restrict global shortcuts (a desktop custom shortcut running `liso --quick-panel` works everywhere).

## Browser Extension (Chrome 116+, Firefox 128+)

- **Setup:** Sign in with your recovery phrase or pair via QR code with a signed-in device. Supports Liso Cloud and self-hosted servers. Safari is not available yet.
- **Autofill shortcut:** **Cmd+Shift+L** (Mac) or **Ctrl+Shift+L** (Windows/Linux), or via the right-click menu.
- **Safety protections:** Uses the Public Suffix List for strict registrable-domain matching, never fills hidden fields or cross-origin iframes, warns on plain HTTP and look-alike IDN domains, and asks confirmation before filling payment cards or identities on a new site.
- **Auto-lock:** Locks after 15 minutes by default, when the computer screen locks, or when the browser restarts.
- **If autofill doesn't trigger:** Check that the extension is unlocked, the item's Website matches the current domain, and the field isn't in a cross-origin frame; use the extension popup to fill manually.

## Moving to Liso Cloud (from This Device Only or Self-Hosted)

- **Path:** **Account → Move to Liso Cloud** (or CLI: `liso account move --to https://api.lisovault.com`).
- **What stays the same:** Recovery phrase, master password, Liso ID, Safety Numbers, items, folders, vaults, files (within Liso Cloud limits), and local quick unlock.
- **What does not move automatically:** Item history, members of shared vaults (re-invite them on Liso Cloud), emergency contacts (re-add them), and Liso Send links.
- **Other devices & browser extension:** When moving from a self-hosted server, other devices and the browser extension detect the signed move and offer **Switch this device** / **Switch this browser** (CLI: `liso account follow`).
- **Safety:** Nothing changes on your device until Liso Cloud verifies the encrypted copy item by item. If cancelled or interrupted, your original account remains untouched.

## Liso Families (Liso Cloud)

- **Coverage:** One subscription covers up to **6 separate Liso Cloud accounts** (organizer + 5 members), each with full Premium (2FA codes, Password Health, breach scanner, 10 GiB encrypted files each, 100 vaults, unlimited sharing, emergency access).
- **Privacy:** Every member keeps their own private vault; the organizer cannot see members' items.
- **Inviting & joining:** Manage under **Account → Family**. Invite existing accounts by Liso ID or share a one-time invite code (`FAM-XXXXX-XXXXX-XXXXX`, expires after 14 days). No email invites. An account can belong to one family at a time.
- **Optional Family vault:** The organizer can tap **Create a family vault** to create a shared vault inviting all members. Removing someone from the family does not remove them from shared vaults — remove them in the vault settings separately.
- **When a member leaves or plan lapses:** Members return to their own plan or Liso Cloud Free immediately; nothing is deleted and vaults never become read-only.

## Liso Cloud Trials, Downgrades, Billing & Refunds

- **14-day free trial:** Every new Liso Cloud account starts with 14 days of Premium automatically (no credit card required). After the trial or if a paid plan lapses, the account moves to **Liso Cloud Free** — never read-only, nothing is deleted, sync keeps working. Over-limit files stay downloadable/deletable and existing vaults/members keep working; only new uploads/vaults/invites above Free limits are paused.
- **Where to buy & manage:**
  - **iOS / macOS:** Apple App Store (`Settings → Apple ID → Subscriptions`). Refunds via `reportaproblem.apple.com`.
  - **Android:** Google Play (`Google Play → Payments & subscriptions → Subscriptions`). Refunds via Google Play.
  - **Web / Windows / Linux:** Browser checkout via **Dodo Payments** (manage via **Settings → Liso Cloud → Manage Subscription** or the receipt email link; billing help via `hello@lisovault.com`).
- **Restore Purchases:** **Settings → Liso Cloud → Restore Purchases** while signed into the same Apple ID or Google account.
- **Deleting an account does not cancel a store subscription** — cancel in App Store, Google Play, or Dodo Payments first.

## Upgrading from Liso v1 & Pro Carry-Over

- **New recovery phrase:** Every v1 user creates a new Liso 2 vault with a new 24-word recovery phrase. Your old v1 phrase is preserved inside a protected item called **"Liso v1 wallet (legacy)"**.
- **Three migration paths** (**Settings → Migrate from Liso v1**):
  1. **Import Liso v1 from This Device** (after updating on the same device).
  2. **Restore from Liso v1 Cloud** (using your v1 recovery phrase).
  3. **Import a Liso v1 File** (`.liso` vault file or v1 JSON export — works offline on any build).
- **v1 Pro / Lifetime carry-over:** On App Store / Google Play, tap **Settings → Liso Cloud → Restore Purchases** with the same store account. For Gumroad licenses or cross-platform claims, go to **Settings → Migrate from Liso v1 → Claim v1 Pro / Lifetime** while signed in to Liso Cloud (email `hello@lisovault.com` if a claim fails).

## Importing & Exporting Vaults

- **Import:** **Settings → Import Items → Detect Automatically** (or pick from Bitwarden, 1Password `.1pux`, LastPass, KeePass, Chrome, Firefox, Apple Passwords, Dashlane CSV `.zip`, NordPass, Proton Pass `.zip`, generic CSV/JSON, or restore a `.liso` backup). Zip exports from 1Password, Proton Pass, and Dashlane can be selected directly without unzipping. Preview counts are shown before committing.
- **Export:** **Settings → Export Vault** (or **Account → Export My Data**): Encrypted Backup (`.liso`, passphrase-protected), Unencrypted CSV, or Unencrypted JSON. CLI: `liso export --format liso|json|csv`.

## Common Error Messages & Troubleshooting

- **"Incorrect Master Password":** Try your newest password (if changed on another device), or tap **Forgot Password?** to restore with your recovery phrase and set a new password. (Warning: on a "This Device Only" vault, signing out deletes the local vault unless you have an exported backup.)
- **"Invalid Seed Phrase":** Check spelling and word order. A Liso v1 phrase does not open a Liso 2 vault directly — use **Settings → Migrate from Liso v1**.
- **"This device was signed out from another device":** The device was revoked; set it up again via QR pairing or your recovery phrase.
- **"Pairing ended. Try again." / wrong 6-digit code:** Pairing codes expire after 2 minutes or 3 wrong attempts; start pairing again from **Settings → Devices → Approve New Device**.
- **"Biometric unlock failed. Enter your master password":** Device biometrics changed or failed; unlock with your master password, then re-enable biometrics in **Settings → Security**.
- **"This item was edited on two devices. Both values were kept":** Sync conflict resolved safely without data loss — review both values in the item and keep the one you want.
- **"A change was rejected by the server" (Liso Cloud):** Trial ended or plan quota reached; check **Settings → Liso Cloud** to upgrade or restore purchases.
- **Web App (`app.lisovault.com`) limits:** No biometric or PIN unlock (use master password or WebAuthn PRF passkey). Encrypted vault data is stored in browser IndexedDB — clearing site data or using a private window removes the device (sign back in with recovery phrase or QR pairing). Clipboard auto-clear runs only while the tab stays open.
