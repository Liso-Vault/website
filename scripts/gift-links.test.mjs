// The phone apps must never open lisovault.com/g/<code> links (gift codes plan §9).
// A gift link has to land on the website, which sends people to app.lisovault.com/redeem, so a
// store app never shows a redeem screen. Run: npm test
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => readFileSync(path.join(ROOT, p), "utf8");
const stripJsonc = (s) => s.replace(/^\s*\/\/.*$/gm, "");

const aasa = JSON.parse(read("public/.well-known/apple-app-site-association"));
const assetlinks = JSON.parse(read("public/.well-known/assetlinks.json"));
const wrangler = JSON.parse(stripJsonc(read("wrangler.jsonc")));

const SAMPLE = "/g/LISO-ABCDE-12345";

/** Apple's component pattern: `*` any run, `?` one character. */
function applePathMatches(pattern, p) {
  const re = new RegExp(
    "^" + pattern.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*").replace(/\?/g, ".") + "$",
  );
  return re.test(p);
}

/** Whether an AASA applinks block would hand `p` to an app (first matching component wins). */
function aasaOpensPath(doc, p) {
  const details = doc?.applinks?.details ?? [];
  for (const d of details) {
    if (Array.isArray(d.components)) {
      for (const c of d.components) {
        if (typeof c["/"] !== "string") continue;
        if (applePathMatches(c["/"], p)) {
          if (!c.exclude) return true;
          break;
        }
      }
    }
    if (Array.isArray(d.paths)) {
      for (const raw of d.paths) {
        const exclude = raw.startsWith("NOT ");
        if (applePathMatches(exclude ? raw.slice(4) : raw, p)) {
          if (!exclude) return true;
          break;
        }
      }
    }
  }
  return false;
}

test("AASA keeps webcredentials for passkeys and password autofill", () => {
  assert.ok(Array.isArray(aasa.webcredentials?.apps) && aasa.webcredentials.apps.length > 0);
});

test("the Worker, not the static export, serves /g/*", () => {
  assert.ok(wrangler.assets.run_worker_first.includes("/g/*"));
});

test("matcher sanity: applinks '/*' covers /g/, an exclude before it does not", () => {
  assert.equal(aasaOpensPath({ applinks: { details: [{ components: [{ "/": "/*" }] }] } }, SAMPLE), true);
  assert.equal(
    aasaOpensPath({ applinks: { details: [{ components: [{ "/": "/g/*", exclude: true }, { "/": "/*" }] }] } }, SAMPLE),
    false,
  );
  assert.equal(aasaOpensPath({ webcredentials: { apps: ["x"] } }, SAMPLE), false);
});

// public/.well-known/apple-app-site-association excludes /g/* before its "/*" applinks entry, so
// the iOS app never opens a gift link (App Store 3.1.1; plan §9). This test keeps it that way.
test(
  "AASA applinks never cover /g/",
  () => {
    assert.equal(aasaOpensPath(aasa, SAMPLE), false, "apple-app-site-association would let the iOS app open /g/");
    assert.equal(aasaOpensPath(aasa, `${SAMPLE}/`), false);
  },
);

// Digital Asset Links has no path rules: `handle_all_urls` lets the Android app verify for every
// path, /g/ included, as soon as its manifest declares an autoVerify VIEW intent filter for
// lisovault.com. The app's manifest declares none today (liso-flutter client/android). The
// statement stays because `get_login_creds` (passkeys) shares the file. If the app ever needs
// App Links, it must exclude /g/ in its intent filter (pathAdvancedPattern / sspPattern rules).
test("assetlinks only targets com.liso.app (no extra apps can claim /g/)", () => {
  for (const s of assetlinks) {
    assert.equal(s.target?.namespace, "android_app");
    assert.equal(s.target?.package_name, "com.liso.app");
  }
});
