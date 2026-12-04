<!--
DRAFT — pending legal review. Not published. Closed (site/, Liso Engine License).
Written 2026-12-02 against commit b331881. [TBD] items need the owner or counsel.
-->

# Liso Terms of Service

**DRAFT — pending legal review.** Effective date: [TBD]. Last updated: 2026-12-04.

These terms apply between you and Stackwares ("we", "us") [TBD: legal entity, address] when you
use the Liso apps, browser extension, `liso` command-line tool, and the hosted sync service
**Liso Cloud**. Our [Privacy Policy](privacy.md) explains how we handle information.

## 1. The software

- The Liso apps, browser extension and sync server are licensed under the **GNU Affero General
  Public License v3.0 only**; the specification, SDKs, CLI, packs and self-host tooling under the
  **Apache License 2.0**. Those licences govern your rights to use, copy, modify and distribute the
  code and override these terms for the code itself. The licences do not grant rights to the Liso
  name and logo (see TRADEMARKS.md).
- Apps downloaded from the Apple App Store are also subject to Apple's Licensed Application End
  User License Agreement, to the extent it does not conflict with the open-source licence [counsel:
confirm the AGPL / App Store interaction and wording].

## 2. Your account and your keys

- A Liso account has no email or username. You hold the keys: your **recovery phrase**, your
  **master password** and your enrolled devices.
- **We cannot recover your vault.** If you lose your recovery phrase and can no longer unlock any
  enrolled device, your data is permanently inaccessible, and we cannot reset passwords, recover
  phrases or decrypt data. Keep your Emergency Kit safe.
- You are responsible for the security of your devices, recovery phrase, master password, exports,
  and any CLI session keys you create or give to AI agents through `liso mcp`.

## 3. Liso Cloud

- Liso Cloud stores your end-to-end encrypted data so you can sync it between devices and share
  vaults. New accounts get a free trial period [TBD: confirm length, currently 14 days; pricing
is an open owner decision]. After the trial, adding data requires an active plan; you can still
  read, sync, export and delete existing data.
- Plans (monthly, annual, lifetime) have storage and usage limits shown at purchase [TBD: publish
final limits]. A lifetime plan is for the life of the Liso Cloud service, with the storage limit
  stated at purchase [counsel: define "lifetime"].
- **Purchases and renewals.** Store purchases are billed by Apple or Google and renew automatically
  unless cancelled at least 24 hours before the end of the period; manage them in your store
  account. Web purchases are sold by **Dodo Payments** as merchant of record under its terms.
  Refunds are handled by the seller of record (Apple, Google or Dodo) under their policies and
  applicable law.
- Deleting your Liso account does not cancel a store subscription.
- **Gift codes.** We may give out codes that unlock a Liso Cloud plan without payment, for a
  stated period or for the life of the service. A gift code has no cash value; it can't be sold,
  transferred or exchanged, can be redeemed once per account, and must be redeemed by the date
  given with it. A gifted plan does not renew and ends on its stated date. We may switch off a code
  shared beyond the people it was meant for, and revoke a gifted plan obtained through abuse,
  fraud or automated means. Gifted lifetime plans follow the lifetime terms above.
- We may change plans or prices with notice; changes apply from your next billing period.
- We aim to keep Liso Cloud available but do not guarantee uninterrupted service. Keep your own
  encrypted backups (Settings → Export Vault).
- If we ever shut down Liso Cloud, we will give at least [TBD: 90] days' notice so you can export
  your data or move to a self-hosted server.

## 4. Self-hosting

You may run the open-source sync server yourself. A self-hosted server is operated by you, not us:
you are responsible for its security, backups, availability, who may register on it, and
compliance with law for the data it holds. We provide the server software "as is" under its licence.

## 5. Acceptable use

Do not use Liso Cloud to: break the law; store or share content that infringes others' rights or
is illegal to possess; attack, probe or overload the service or other users; circumvent quotas,
rate limits or registration controls; create accounts in bulk; or resell the service without
permission. We may suspend or remove accounts that do, and limit accounts that threaten the
service's stability. Because content is encrypted, we act on account and traffic behaviour and on
valid legal requests, not on what we cannot read.

## 6. Packs and third-party content

Packs are data-only add-ons (templates, importers, audits, themes). Third-party packs are made by
others; review them before installing. We are not responsible for third-party packs, importers'
source files, or third-party services you connect to.

## 7. AI agents and automation

If you connect AI agents with `liso mcp` or automate the CLI, you decide which vaults, folders and
tags they can reach and approve each secret access. You are responsible for actions taken with the
access you grant.

## 8. Disclaimers and liability

[Counsel to draft: warranty disclaimer ("as is"), limitation of liability (e.g. capped at amounts
paid in the last 12 months), exclusions required by consumer law, indemnity.] Nothing in these
terms limits rights you have under mandatory consumer-protection law.

## 9. Export and sanctions

Liso uses encryption. You agree to comply with export-control and sanctions laws that apply to you,
and not to use Liso Cloud from, or on behalf of persons in, embargoed countries or on restricted-
party lists [counsel: align with docs/EXPORT-COMPLIANCE.md].

## 10. Termination

You may stop using Liso and delete your account at any time (Settings → Account → Delete Account).
We may terminate or suspend accounts for material breach of these terms, with notice where
practical.

## 11. Changes

We will post changes here and update the date above; material changes will be announced in the app
or on our website. Continued use after changes take effect means you accept them.

## 12. Governing law and contact

[TBD: governing law, venue, dispute resolution, consumer carve-outs.] Contact: [TBD: hello@lisovault.com].
Security reports: security@lisovault.com.
