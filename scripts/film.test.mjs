// The film's generated files and the app contract (public/app/film.json). Run: npm test
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { FILM, TRANSCRIPT, buildVtt } from "../lib/film.mjs";
import { buildAppConfig } from "./film-publish.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => readFileSync(path.join(ROOT, p), "utf8");
const appConfig = JSON.parse(read("public/app/film.json"));
const manifest = JSON.parse(read("lib/filmManifest.json"));
const headers = read("public/_headers");

const KEY = (v) => new RegExp(`^https://media\\.lisovault\\.com/film/liso-film-${v}-[0-9a-f]{8}-\\d+x\\d+(-hevc)?\\.(mp4|webm)$`);
const POSTER = (v) => new RegExp(`^https://media\\.lisovault\\.com/film/liso-film-${v}-[0-9a-f]{8}-\\d+x\\d+-poster\\.jpg$`);

test("film.json keeps the app contract (schema 1)", () => {
  // Fields may be added, never renamed or removed.
  for (const k of ["schema", "enabled", "version", "duration_s", "updated", "landscape", "portrait", "youtube"]) {
    assert.ok(k in appConfig, `missing ${k}`);
  }
  assert.equal(appConfig.schema, 1);
  assert.equal(typeof appConfig.enabled, "boolean");
  assert.equal(appConfig.version, FILM.version);
  assert.equal(appConfig.duration_s, FILM.durationS);
  assert.match(appConfig.updated, /^\d{4}-\d{2}-\d{2}$/);
  assert.ok(appConfig.youtube === null || typeof appConfig.youtube === "string");
  for (const [cut, w, h] of [["landscape", 1920, 1080], ["portrait", 1080, 1920]]) {
    const c = appConfig[cut];
    assert.equal(c.width, w);
    assert.equal(c.height, h);
    assert.match(c.mp4, KEY(appConfig.version), `${cut}.mp4 is mandatory H.264`);
    assert.ok(!c.mp4.endsWith("-hevc.mp4"));
    assert.ok(c.mp4.includes(`-${w}x${h}.mp4`));
    for (const k of ["webm", "hevc"]) assert.ok(c[k] === null || KEY(appConfig.version).test(c[k]), `${cut}.${k}`);
    if (c.webm) assert.ok(c.webm.endsWith(".webm"));
    if (c.hevc) assert.ok(c.hevc.endsWith("-hevc.mp4"));
    assert.match(c.poster, POSTER(appConfig.version));
  }
});

test("film.json is exactly what the manifest says", () => {
  assert.deepEqual(appConfig, buildAppConfig(manifest));
});

test("every media URL is unique (content-hashed keys)", () => {
  const urls = ["landscape", "portrait"].flatMap((c) => [
    ...manifest[c].sources.map((s) => s.url),
    manifest[c].posterJpg,
    manifest[c].posterWebp,
    manifest[c].posterWebpSmall.url,
  ]);
  assert.equal(new Set(urls).size, urls.length);
  for (const u of urls) assert.match(u, /\/film\/liso-film-v\d+(\.\d+)?-[0-9a-f]{8}-/);
});

test("H.264 is the last <source> so every browser has a fallback", () => {
  for (const c of ["landscape", "portrait"]) {
    const s = manifest[c].sources;
    assert.equal(s[s.length - 1].url, manifest[c].mp4);
    assert.match(s[s.length - 1].codecs, /^avc1\.64/);
    for (const x of s) assert.ok(x.bytes > 1_000_000 && x.bytes < 60 * 1048576, `${x.url} size ${x.bytes}`);
  }
});

test("_headers serves film.json and the captions, and the CSP allows the media host", () => {
  const block = headers.split(/\n(?=\/)/).find((b) => b.startsWith("/app/film.json\n"));
  assert.ok(block, "no /app/film.json rule");
  assert.match(block, /Cache-Control: public, max-age=300/);
  assert.match(block, /Access-Control-Allow-Origin: \*/);
  assert.match(block, /Content-Type: application\/json/);
  assert.match(headers, /\n\/film\/\*\n {2}Content-Type: text\/vtt/);
  const csp = headers.match(/Content-Security-Policy: (.*)/)[1];
  assert.match(csp, /media-src 'self' https:\/\/media\.lisovault\.com/);
  assert.match(csp, /img-src [^;]*https:\/\/media\.lisovault\.com/);
});

test("captions match the transcript and are well-formed WebVTT", () => {
  const vtt = read(`public${manifest.vtt}`);
  assert.equal(vtt, buildVtt());
  assert.ok(vtt.startsWith("WEBVTT"));
  const times = [...vtt.matchAll(/(\d\d):(\d\d):(\d\d)\.(\d{3}) --> (\d\d):(\d\d):(\d\d)\.(\d{3})/g)].map((m) => [
    +m[1] * 3600 + +m[2] * 60 + +m[3] + +m[4] / 1000,
    +m[5] * 3600 + +m[6] * 60 + +m[7] + +m[8] / 1000,
  ]);
  assert.equal(times.length, TRANSCRIPT.length);
  times.forEach(([a, b], i) => {
    assert.ok(b > a, `cue ${i + 1} ends before it starts`);
    if (i) assert.ok(a >= times[i - 1][1], `cue ${i + 1} overlaps the previous one`);
    assert.ok(b <= FILM.durationS);
  });
});
