# Why Your Password Manager Shouldn't Require an Email

> Published: 2026-12-03 | Updated: 2026-12-04 | Author: Stackwares Engineering | Canonical URL: https://lisovault.com/blog/why-password-managers-should-not-require-email

Tying your password vault to an email address creates a circular dependency (your email password lives inside the vault), exposes a high-value phishing target, and leaks a permanent personal identifier into server databases and breach lists. Liso 2 eliminates email addresses entirely using random UUIDv7 account IDs, a random 256-bit Account Master Key (AMK), and a rotatable 24-word BIP-39 recovery phrase.

## 1. The hidden fragility of email-based vault accounts

Almost every mainstream password manager starts by asking for your email address. That single design decision introduces three unnecessary attack surfaces: first, a server database breach immediately links a real human identity to an encrypted vault blob; second, phishing attackers know exactly which inbox to target for fake 'suspicious login' or 'export your vault' emails; and third, your email account often becomes a single point of failure when switching devices or managing 2FA.

Worse, several architectures mix your email string directly into the KDF salt—meaning changing your email address requires re-deriving keys or re-encrypting vault material.

## 2. How Liso 2 identifies accounts without collecting an email

When you create a Liso 2 account, your device generates a random UUIDv7 account_id, a random 256-bit Account Master Key (AMK), hybrid Ed25519 + ML-DSA-65 identity keys, an X-Wing post-quantum sharing keypair, and a human-readable public Liso ID for sharing vaults.

The server never asks for your email, name, or phone number. Even when you share a vault with a family member or teammate, you invite them by their public Liso ID or a one-time invite code—and verify their identity key out-of-band using Safety Numbers.

## 3. Why Liso wraps a random AMK instead of deriving identity from your seed phrase

In naive seed-phrase designs, every key is deterministically derived from the recovery words. If someone ever glimpses your recovery phrase on paper, you have to abandon your entire account and recreate every shared vault.

Liso 2 separates key custody from account identity: your BIP-39 phrase (24 words default, 12-word also accepted on recovery) derives only a Recovery KEK (via PBKDF2-HMAC-SHA512 + HKDF-SHA256) that wraps your random AMK, plus hybrid Recovery Auth keys. If you suspect your paper phrase was seen while another device is still unlocked, you simply open Settings → Security → Rotate Recovery Phrase. Liso re-wraps the AMK under a brand-new phrase and updates the recovery slot—without changing your Liso ID, breaking shared vaults, or altering Safety Numbers.

## 4. The honest trade-off: zero backdoors means real key responsibility

Removing email accounts eliminates email-based account recovery. If you forget your master password on a synced vault, your 24-word (or 12-word) recovery phrase restores access cleanly. If you lose your recovery phrase while still signed in on another device, you can rotate to a new phrase immediately. But if you lose BOTH your recovery phrase and every signed-in device, nobody—including Stackwares—can unlock your vault.

That is why Liso 2 guides you to print or safely store your Emergency Kit PDF during setup, and supports Emergency Access (up to 5 trusted contacts with a 1–30 day waiting period and view-only access) so a trusted family member can recover your vault if something happens to you.

## Article FAQ

### How do I add a second device without an email sign-in link?

Either scan a hardened QR pairing code from an already-unlocked device (ephemeral X-Wing post-quantum channel with 6-digit HMAC confirmation and 120s TTL) or enter your 24-word (or 12-word) BIP-39 recovery phrase.

### How does Liso Cloud billing work if Liso doesn't store my email?

On iOS, Android, and macOS, Apple or Google handles billing and RevenueCat validates your entitlement against your random Liso account ID. On Web, Windows, and Linux, Dodo Payments acts as Merchant of Record for tax receipts while linking your plan strictly to your random Liso account ID.

### Are 12-word recovery phrases from earlier setups still supported?

Yes. Liso 2.1+ generates 24-word BIP-39 phrases (256 bits of entropy) by default and continues to accept 12-word BIP-39 phrases during recovery.
