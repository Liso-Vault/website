#!/usr/bin/env node
/**
 * Encode, upload and verify the Liso film for lisovault.com and the Liso apps.
 *
 *   node scripts/film-publish.mjs --encode     # encode masters into .cache/film/<version>/ (gitignored)
 *   node scripts/film-publish.mjs --write      # write lib/filmManifest.json, public/app/film.json, the .vtt
 *   node scripts/film-publish.mjs --upload     # upload objects that are not live yet to R2 (liso-site-media)
 *   node scripts/film-publish.mjs --verify     # check every object on https://media.lisovault.com
 *   node scripts/film-publish.mjs --live       # check https://lisovault.com/app/film.json after a deploy
 *   node scripts/film-publish.mjs --all        # encode + write + upload + verify
 *   options: --src=<dir with masters> --force (re-encode even if cached)
 *
 * Formats (one set per cut, 16:9 1920x1080 and 9:16 1080x1920):
 *   <stem>.mp4        H.264 High 4.2, yuv420p, 60 fps, CRF 22, 2 s GOP, AAC-LC 160k, faststart.
 *                     The universal file: every browser, AVPlayer (iOS/macOS) and ExoPlayer plays it.
 *   <stem>.webm       AV1 (SVT-AV1, CRF 34) + Opus 128k, cues up front. ~half the bytes of the H.264
 *                     file at equal or better quality; Chrome, Edge, Firefox, Android and AV1-capable Safari.
 *   <stem>-hevc.mp4   HEVC Main (x265, CRF 23, hvc1 tag) + AAC 160k, faststart. ~40% smaller than H.264;
 *                     every Apple device since 2017 decodes it in hardware.
 *   posters           <stem>-poster.jpg (full size, JSON-LD thumbnail and app poster),
 *                     <stem>-poster.webp (full size) and <stem>-poster-<w>w.webp (half size) for the page.
 * 60 fps stays: at 30 fps the film's wipes and scrolls lost ~12 VMAF points (80 vs 92) in the bake-off.
 *
 * Every R2 key holds the version and a short hash of the file itself, so a changed encode gets a new
 * URL and nothing is ever stale: film/liso-film-v5-<sha8>-1920x1080.mp4. Objects are served with
 * Cache-Control: public, max-age=31536000, immutable. Video bytes never go into git.
 */
