import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, writeFile, readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import {
  KEY as key,
  ORIGIN,
  diffSitemaps,
  parseSitemap,
  planDeploySubmission,
  readSitemapEntries,
  takeSnapshot,
} from "./indexnow-core.mjs";
import { afterDeploy, snapshot } from "./indexnow.mjs";

const urlset = (pages) =>
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${Object.entries(
    pages,
  )
    .map(
      ([loc, lastmod]) =>
        `<url><loc>${loc}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ""}</url>`,
    )
    .join("")}</urlset>`;
const u = (p) => ORIGIN + p;

function liveSite({ sitemap, keyStatus = 200, sitemapStatus = 200, submissions = [] }) {
  return async (url, init = {}) => {
    if (url === "https://api.indexnow.org/indexnow") {
      submissions.push(JSON.parse(init.body));
      return new Response(null, { status: 202 });
    }
    if (url.endsWith(`/${key}.txt`))
      return new Response(keyStatus === 200 ? key : "Not found", { status: keyStatus });
    if (url.endsWith("/sitemap.xml"))
      return sitemapStatus === "network"
        ? Promise.reject(new TypeError("fetch failed"))
        : new Response(urlset(sitemap), { status: sitemapStatus });
    return new Response("missing", { status: 404 });
  };
}

test("diff submits new, changed-lastmod and removed URLs, and skips unchanged ones", () => {
  const live = {
    [u("/")]: "2026-10-01",
    [u("/same")]: "2026-10-02",
    [u("/changed")]: "2026-10-03",
    [u("/removed")]: "2026-10-04",
    [u("/nodate")]: null,
  };
  const built = {
    [u("/")]: "2026-10-01",
    [u("/same")]: "2026-10-02",
    [u("/changed")]: "2026-12-03",
    [u("/new")]: "2026-12-03",
    [u("/nodate")]: null,
  };
  assert.deepEqual(diffSitemaps(live, built), [u("/changed"), u("/new"), u("/removed")]);
  assert.deepEqual(diffSitemaps(built, built), []);
});

test("sitemap parsing reads lastmod and follows sitemap index files", async () => {
  assert.deepEqual(parseSitemap(urlset({ [u("/a?x=1&amp;y=2")]: "2026-12-03" })).entries, [
    { loc: u("/a?x=1&y=2"), lastmod: "2026-12-03" },
  ]);
  const files = {
    [u("/sitemap.xml")]:
      `<sitemapindex><sitemap><loc>${u("/pages.xml")}</loc></sitemap><sitemap><loc>${u("/docs.xml")}</loc></sitemap></sitemapindex>`,
    [u("/pages.xml")]: urlset({ [u("/")]: "2026-12-03" }),
    [u("/docs.xml")]: urlset({ [u("/cli-mcp")]: "2026-12-03" }),
  };
  assert.deepEqual(await readSitemapEntries(async (url) => files[url]), {
    [u("/")]: "2026-12-03",
    [u("/cli-mcp")]: "2026-12-03",
  });
  await assert.rejects(readSitemapEntries(async () => urlset({ "https://example.com/": null })));
  assert.throws(() => parseSitemap("<html></html>"));
});

test("a failed live sitemap fetch submits nothing and warns", async () => {
  for (const sitemapStatus of [503, 404, "network"]) {
    const snap = await takeSnapshot(liveSite({ sitemap: {}, sitemapStatus }));
    assert.equal(snap.ok, false);
    const plan = planDeploySubmission(snap, { [u("/")]: "2026-12-03" });
    assert.deepEqual(plan.urls, []);
    assert.match(plan.warning, /submitting nothing/);
  }
  assert.deepEqual(planDeploySubmission(undefined, { [u("/")]: "2026-12-03" }).urls, []);
});

test("a key that is not live before the deploy submits the full built sitemap once", async () => {
  const snap = await takeSnapshot(
    liveSite({ sitemap: { [u("/")]: "2026-12-03" }, keyStatus: 404 }),
  );
  assert.equal(snap.keyLive, false);
  const built = { [u("/")]: "2026-12-03", [u("/pricing")]: "2026-12-03" };
  assert.deepEqual(planDeploySubmission(snap, built).urls, [u("/"), u("/pricing")]);
});

test("snapshot then deploy submits only the diff to IndexNow and consumes the snapshot", async () => {
  const dir = await mkdtemp(path.join(tmpdir(), "indexnow-"));
  const file = path.join(dir, "pre-deploy.json");
  const publicDir = path.join(dir, "public");
  await mkdir(publicDir);
  await writeFile(
    path.join(publicDir, "sitemap.xml"),
    urlset({ [u("/")]: "2026-12-03", [u("/new")]: "2026-12-03" }),
  );
  const submissions = [];
  const fetcher = liveSite({
    sitemap: { [u("/")]: "2026-12-03", [u("/gone")]: "2026-12-03" },
    submissions,
  });
  await snapshot({ file, fetcher });
  assert.deepEqual(await afterDeploy({ file, publicDir, fetcher }), [u("/gone"), u("/new")]);
  assert.equal(submissions.length, 1);
  assert.deepEqual(submissions[0].urlList, [u("/gone"), u("/new")]);
  assert.equal(submissions[0].key, key);
  assert.equal(submissions[0].keyLocation, `${ORIGIN}/${key}.txt`);
  await assert.rejects(readFile(file));
  // A second run without a fresh snapshot submits nothing.
  assert.deepEqual(await afterDeploy({ file, publicDir, fetcher }), []);
  assert.equal(submissions.length, 1);
});

test("the committed key file serves exactly the key", async () => {
  assert.equal(await readFile(new URL(`../public/${key}.txt`, import.meta.url), "utf8"), key);
});
