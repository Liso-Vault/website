import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Layout from "../../components/Layout";
import SeoHead from "../../components/SeoHead";
import PageBreadcrumb from "../../components/PageBreadcrumb";
import FaqSection from "../../components/FaqSection";
import { SITE } from "../../lib/siteConfig";
import { LAST_UPDATED } from "../../lib/seoData.mjs";
import { getGithubStats } from "../../lib/githubStats";

const CHARSETS = {
  lower: "abcdefghijkmnopqrstuvwxyz",
  lowerFull: "abcdefghijklmnopqrstuvwxyz",
  upper: "ABCDEFGHJKLMNPQRSTUVWXYZ",
  upperFull: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  digits: "23456789",
  digitsFull: "0123456789",
  symbols: "!@#$%^&*-_=+?~",
};

const WORDS = [
  "anchor", "apricot", "aurora", "badger", "bamboo", "beacon", "bison", "breeze",
  "cactus", "canyon", "cedar", "cipher", "citadel", "clover", "cobalt", "comet",
  "copper", "coral", "cosmos", "cypress", "delta", "dolphin", "eclipse", "ember",
  "emerald", "falcon", "fjord", "flint", "forest", "fossil", "galaxy", "garnet",
  "glacier", "granite", "harbor", "hazel", "helium", "horizon", "indigo", "island",
  "jasper", "juniper", "kayak", "kelp", "kestrel", "lagoon", "lantern", "laurel",
  "lichen", "lotus", "magnet", "mango", "marble", "meadow", "mercury", "meteor",
  "mineral", "mint", "monarch", "moss", "nebula", "nectar", "nickel", "nordic",
  "nutmeg", "oasis", "obsidian", "ochre", "olive", "onyx", "opal", "orbit",
  "orchid", "osprey", "otter", "papaya", "pebble", "pelican", "pepper", "petal",
  "phoenix", "pine", "planet", "plover", "poplar", "prism", "puffin", "quartz",
  "quiver", "radish", "raven", "redwood", "reef", "ridge", "ripple", "river",
  "saffron", "salmon", "sapphire", "sequoia", "shadow", "shell", "sierra", "silver",
  "slate", "solstice", "sparrow", "spruce", "starling", "summit", "sunset", "timber",
  "topaz", "trident", "tundra", "urchin", "valley", "velvet", "verbena", "violet",
  "walnut", "willow", "wombat", "yarrow", "zenith", "zephyr", "zircon", "zinnia",
];

const FAQS = [
  {
    q: "Is this password generator truly offline and private?",
    a: "Yes. Passwords and passphrases are generated directly in your browser using window.crypto.getRandomValues() with rejection sampling to eliminate modulo bias. Zero network requests are made.",
  },
  {
    q: "How long should a strong password or passphrase be?",
    a: "For random passwords, 16–20 characters with mixed case, digits, and symbols yields over 100 bits of entropy. For passphrases, 5–6 random words provide high memorability and strong brute-force resistance.",
  },
  {
    q: "Does Liso include a password generator in its apps and CLI?",
    a: "Yes. Liso 2 includes a built-in password and passphrase generator with local history on iOS, Android, macOS, Windows, Linux, the browser extension, and the liso CLI.",
  },
];

function secureRandomInt(max) {
  if (typeof window === "undefined" || !window.crypto?.getRandomValues) {
    return Math.floor(Math.random() * max);
  }
  const range = 0x100000000;
  const limit = range - (range % max);
  const buf = new Uint32Array(1);
  let val = 0;
  do {
    window.crypto.getRandomValues(buf);
    val = buf[0];
  } while (val >= limit);
  return val % max;
}

