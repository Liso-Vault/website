import Link from "next/link";
import Layout from "../components/Layout";
import SeoHead from "../components/SeoHead";
import PageBreadcrumb from "../components/PageBreadcrumb";
import FaqSection from "../components/FaqSection";
import { SITE } from "../lib/siteConfig";
import { CRYPTO_FAQS, CRYPTO_SPECS, LAST_UPDATED } from "../lib/seoData.mjs";
import { getGithubStats } from "../lib/githubStats";

export default function CryptographyPage({ githubStats }) {
  return (
    <Layout githubStats={githubStats}>
      <SeoHead
        title="Liso Vault v2.2 Cryptography & Post-Quantum Architecture"
        description="Inside Liso Vault v2.2 post-quantum cryptography: XChaCha20-Poly1305-IETF, Argon2id (64 MiB), X-Wing (ML-KEM-768), Ed25519 + ML-DSA-65, 24-word BIP-39 recovery, and metadata bounds."
        path="/cryptography"
        markdownPath="/cryptography.md"
        breadcrumbLabel="Cryptography"
        schemaType="TechArticle"
        ogType="article"
        faqs={CRYPTO_FAQS}
        dateModified={LAST_UPDATED}
      />

      <PageBreadcrumb label="Cryptography" markdownHref="/cryptography.md" />

      <article className="mx-auto max-w-6xl px-5 sm:px-8 pt-10 pb-12">
        <header className="max-w-3xl">
          <p className="text-xs font-mono uppercase tracking-wider text-[#00A465] dark:text-[#02F297]">
            Spec ID: liso-crypto-v2 (v2.2 Post-Quantum) · Apache-2.0 · libsodium
          </p>
          <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#141414] dark:text-white leading-[1.08]">
            Liso Vault v2 Cryptography &amp; Post-Quantum Security
          </h1>
          <p className="aeo-summary mt-5 text-base sm:text-lg text-[#4B5751] dark:text-[#A5B1AA] leading-relaxed">
            Liso Vault v2 encrypts every password, item title, note, 2FA secret, and file on your device using standard, published algorithms via <strong>libsodium 1.0.22</strong> and NIST post-quantum standards—specifically <strong>XChaCha20-Poly1305-IETF</strong>, <strong>Argon2id (64 MiB)</strong>, <strong>HKDF-SHA256</strong>, <strong>X-Wing (X25519 + ML-KEM-768)</strong>, and hybrid <strong>Ed25519 + ML-DSA-65</strong> signatures. Classical-only data is refused. Both Dart (<code className="font-mono">liso_crypto</code>) and TypeScript (<code className="font-mono">@liso/crypto-ts</code>) pass 100% of shared test vectors and NIST FIPS 204 vectors.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={SITE.specUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="liso-btn-primary"
            >
              Read SPEC.md on GitHub
            </a>
            <Link href="/security" className="liso-btn-secondary">
              Security Policy &amp; Disclosure
            </Link>
          </div>
        </header>

        {/* Key hierarchy diagram as clean pre block (100% parseable by humans & AI agents) */}
        <section className="mt-16">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141414] dark:text-white">
            Key hierarchy: random Account Master Key, rotatable recovery phrase
          </h2>
          <p className="aeo-answer mt-3 text-sm sm:text-base text-[#4B5751] dark:text-[#A5B1AA] max-w-3xl leading-relaxed">
            Your Account Master Key (AMK), hybrid Ed25519 + ML-DSA-65 identity keys, and X-Wing sharing keypair are generated randomly—not derived deterministically from your recovery phrase. Your BIP-39 phrase, master password, and device-local quick unlock methods only wrap the AMK, letting you change your password or rotate an exposed recovery phrase without re-encrypting your vault or altering your Liso ID and Safety Numbers.
          </p>

          <pre className="mt-6 rounded-2xl bg-[#141414] text-[#D9FBE9] border border-white/10 p-5 overflow-x-auto text-xs sm:text-[13px] leading-6 font-mono">
            <code className="language-text">{`Recovery Phrase (BIP-39, 24 words default / 12 accepted)
  └─ PBKDF2-HMAC-SHA512 (2048 iter) → 64-byte seed
       ├─ HKDF-SHA256("liso/v2/recovery-kek")  → Recovery KEK ──┐
       └─ HKDF-SHA256("liso/v2/recovery-auth") → Hybrid Recovery Auth (Ed25519 + ML-DSA-65)
                                                                 │
Master Password → Argon2id (64 MiB, t=3, p=1, 16B salt) → Password KEK ──┼─ wraps ─▶ Account Master Key (random 256-bit)
Quick Unlock (device-local, never synced):                       │                       │
  • Biometrics (Secure Enclave / Android Keystore) ──────────────┤                       ├─ wraps ─▶ Account Keyset (Ed25519 + ML-DSA-65 + X-Wing)
  • PIN (6–12 digits, Argon2id, 5 tries then wiped) ─────────────┤                       │             └─ SealPQ (X-Wing) ─▶ Shared Vault Keys
  • Passkey (WebAuthn PRF → HKDF "liso/v2/passkey-kek") ─────────┘                       │
                                                                                         └─ wraps ─▶ Personal Vault Keys (per key_epoch)
                                                                                                       ├─ HKDF("liso/v2/record")    → Item AEAD (XChaCha20-Poly1305)
                                                                                                       └─ HKDF("liso/v2/file-wrap") → Per-file random 256-bit DEK (64 KiB chunks)`}</code>
          </pre>
        </section>

        {/* Full Cryptographic Specification Table */}
        <section className="mt-16">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141414] dark:text-white">
            Vault v2 cryptographic primitives and parameters
          </h2>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#161616]">
            <table className="w-full text-left text-sm border-collapse min-w-[700px]">
              <thead>
                <tr className="border-b border-black/10 dark:border-white/10 bg-[#F4F6F5] dark:bg-[#1B1B1B]">
                  <th className="px-5 py-3.5 font-semibold text-[#141414] dark:text-white w-52">Layer</th>
                  <th className="px-5 py-3.5 font-semibold text-[#141414] dark:text-white w-72">Algorithm / Primitive</th>
                  <th className="px-5 py-3.5 font-semibold text-[#141414] dark:text-white">Specification details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.08] dark:divide-white/[0.08]">
                {CRYPTO_SPECS.map((row) => (
                  <tr key={row.layer}>
                    <td className="px-5 py-4 font-medium text-[#141414] dark:text-white align-top">{row.layer}</td>
                    <td className="px-5 py-4 font-mono text-xs text-[#00A465] dark:text-[#02F297] align-top">{row.primitive}</td>
                    <td className="px-5 py-4 text-[#4B5751] dark:text-[#A5B1AA] leading-relaxed align-top">{row.details}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Transparent Threat Model & Metadata Disclosure */}
        <section className="mt-16">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141414] dark:text-white">
            Threat model: exact server-visible metadata &amp; integrity bounds
          </h2>
          <p className="aeo-answer mt-3 text-sm sm:text-base text-[#4B5751] dark:text-[#A5B1AA] max-w-3xl leading-relaxed">
            Honest zero-knowledge architecture states exactly what the server can and cannot observe. Because item ciphertexts are authenticated with canonical tuple AAD <code className="font-mono">T(&quot;liso/v2/record&quot;, vault_id, record_id, record_type, key_epoch, rev)</code>, a compromised server cannot substitute records across vaults or silently replay older revisions.
          </p>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl p-6 bg-white dark:bg-[#1B1B1B] border border-[#00A465]/30 dark:border-[#02F297]/25">
              <h3 className="text-base font-semibold text-[#141414] dark:text-white">Never visible to the server</h3>
              <ul className="mt-4 space-y-2 text-sm text-[#3E4843] dark:text-[#B5C0BA] list-disc pl-5 marker:text-[#00A465] dark:marker:text-[#02F297]">
                <li>Master password, BIP-39 recovery phrase, PINs, or biometric keys</li>
                <li>Account Master Key (AMK), vault keys, or file DEKs</li>
                <li>Item titles, usernames, passwords, URLs, notes, tags, or 2FA secrets</li>
                <li>File names, MIME types, file contents, or local RAM previews</li>
                <li>Local MCP audit logs or email addresses (no email sign-in exists)</li>
              </ul>
            </div>

            <div className="rounded-2xl p-6 bg-white dark:bg-[#1B1B1B] border border-black/10 dark:border-white/10">
              <h3 className="text-base font-semibold text-[#141414] dark:text-white">Operational metadata visible to the sync server</h3>
              <ul className="mt-4 space-y-2 text-sm text-[#4B5751] dark:text-[#9FA8A3] list-disc pl-5">
                <li>Random account UUIDv7, public Liso ID, and public Ed25519 / ML-DSA-65 / X-Wing keys</li>
                <li>Vault IDs, record IDs, record types (item/folder/template), ciphertext byte sizes, revision counts, and timestamps</li>
                <li>Device names, platforms, last-seen times, and revocation status</li>
                <li>Shared-vault membership graph and roles (Owner, Admin, Editor, Viewer)</li>
                <li>Transient pairing city/country hint (held max 2 minutes, never stored) and rate-limiting IP hashes</li>
              </ul>
            </div>
          </div>

          {/* Honest audit status disclosure */}
          <div className="mt-8 rounded-2xl p-6 border border-black/10 dark:border-white/10 bg-[#F4F6F5] dark:bg-[#1A1A1A]">
            <h3 className="text-base font-semibold text-[#141414] dark:text-white">Current security audit status</h3>
            <p className="aeo-answer mt-2 text-sm text-[#4B5751] dark:text-[#A5B1AA] leading-relaxed">
              Liso 2 has completed an internal security self-audit covering cryptography, QR pairing approver flows, browser extension clickjacking defenses, MCP token isolation, server authorization, and client memory/lock hardening—all High-severity issues identified were remediated. An <strong>independent external cryptographic and protocol audit</strong> of <code className="font-mono">packages/crypto-spec</code> and <code className="font-mono">server/sync</code> is planned prior to general availability, and its full report will be published publicly.
            </p>
          </div>
        </section>
      </article>

      <FaqSection
        items={CRYPTO_FAQS}
        title="Cryptography & security FAQ"
        subtitle="Technical answers about XChaCha20-Poly1305, phrase rotation, file chunk AEAD, and audit status."
      />
    </Layout>
  );
}

export async function getStaticProps() {
  const githubStats = await getGithubStats();
  return { props: { githubStats } };
}
