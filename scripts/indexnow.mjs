import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import {
  ORIGIN,
  submitUrls,
  readSitemapEntries,
  liveSitemapReader,
  takeSnapshot,
  planDeploySubmission,
} from "./indexnow-core.mjs";

const SNAPSHOT_FILE = ".indexnow/pre-deploy.json";

// Maps https://lisovault.com/<path> to the freshly built public/<path>.
export function builtSitemapReader(publicDir = "public") {
  return (url) => {
    const { origin, pathname } = new URL(url);
    if (origin !== ORIGIN) throw new Error(`Refusing external sitemap URL: ${url}`);
    return readFile(path.join(publicDir, pathname), "utf8");
  };
}

// Before deploy: save the live sitemap. Never fails the deploy; a failed fetch is recorded.
export async function snapshot({ file = SNAPSHOT_FILE, fetcher = fetch } = {}) {
  const result = await takeSnapshot(fetcher);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, JSON.stringify(result));
  if (!result.ok)
    console.warn(`IndexNow warning: ${result.error}. Nothing will be submitted after this deploy.`);
  else
    console.log(
      `IndexNow: saved live sitemap (${Object.keys(result.sitemap).length} URLs)${result.keyLive ? "" : "; key not live yet, the full sitemap will be submitted"}`,
    );
  return result;
}

// After a successful deploy: submit new, changed (<lastmod>) and removed URLs.
export async function afterDeploy({
  file = SNAPSHOT_FILE,
  publicDir = "public",
  fetcher = fetch,
  dryRun = false,
} = {}) {
  let saved;
  try {
    saved = JSON.parse(await readFile(file, "utf8"));
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
  const built = await readSitemapEntries(builtSitemapReader(publicDir));
  const { urls, reason, warning } = planDeploySubmission(saved, built);
  await rm(file, { force: true });
  if (warning) {
    console.warn(`IndexNow warning: ${warning}`);
    return urls;
  }
  console.log(`IndexNow: ${urls.length} URLs to submit (${reason})${dryRun ? " (dry run)" : ""}`);
  for (const url of urls) console.log(`  ${url}`);
  if (!dryRun) await submitUrls(urls, fetcher);
  return urls;
}

const USAGE = "Usage: npm run indexnow -- --all | --snapshot | --deploy [--dry-run]";

async function main() {
  const args = process.argv.slice(2);
  const modes = args.filter((arg) => arg !== "--dry-run");
  if (
    modes.length !== 1 ||
    !["--all", "--snapshot", "--deploy"].includes(modes[0]) ||
    args.length - modes.length > 1
  )
    throw new Error(USAGE);
  const dryRun = args.includes("--dry-run");
  if (modes[0] === "--snapshot") return snapshot();
  if (modes[0] === "--deploy") return afterDeploy({ dryRun });
  const urls = Object.keys(await readSitemapEntries(liveSitemapReader()));
  if (!urls.length) throw new Error("Live sitemap has no URLs");
  if (dryRun) return console.log(`IndexNow: ${urls.length} sitemap URLs (dry run)`);
  await submitUrls(urls);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