import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import { createReadStream, existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { FILM, buildVtt } from "../lib/film.mjs";

const run = promisify(execFile);
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const CACHE = join(ROOT, ".cache", "film", FILM.version);
const BUCKET = "liso-site-media";
const MEDIA = "https://media.lisovault.com";
const SITE = "https://lisovault.com";
const PREFIX = "film";
const IMMUTABLE = "public, max-age=31536000, immutable";

export const MANIFEST_PATH = join(ROOT, "lib", "filmManifest.json");
export const APP_CONFIG_PATH = join(ROOT, "public", "app", "film.json");
export const VTT_PUBLIC = `/film/liso-film-${FILM.version}.en.vtt`;
const VTT_PATH = join(ROOT, "public", VTT_PUBLIC);

const CUTS = [
  { name: "landscape", width: 1920, height: 1080, stem: FILM.masters.landscape, smallWebp: 960 },
  { name: "portrait", width: 1080, height: 1920, stem: FILM.masters.portrait, smallWebp: 540 },
];

const args = process.argv.slice(2);
const flag = (n) => args.includes(`--${n}`) || (args.includes("--all") && ["encode", "write", "upload", "verify"].includes(n));
const opt = (n, d) => args.find((a) => a.startsWith(`--${n}=`))?.slice(n.length + 3) ?? d;
const SRC = opt("src", FILM.masters.dir).replace(/^~/, homedir());
const FORCE = args.includes("--force");

const ff = (...a) => run("ffmpeg", ["-hide_banner", "-v", "error", "-y", ...a], { maxBuffer: 1 << 26 });

// ─── encode ───────────────────────────────────────────────────────────────────────────────────

const GOP = ["-g", "120", "-keyint_min", "120"]; // 2 s at 60 fps
const AAC = ["-c:a", "aac", "-b:a", "160k", "-ac", "2", "-ar", "48000"];

function variants(cut) {
  const src = join(SRC, `${cut.stem}.mp4`);
  const poster = join(SRC, `${cut.stem}-poster.jpg`);
  const out = (suffix) => join(CACHE, `${cut.stem}${suffix}`);
  return [
    {
      id: "mp4", file: out(".mp4"), type: "video/mp4",
      make: (f) => ff("-i", src, "-map", "0:v:0", "-map", "0:a:0",
        "-c:v", "libx264", "-preset", "slow", "-profile:v", "high", "-level", "4.2", "-pix_fmt", "yuv420p",
        "-crf", "22", "-maxrate", "8M", "-bufsize", "16M", "-x264-params", "aq-mode=3", ...GOP,
        ...AAC, "-movflags", "+faststart", f),
    },
    {
      id: "webm", file: out(".webm"), type: "video/webm",
      make: (f) => ff("-i", src, "-map", "0:v:0", "-map", "0:a:0",
        "-c:v", "libsvtav1", "-preset", "4", "-crf", "34", "-pix_fmt", "yuv420p", "-g", "120",
        "-svtav1-params", "tune=0",
        "-c:a", "libopus", "-b:a", "128k", "-ac", "2", "-ar", "48000",
        "-cues_to_front", "1", f),
    },
    {
      id: "hevc", file: out("-hevc.mp4"), type: "video/mp4",
      make: (f) => ff("-i", src, "-map", "0:v:0", "-map", "0:a:0",
        "-c:v", "libx265", "-preset", "medium", "-crf", "23", "-pix_fmt", "yuv420p", "-tag:v", "hvc1",
        "-x265-params", "log-level=error:keyint=120:min-keyint=120:aq-mode=3",
        ...AAC, "-movflags", "+faststart", f),
    },
    {
      id: "posterJpg", file: out("-poster.jpg"), type: "image/jpeg",
      make: (f) => ff("-i", poster, "-frames:v", "1", "-q:v", "3", f),
    },
    {
      id: "posterWebp", file: out("-poster.webp"), type: "image/webp",
      make: (f) => run("cwebp", ["-quiet", "-q", "80", "-m", "6", poster, "-o", f]),
    },
    {
      id: "posterWebpSmall", file: out(`-poster-${cut.smallWebp}w.webp`), type: "image/webp",
      make: (f) => run("cwebp", ["-quiet", "-q", "80", "-m", "6", "-resize", String(cut.smallWebp), "0", poster, "-o", f]),
    },
  ];
}

async function pool(items, n, fn) {
  const q = [...items];
  await Promise.all(Array.from({ length: Math.min(n, q.length) }, async () => {
    while (q.length) await fn(q.shift());
  }));
}

async function encode() {
  mkdirSync(CACHE, { recursive: true });
  for (const cut of CUTS) {
    for (const ext of [".mp4", "-poster.jpg"]) {
      const f = join(SRC, `${cut.stem}${ext}`);
      if (!existsSync(f)) throw new Error(`missing master: ${f}`);
    }
  }
  const jobs = CUTS.flatMap((cut) => variants(cut).map((v) => ({ cut, v })));
  // Video jobs are heavy; run three at a time (SVT-AV1 and x265 use several threads each).
  await pool(jobs, 3, async ({ cut, v }) => {
    if (!FORCE && existsSync(v.file)) return;
    const t = Date.now();
    await v.make(`${v.file}.tmp${v.file.slice(v.file.lastIndexOf("."))}`);
    await run("mv", [`${v.file}.tmp${v.file.slice(v.file.lastIndexOf("."))}`, v.file]);
    console.log(`  encoded ${cut.name} ${v.id}  ${mb(statSync(v.file).size)}  ${((Date.now() - t) / 1000).toFixed(0)} s`);
  });
}

// ─── probe ────────────────────────────────────────────────────────────────────────────────────

async function probe(file) {
  const { stdout } = await run("ffprobe", ["-v", "error", "-show_streams", "-show_format", "-of", "json", file]);
  return JSON.parse(stdout);
}

// The order of top-level MP4 boxes, to prove moov sits before mdat (faststart).
function mp4Boxes(file) {
  const buf = readFileSync(file);
  const boxes = [];
  let off = 0;
  while (off + 8 <= buf.length && boxes.length < 12) {
    let size = buf.readUInt32BE(off);
    const type = buf.toString("latin1", off + 4, off + 8);
    if (size === 1) size = Number(buf.readBigUInt64BE(off + 8));
    boxes.push(type);
    if (size < 8) break;
    off += size;
  }
  return boxes;
}

const hex2 = (n) => Number(n).toString(16).toUpperCase().padStart(2, "0");

// RFC 6381 codec strings for <source type="..."> from what ffprobe reports.
function codecsFor(v, info) {
  const vs = info.streams.find((s) => s.codec_type === "video");
  const as = info.streams.find((s) => s.codec_type === "audio");
  if (v.id === "mp4") {
    if (vs.codec_name !== "h264" || vs.profile !== "High") throw new Error(`mp4: expected H.264 High, got ${vs.codec_name} ${vs.profile}`);
    return `avc1.6400${hex2(vs.level)}, mp4a.40.2`;
  }
  if (v.id === "hevc") {
    if (vs.codec_name !== "hevc" || vs.codec_tag_string !== "hvc1") throw new Error(`hevc: expected hvc1, got ${vs.codec_name}/${vs.codec_tag_string}`);
    return `hvc1.1.6.L${vs.level}.B0, mp4a.40.2`;
  }
  if (v.id === "webm") {
    if (vs.codec_name !== "av1" || as.codec_name !== "opus") throw new Error(`webm: expected AV1 + Opus, got ${vs.codec_name} + ${as.codec_name}`);
    const lvl = String(vs.level >= 0 ? vs.level : 8).padStart(2, "0");
    return `av01.0.${lvl}M.08, opus`;
  }
  return null;
}

async function check(cut, v) {
  if (!existsSync(v.file)) throw new Error(`not encoded yet: ${v.file} (run --encode)`);
  if (!v.type.startsWith("video/")) return null;
  const info = await probe(v.file);
  const vs = info.streams.find((s) => s.codec_type === "video");
  const dur = Number(info.format.duration);
  const problems = [];
  if (vs.width !== cut.width || vs.height !== cut.height) problems.push(`size ${vs.width}x${vs.height}`);
  if (vs.pix_fmt !== "yuv420p") problems.push(`pix_fmt ${vs.pix_fmt}`);
  if (vs.r_frame_rate !== "60/1") problems.push(`fps ${vs.r_frame_rate}`);
  if (Math.abs(dur - FILM.durationS) > 0.25) problems.push(`duration ${dur}`);
  if (v.type === "video/mp4") {
    const boxes = mp4Boxes(v.file);
    if (boxes.indexOf("moov") < 0 || boxes.indexOf("moov") > boxes.indexOf("mdat")) problems.push(`not faststart (${boxes.join(",")})`);
  }
  if (statSync(v.file).size > 60 * 1048576) problems.push(`too big ${mb(statSync(v.file).size)}`);
  if (problems.length) throw new Error(`${v.file}: ${problems.join("; ")}`);
  return codecsFor(v, info);
}

// ─── keys + manifest ──────────────────────────────────────────────────────────────────────────

function sha8(file) {
  return new Promise((res, rej) => {
    const h = createHash("sha256");
    createReadStream(file).on("data", (d) => h.update(d)).on("end", () => res(h.digest("hex").slice(0, 8))).on("error", rej);
  });
}

// liso-film-v5-1920x1080-hevc.mp4 → film/liso-film-v5-<sha8>-1920x1080-hevc.mp4
function keyFor(cut, v, hash) {
  const base = v.file.slice(v.file.lastIndexOf("/") + 1);
  const dims = `${cut.width}x${cut.height}`;
  return `${PREFIX}/${base.replace(`-${dims}`, `-${hash}-${dims}`)}`;
}

async function objects() {
  const list = [];
  for (const cut of CUTS) {
    for (const v of variants(cut)) {
      const codecs = await check(cut, v);
      const hash = await sha8(v.file);
      const key = keyFor(cut, v, hash);
      list.push({ cut: cut.name, id: v.id, file: v.file, key, url: `${MEDIA}/${key}`, type: v.type, codecs, bytes: statSync(v.file).size });
    }
  }
  return list;
}

function buildManifest(objs) {
  const pick = (cut, id) => objs.find((o) => o.cut === cut && o.id === id);
  const src = (o) => ({ url: o.url, type: o.type, codecs: o.codecs, bytes: o.bytes });
  const cuts = {};
  for (const cut of CUTS) {
    const c = (id) => pick(cut.name, id);
    cuts[cut.name] = {
      width: cut.width,
      height: cut.height,
      // <source> order: the most efficient format the browser can play wins; H.264 is last and always works.
      sources: [src(c("webm")), src(c("hevc")), src(c("mp4"))],
      mp4: c("mp4").url,
      webm: c("webm").url,
      hevc: c("hevc").url,
      posterJpg: c("posterJpg").url,
      posterWebp: c("posterWebp").url,
      posterWebpSmall: { url: c("posterWebpSmall").url, width: cut.smallWebp },
    };
  }
  return {
    version: FILM.version,
    durationS: FILM.durationS,
    updated: FILM.updated,
    media: MEDIA,
    vtt: VTT_PUBLIC,
    ...cuts,
  };
}

// The apps' remote config. CONTRACT: fields may be added, never renamed or removed. mp4 (H.264) is
// mandatory in both cuts; webm/hevc may be null.
export function buildAppConfig(m) {
  const cut = (c) => ({ width: c.width, height: c.height, mp4: c.mp4, webm: c.webm ?? null, hevc: c.hevc ?? null, poster: c.posterJpg });
  return {
    schema: 1,
    enabled: true,
    version: m.version,
    duration_s: m.durationS,
    updated: m.updated,
    landscape: cut(m.landscape),
    portrait: cut(m.portrait),
    youtube: null,
  };
}

async function write() {
  const objs = await objects();
  const manifest = buildManifest(objs);
  writeFileSync(MANIFEST_PATH, `${JSON.stringify(manifest, null, 2)}\n`);
  mkdirSync(dirname(APP_CONFIG_PATH), { recursive: true });
  writeFileSync(APP_CONFIG_PATH, `${JSON.stringify(buildAppConfig(manifest), null, 2)}\n`);
  mkdirSync(dirname(VTT_PATH), { recursive: true });
  writeFileSync(VTT_PATH, buildVtt());
  console.log("  wrote lib/filmManifest.json, public/app/film.json, public" + VTT_PUBLIC);
  for (const o of objs) console.log(`  ${o.key.padEnd(58)} ${mb(o.bytes).padStart(9)}  ${o.codecs ?? o.type}`);
  return objs;
}

// ─── upload + verify ──────────────────────────────────────────────────────────────────────────

async function head(url) {
  return fetch(url, { method: "HEAD" });
}

// For the upload skip check only: a lookup or network error just means "upload it".
async function isLive(url, bytes) {
  try {
    const r = await head(url);
    return r.status === 200 && Number(r.headers.get("content-length")) === bytes;
  } catch {
    return false;
  }
}

async function upload() {
  const objs = await objects();
  for (const o of objs) {
    if (await isLive(o.url, o.bytes)) {
      console.log(`  live     ${o.key}`);
      continue;
    }
    await run("wrangler", ["r2", "object", "put", `${BUCKET}/${o.key}`, "--file", o.file,
      "--content-type", o.type, "--cache-control", IMMUTABLE, "--remote"], { maxBuffer: 1 << 24 });
    console.log(`  uploaded ${o.key}  ${mb(o.bytes)}`);
  }
}

async function verify() {
  const m = JSON.parse(readFileSync(MANIFEST_PATH, "utf8"));
  const failures = [];
  const expect = (ok, msg) => { if (!ok) failures.push(msg); };
  for (const cutName of ["landscape", "portrait"]) {
    const c = m[cutName];
    for (const s of c.sources) {
      const h = await head(s.url);
      expect(h.status === 200, `${s.url}: HEAD ${h.status}`);
      expect(h.headers.get("content-type") === s.type, `${s.url}: content-type ${h.headers.get("content-type")}`);
      expect(h.headers.get("cache-control") === IMMUTABLE, `${s.url}: cache-control ${h.headers.get("cache-control")}`);
      expect(Number(h.headers.get("content-length")) === s.bytes, `${s.url}: content-length ${h.headers.get("content-length")} != ${s.bytes}`);
      const r = await fetch(s.url, { headers: { Range: "bytes=0-1023", Origin: SITE } });
      const cr = r.headers.get("content-range") || "";
      const acao = r.headers.get("access-control-allow-origin") || "";
      await r.body?.cancel();
      expect(r.status === 206, `${s.url}: range status ${r.status}`);
      expect(cr === `bytes 0-1023/${s.bytes}`, `${s.url}: content-range "${cr}"`);
      expect(acao === SITE || acao === "*", `${s.url}: CORS "${acao}"`);
      console.log(`  ${r.status} ${cr.padEnd(24)} CORS=${acao}  ${s.url.slice(MEDIA.length + 1)}`);
    }
    for (const u of [c.posterJpg, c.posterWebp, c.posterWebpSmall.url]) {
      const h = await head(u);
      expect(h.status === 200 && /^image\//.test(h.headers.get("content-type") || ""), `${u}: ${h.status} ${h.headers.get("content-type")}`);
      expect(h.headers.get("cache-control") === IMMUTABLE, `${u}: cache-control ${h.headers.get("cache-control")}`);
      console.log(`  ${h.status} ${(h.headers.get("content-type") || "").padEnd(24)} ${u.slice(MEDIA.length + 1)}`);
    }
  }
  if (failures.length) throw new Error(`verify failed:\n  ${failures.join("\n  ")}`);
}

async function live() {
  const want = JSON.parse(readFileSync(APP_CONFIG_PATH, "utf8"));
  const r = await fetch(`${SITE}/app/film.json`, { headers: { Origin: "https://example.com" } });
  const got = await r.json();
  const problems = [];
  if (r.status !== 200) problems.push(`status ${r.status}`);
  if (r.headers.get("cache-control") !== "public, max-age=300") problems.push(`cache-control ${r.headers.get("cache-control")}`);
  if (r.headers.get("access-control-allow-origin") !== "*") problems.push(`ACAO ${r.headers.get("access-control-allow-origin")}`);
  if (!/application\/json/.test(r.headers.get("content-type") || "")) problems.push(`content-type ${r.headers.get("content-type")}`);
  if (JSON.stringify(got) !== JSON.stringify(want)) problems.push("body differs from public/app/film.json");
  const v = await fetch(`${SITE}${VTT_PUBLIC}`);
  if (v.status !== 200 || !/text\/vtt/.test(v.headers.get("content-type") || "")) problems.push(`vtt ${v.status} ${v.headers.get("content-type")}`);
  if (problems.length) throw new Error(`live check failed: ${problems.join("; ")}`);
  console.log(`  ${SITE}/app/film.json OK (${r.headers.get("cache-control")}, ACAO *), ${VTT_PUBLIC} OK`);
}

const mb = (b) => `${(b / 1048576).toFixed(2)} MB`;

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const steps = ["encode", "write", "upload", "verify", "live"].filter(flag);
  if (!steps.length) {
    console.error("usage: node scripts/film-publish.mjs [--encode] [--write] [--upload] [--verify] [--live] [--all] [--src=dir] [--force]");
    process.exit(2);
  }
  for (const s of steps) {
    console.log(`${s}…`);
    await { encode, write, upload, verify, live }[s]();
  }
  console.log("done.");
}