export default function PasswordGeneratorPage({ githubStats }) {
  const [mode, setMode] = useState("password");
  const [length, setLength] = useState(20);
  const [useUpper, setUseUpper] = useState(true);
  const [useLower, setUseLower] = useState(true);
  const [useDigits, setUseDigits] = useState(true);
  const [useSymbols, setUseSymbols] = useState(true);
  const [avoidAmbiguous, setAvoidAmbiguous] = useState(true);
  const [wordCount, setWordCount] = useState(5);
  const [separator, setSeparator] = useState("-");
  const [capitalize, setCapitalize] = useState(true);
  const [includeNumber, setIncludeNumber] = useState(true);
  const [output, setOutput] = useState("");
  const [entropy, setEntropy] = useState(0);
  const [copied, setCopied] = useState(false);

  const generate = useCallback(() => {
    setCopied(false);
    if (mode === "password") {
      let pool = "";
      const required = [];
      if (useLower) {
        const set = avoidAmbiguous ? CHARSETS.lower : CHARSETS.lowerFull;
        pool += set;
        required.push(set[secureRandomInt(set.length)]);
      }
      if (useUpper) {
        const set = avoidAmbiguous ? CHARSETS.upper : CHARSETS.upperFull;
        pool += set;
        required.push(set[secureRandomInt(set.length)]);
      }
      if (useDigits) {
        const set = avoidAmbiguous ? CHARSETS.digits : CHARSETS.digitsFull;
        pool += set;
        required.push(set[secureRandomInt(set.length)]);
      }
      if (useSymbols) {
        pool += CHARSETS.symbols;
        required.push(CHARSETS.symbols[secureRandomInt(CHARSETS.symbols.length)]);
      }
      if (!pool) {
        pool = CHARSETS.lowerFull;
        required.push(pool[secureRandomInt(pool.length)]);
      }
      const chars = [...required];
      while (chars.length < length) {
        chars.push(pool[secureRandomInt(pool.length)]);
      }
      for (let i = chars.length - 1; i > 0; i--) {
        const j = secureRandomInt(i + 1);
        [chars[i], chars[j]] = [chars[j], chars[i]];
      }
      setOutput(chars.slice(0, length).join(""));
      setEntropy(Math.round(length * Math.log2(pool.length)));
    } else {
      const picked = [];
      for (let i = 0; i < wordCount; i++) {
        let w = WORDS[secureRandomInt(WORDS.length)];
        if (capitalize) w = w[0].toUpperCase() + w.slice(1);
        picked.push(w);
      }
      let result = picked.join(separator);
      let bits = wordCount * Math.log2(WORDS.length);
      if (includeNumber) {
        const num = secureRandomInt(90) + 10;
        result += `${separator}${num}`;
        bits += Math.log2(90);
      }
      setOutput(result);
      setEntropy(Math.round(bits));
    }
  }, [mode, length, useUpper, useLower, useDigits, useSymbols, avoidAmbiguous, wordCount, separator, capitalize, includeNumber]);

  useEffect(() => {
    generate();
  }, [generate]);

  const handleCopy = async () => {
    if (!output) return;
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const strengthLabel =
    entropy >= 100 ? "Very Strong" : entropy >= 70 ? "Strong" : entropy >= 50 ? "Moderate" : "Weak";

  return (
    <Layout githubStats={githubStats}>
      <SeoHead
        title="Free Password & Passphrase Generator — Liso"
        description="Generate cryptographically random passwords and Diceware passphrases locally using Web Crypto (crypto.getRandomValues). Zero tracking, zero server calls."
        path="/tools/password-generator"
        breadcrumbLabel="Password Generator"
        faqs={FAQS}
        dateModified={LAST_UPDATED}
      />

      <PageBreadcrumb label="Password Generator" parent={{ name: "Free Tools", path: "/tools" }} />

      <article className="mx-auto max-w-4xl px-5 sm:px-8 pt-10 pb-16">
        <header>
          <p className="text-xs font-mono uppercase tracking-wider text-[#00A465] dark:text-[#02F297]">
            Web Crypto CSPRNG · 100% Client-Side
          </p>
          <h1 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-[#141414] dark:text-white leading-[1.1]">
            Cryptographic Password &amp; Passphrase Generator
          </h1>
          <p className="aeo-summary mt-4 text-base text-[#4B5751] dark:text-[#A5B1AA] leading-relaxed">
            Generate unbiased random passwords and memorable passphrases directly in your browser using <code className="font-mono">crypto.getRandomValues()</code>. Nothing is ever sent to a server.
          </p>
        </header>

        <section className="mt-8 liso-card p-6 sm:p-8">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setMode("password")}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                mode === "password"
                  ? "bg-[#00A465] text-white dark:bg-[#02F297] dark:text-[#0B120E]"
                  : "border border-black/10 dark:border-white/10 text-[#4B5751] dark:text-[#A5B1AA]"
              }`}
            >
              Random Password
            </button>
            <button
              type="button"
              onClick={() => setMode("passphrase")}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                mode === "passphrase"
                  ? "bg-[#00A465] text-white dark:bg-[#02F297] dark:text-[#0B120E]"
                  : "border border-black/10 dark:border-white/10 text-[#4B5751] dark:text-[#A5B1AA]"
              }`}
            >
              Passphrase
            </button>
          </div>

          <div className="mt-6 rounded-xl border border-black/10 dark:border-white/10 bg-black/[0.03] dark:bg-black/40 p-4 sm:p-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <output className="font-mono text-lg sm:text-xl break-all text-[#141414] dark:text-white select-all">
              {output || "Generating..."}
            </output>
            <div className="flex items-center gap-2 shrink-0">
              <button type="button" onClick={handleCopy} className="liso-btn-primary text-sm px-4 py-2">
                {copied ? "Copied!" : "Copy"}
              </button>
              <button type="button" onClick={generate} className="liso-btn-secondary text-sm px-4 py-2">
                Regenerate
              </button>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-[#4B5751] dark:text-[#9FA8A3]">
            <span>
              Estimated entropy: <strong className="text-[#00A465] dark:text-[#02F297]">{entropy} bits</strong> ({strengthLabel})
            </span>
            <span>Length: {output.length} chars</span>
          </div>

          {mode === "password" ? (
            <div className="mt-6 space-y-5">
              <div>
                <div className="flex justify-between text-sm text-[#141414] dark:text-white">
                  <label htmlFor="pw-length">Password length</label>
                  <span className="font-mono font-semibold">{length}</span>
                </div>
                <input
                  id="pw-length"
                  type="range"
                  min={8}
                  max={64}
                  value={length}
                  onChange={(e) => setLength(Number(e.target.value))}
                  className="mt-2 w-full accent-[#00A465] dark:accent-[#02F297]"
                />
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm text-[#141414] dark:text-[#E8F5EE]">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={useUpper} onChange={(e) => setUseUpper(e.target.checked)} />
                  Uppercase (A–Z)
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={useLower} onChange={(e) => setUseLower(e.target.checked)} />
                  Lowercase (a–z)
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={useDigits} onChange={(e) => setUseDigits(e.target.checked)} />
                  Digits (0–9)
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={useSymbols} onChange={(e) => setUseSymbols(e.target.checked)} />
                  Symbols (!@#$…)
                </label>
                <label className="flex items-center gap-2 cursor-pointer col-span-2">
                  <input type="checkbox" checked={avoidAmbiguous} onChange={(e) => setAvoidAmbiguous(e.target.checked)} />
                  Exclude ambiguous chars (0, O, l, 1, I)
                </label>
              </div>
            </div>
          ) : (
            <div className="mt-6 space-y-5">
              <div>
                <div className="flex justify-between text-sm text-[#141414] dark:text-white">
                  <label htmlFor="word-count">Number of words</label>
                  <span className="font-mono font-semibold">{wordCount}</span>
                </div>
                <input
                  id="word-count"
                  type="range"
                  min={3}
                  max={10}
                  value={wordCount}
                  onChange={(e) => setWordCount(Number(e.target.value))}
                  className="mt-2 w-full accent-[#00A465] dark:accent-[#02F297]"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-[#141414] dark:text-[#E8F5EE]">
                <label className="flex items-center gap-2">
                  <span>Separator:</span>
                  <select
                    value={separator}
                    onChange={(e) => setSeparator(e.target.value)}
                    className="rounded-md border border-black/15 dark:border-white/15 bg-transparent px-2 py-1 font-mono"
                  >
                    <option value="-">Hyphen (-)</option>
                    <option value=".">Dot (.)</option>
                    <option value="_">Underscore (_)</option>
                    <option value=" ">Space</option>
                  </select>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={capitalize} onChange={(e) => setCapitalize(e.target.checked)} />
                  Capitalize words
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={includeNumber} onChange={(e) => setIncludeNumber(e.target.checked)} />
                  Append 2-digit number
                </label>
              </div>
            </div>
          )}
        </section>

        <section className="mt-10 liso-card p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-[#141414] dark:text-white">
              Save this password in a zero-knowledge vault
            </h2>
            <p className="mt-1 text-sm text-[#4B5751] dark:text-[#9FA8A3]">
              Liso encrypts every login with XChaCha20-Poly1305 and syncs via Liso Cloud, your own Cloudflare Worker, or offline.
            </p>
          </div>
          <a href={SITE.webAppUrl} className="liso-btn-primary shrink-0">
            Open Liso Web Vault
          </a>
        </section>

        <div className="mt-12">
          <FaqSection items={FAQS} title="Password Generator FAQ" subtitle="" />
        </div>

        <nav className="mt-10 flex flex-wrap gap-4 text-sm text-[#00A465] dark:text-[#02F297]" aria-label="Related tools">
          <Link href="/tools/password-strength-checker" className="hover:underline">
            → Check Password Strength &amp; Entropy
          </Link>
          <Link href="/tools/2fa-qr-viewer" className="hover:underline">
            → Test 2FA / TOTP Codes Locally
          </Link>
        </nav>
      </article>
    </Layout>
  );
}

export async function getStaticProps() {
  const githubStats = await getGithubStats();
  return { props: { githubStats } };
}
