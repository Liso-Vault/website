// The gift code landing page (worker/gift.ts, lisovault.com/g/<code>). Run: npm test
import test from "node:test";
import assert from "node:assert/strict";
import {
  normalizeGiftCode,
  handleGiftRequest,
  giftPathCode,
  DEFAULT_GIFT_API_BASE,
} from "../worker/gift.ts";

const CODE = "LISO-ABCDE-12345";

function upstream(status, body, calls = []) {
  return async (url, init) => {
    calls.push({ url, init });
    return new Response(body === undefined ? "" : JSON.stringify(body), {
      status,
      headers: { "Content-Type": "application/json" },
    });
  };
}

async function get(path, fetchImpl, env = {}, method = "GET") {
  const res = await handleGiftRequest(new Request(`https://lisovault.com${path}`, { method }), env, fetchImpl);
  return { res, html: method === "HEAD" ? "" : await res.text() };
}

function assertPrivateHeaders(res) {
  assert.match(res.headers.get("x-robots-tag"), /noindex/);
  assert.match(res.headers.get("cache-control"), /^private/);
  assert.equal(res.headers.get("referrer-policy"), "no-referrer");
  const csp = res.headers.get("content-security-policy");
  assert.match(csp, /default-src 'none'/);
  assert.doesNotMatch(csp, /script-src/);
}

function assertNoThirdParty(html) {
  assert.doesNotMatch(html, /<script/i, "no scripts on the gift page");
  assert.doesNotMatch(html, /googletagmanager|google-analytics|posthog|plausible/i);
  // Only the redeem link may carry the code; it goes to Liso's own web app.
  for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const target = m[1].replace(/&amp;/g, "&");
    if (/ABCDE/.test(target)) assert.ok(target.startsWith("https://app.lisovault.com/redeem?code="), target);
    if (/^https?:/.test(target)) {
      const host = new URL(target).host;
      assert.ok(
        ["app.lisovault.com", "apps.apple.com", "play.google.com"].includes(host),
        `unexpected external link ${target}`,
      );
    }
  }
}

test("normalizes codes as in Appendix A", () => {
  assert.equal(normalizeGiftCode("LISO-ABCDE-12345"), CODE);
  assert.equal(normalizeGiftCode("liso abcde 12345"), CODE);
  assert.equal(normalizeGiftCode("abcde12345"), CODE);
  assert.equal(normalizeGiftCode("  abcde-12345  "), CODE);
  // Look-alikes: O→0, I/L→1, U→V.
  assert.equal(normalizeGiftCode("LISO-OILUA-BCDEF"), "LISO-011VA-BCDEF");
  // Links.
  assert.equal(normalizeGiftCode("https://lisovault.com/g/LISO-ABCDE-12345"), CODE);
  assert.equal(normalizeGiftCode("https://lisovault.com/g/LISO-ABCDE-12345/"), CODE);
  assert.equal(normalizeGiftCode("https://app.lisovault.com/redeem?code=LISO-ABCDE-12345"), CODE);
  assert.equal(normalizeGiftCode("LISO%2DABCDE%2D12345"), CODE);
  // A 10-character code that happens to start with look-alikes of LISO is kept whole.
  assert.equal(normalizeGiftCode("L1SOABCDEF"), "LISO-11S0A-BCDEF");
});

test("rejects things that aren't codes", () => {
  for (const bad of ["", null, undefined, "LISO", "ABCDE1234", "ABCDE123456", "LISO-ABCDE-1234X9", "%%%", "x".repeat(600)]) {
    assert.equal(normalizeGiftCode(bad), null, String(bad));
  }
});

test("reads the code from /g/<code> and /g/<code>/", () => {
  assert.equal(giftPathCode("/g/LISO-ABCDE-12345"), "LISO-ABCDE-12345");
  assert.equal(giftPathCode("/g/LISO-ABCDE-12345/"), "LISO-ABCDE-12345");
  assert.equal(giftPathCode("/g/"), "");
  assert.equal(giftPathCode("/gift/x"), null);
});

