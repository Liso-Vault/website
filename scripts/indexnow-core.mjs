// IndexNow for lisovault.com (marketing & docs site only; app.lisovault.com is not submitted).
export const ORIGIN = "https://lisovault.com";
const HOST = new URL(ORIGIN).host;
export const KEY = "b4ebbd96b104d3b898168d8307005596";
export const KEY_URL = `${ORIGIN}/${KEY}.txt`;

export async function get(url, fetcher) {
  return fetcher(url, {
    redirect: "manual",
    signal: AbortSignal.timeout(30000),
    headers: { "cache-control": "no-cache" },
  });
}

export async function submitUrls(
  urls,
  fetcher = fetch,
  pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms)),
) {
  if (!urls.length) return;
  for (const url of urls)
    if (new URL(url).origin !== ORIGIN) throw new Error(`Refusing external URL: ${url}`);
  const keyResponse = await get(KEY_URL, fetcher);
  if (!keyResponse.ok || (await keyResponse.text()).trim() !== KEY)
    throw new Error("Live IndexNow key is unavailable or does not match");
  for (let offset = 0; offset < urls.length; offset += 10000) {
    const urlList = urls.slice(offset, offset + 10000);
    for (let attempt = 0; ; attempt++) {
      const response = await fetcher("https://api.indexnow.org/indexnow", {
        method: "POST",
        redirect: "manual",
        signal: AbortSignal.timeout(30000),
        headers: { "content-type": "application/json; charset=utf-8" },
        body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_URL, urlList }),
      });
      await response.body?.cancel();
      if (response.status === 200 || response.status === 202) {
        console.log(
          `IndexNow: HTTP ${response.status} for ${urlList.length} URLs${response.status === 202 ? " (key validation pending)" : ""}`,
        );
        break;
      }
      if (attempt < 2 && (response.status === 429 || response.status >= 500)) {
        const delay = Math.min(
          30000,
          Math.max(1000, Number(response.headers.get("retry-after")) * 1000 || 2000 * 2 ** attempt),
        );
        await pause(delay);
        continue;
      }
      throw new Error(`IndexNow: HTTP ${response.status}; submission state was not advanced`);
    }
  }
}

// Deploy-time pings compare sitemap <lastmod> values; see scripts/indexnow.mjs.
const decode = (text) =>
  text
    .trim()
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, "&");

export function parseSitemap(xml) {
  const isIndex = /<sitemapindex\b/i.test(xml);
  if (!isIndex && !/<urlset\b/i.test(xml))
    throw new Error("Not a sitemap: expected <urlset> or <sitemapindex>");
  const entries = [
    ...xml.matchAll(
      isIndex ? /<sitemap\b[^>]*>([\s\S]*?)<\/sitemap>/gi : /<url\b[^>]*>([\s\S]*?)<\/url>/gi,
    ),
  ].map(([, body]) => {
    const loc = body.match(/<loc>([\s\S]*?)<\/loc>/i)?.[1];
    if (!loc) throw new Error("Sitemap entry without <loc>");
    return {
      loc: decode(loc),
      lastmod: body.match(/<lastmod>([\s\S]*?)<\/lastmod>/i)
        ? decode(body.match(/<lastmod>([\s\S]*?)<\/lastmod>/i)[1])
        : null,
    };
  });
  return { isIndex, entries };
}

// Reads a sitemap (following sitemap index files) into { url: lastmod | null }.
// `read(url)` returns the XML text or throws.
export async function readSitemapEntries(read, url = `${ORIGIN}/sitemap.xml`, depth = 0) {
  if (depth > 2) throw new Error(`Sitemap index nesting too deep at ${url}`);
  const { isIndex, entries } = parseSitemap(await read(url));
  const pages = {};
  for (const entry of entries) {
    if (new URL(entry.loc).origin !== ORIGIN)
      throw new Error(`Refusing external sitemap URL: ${entry.loc}`);
    if (isIndex) Object.assign(pages, await readSitemapEntries(read, entry.loc, depth + 1));
    else pages[entry.loc] = entry.lastmod;
  }
  return pages;
}

export function liveSitemapReader(fetcher = fetch) {
  return async (url) => {
    const response = await get(url, fetcher);
    if (!response.ok) {
      await response.body?.cancel();
      throw new Error(`${url}: HTTP ${response.status}`);
    }
    return response.text();
  };
}

// New URLs, URLs whose <lastmod> changed, and removed URLs. Unchanged URLs are skipped.
export function diffSitemaps(live, built) {
  return [...new Set([...Object.keys(built), ...Object.keys(live)])]
    .filter((url) => !(url in live) || !(url in built) || live[url] !== built[url])
    .sort();
}

// Runs before deploy: records the live sitemap and whether the key is already published.
export async function takeSnapshot(fetcher = fetch) {
  let sitemap;
  try {
    sitemap = await readSitemapEntries(liveSitemapReader(fetcher));
  } catch (error) {
    return { version: 1, ok: false, error: `Live sitemap fetch failed: ${error.message}` };
  }
  try {
    const response = await get(KEY_URL, fetcher);
    const body = response.ok ? (await response.text()).trim() : (await response.body?.cancel(), "");
    if (!response.ok && response.status !== 404) throw new Error(`HTTP ${response.status}`);
    return { version: 1, ok: true, keyLive: body === KEY, sitemap };
  } catch (error) {
    return { version: 1, ok: false, error: `Live key fetch failed: ${error.message}` };
  }
}

// Decides what to submit after a successful deploy.
export function planDeploySubmission(snapshot, built) {
  if (!snapshot || snapshot.version !== 1)
    return { urls: [], warning: "No pre-deploy snapshot; submitting nothing" };
  if (!snapshot.ok) return { urls: [], warning: `${snapshot.error}; submitting nothing` };
  if (!snapshot.keyLive)
    return { urls: Object.keys(built).sort(), reason: "new key: full sitemap" };
  return { urls: diffSitemaps(snapshot.sitemap, built), reason: "sitemap diff" };
}