test("valid Premium code: headline, redeem button, download links, private headers", async () => {
  const calls = [];
  const { res, html } = await get("/g/liso-abcde-12345/", upstream(200, { valid: true, plan: "pro", months: 3 }, calls));
  assert.equal(res.status, 200);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, `${DEFAULT_GIFT_API_BASE}/cloud/v1/gifts/preview?code=${CODE}`);
  assert.ok(calls[0].init.signal, "preview request has a timeout");
  assert.match(html, /Someone sent you 3 months of Liso Premium/);
  assert.match(html, /href="https:\/\/app\.lisovault\.com\/redeem\?code=LISO-ABCDE-12345"[^>]*>Redeem in Liso</);
  assert.match(html, /Already use Liso on your phone\? Redeem here, and your phone shows Premium on its next sync\./);
  assert.match(html, /apps\.apple\.com\/app\/id1621225567/);
  assert.match(html, /play\.google\.com\/store\/apps\/details\?id=com\.liso\.app/);
  assertPrivateHeaders(res);
  assert.match(res.headers.get("cache-control"), /max-age=60/);
  assertNoThirdParty(html);
});

test("valid Families and Lifetime headlines", async () => {
  let { html } = await get(`/g/${CODE}`, upstream(200, { valid: true, plan: "families", months: 12 }));
  assert.match(html, /Someone sent you 1 year of Liso Families, for you and 5 others/);
  ({ html } = await get(`/g/${CODE}`, upstream(200, { valid: true, plan: "lifetime", months: null })));
  assert.match(html, /Someone sent you Liso Lifetime/);
  ({ html } = await get(`/g/${CODE}`, upstream(200, { valid: true, plan: "pro", months: 1 })));
  assert.match(html, /Someone sent you 1 month of Liso Premium/);
});

test("invalid code: says so, links home, no redeem button, not cached", async () => {
  const { res, html } = await get(`/g/${CODE}`, upstream(200, { valid: false }));
  assert.equal(res.status, 404);
  assert.match(html, /This code isn(?:'|&#39;)t valid/);
  assert.match(html, /href="\/"/);
  assert.doesNotMatch(html, /Redeem in Liso/);
  assert.match(res.headers.get("cache-control"), /no-store/);
  assertPrivateHeaders(res);
  assertNoThirdParty(html);
});

test("unparseable code never reaches the API", async () => {
  const calls = [];
  const { res, html } = await get("/g/not-a-code", upstream(200, { valid: true, plan: "pro", months: 3 }, calls));
  assert.equal(calls.length, 0);
  assert.equal(res.status, 404);
  assert.match(html, /This code isn(?:'|&#39;)t valid/);
});

test("gifts off, upstream errors and timeouts still offer Redeem in Liso", async () => {
  const cases = [
    upstream(404, { error: { code: "not_found", message: "", details: { reason: "gift_unavailable" } } }),
    upstream(500, { error: { code: "internal", message: "" } }),
    upstream(429, { error: { code: "rate_limited", message: "" } }),
    upstream(200, "not json shape"),
    async () => {
      throw new DOMException("The operation timed out.", "TimeoutError");
    },
  ];
  for (const fetchImpl of cases) {
    const { res, html } = await get(`/g/${CODE}`, fetchImpl);
    assert.equal(res.status, 200);
    assert.match(html, /Redeem in Liso/);
    assert.match(html, /Someone sent you a Liso gift/);
    assert.match(res.headers.get("cache-control"), /no-store/);
    assertNoThirdParty(html);
  }
});

test("gift_invalid 404 from the API reads as invalid", async () => {
  const { res, html } = await get(
    `/g/${CODE}`,
    upstream(404, { error: { code: "not_found", message: "", details: { reason: "gift_invalid" } } }),
  );
  assert.equal(res.status, 404);
  assert.match(html, /This code isn(?:'|&#39;)t valid/);
});

test("GIFT_API_BASE overrides the API origin", async () => {
  const calls = [];
  await get(`/g/${CODE}`, upstream(200, { valid: false }, calls), { GIFT_API_BASE: "https://api-dev.lisovault.com/" });
  assert.equal(calls[0].url, `https://api-dev.lisovault.com/cloud/v1/gifts/preview?code=${CODE}`);
});

test("HEAD works and other methods are refused", async () => {
  const { res } = await get(`/g/${CODE}`, upstream(200, { valid: false }), {}, "HEAD");
  assert.equal(res.status, 404);
  const post = await get(`/g/${CODE}`, upstream(200, { valid: false }), {}, "POST");
  assert.equal(post.res.status, 405);
});
