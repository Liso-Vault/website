import Link from "next/link";
import Layout from "../components/Layout";
import SeoHead from "../components/SeoHead";
import PageBreadcrumb from "../components/PageBreadcrumb";
import { FilmFacade, FilmTimestamp, WatchFilmButton } from "../components/film/FilmPlayer";
import { FILM, TRANSCRIPT } from "../lib/film.mjs";
import filmManifest from "../lib/filmManifest.json";
import { SITE } from "../lib/siteConfig";
import { getGithubStats } from "../lib/githubStats";
import { trackOutboundConversion } from "../lib/analytics";

const mb = (bytes) => `${Math.round(bytes / 1048576)} MB`;
const h264 = (cut) => filmManifest[cut].sources.find((s) => s.url === filmManifest[cut].mp4);

const DOWNLOADS = [
  { cut: "landscape", label: "16:9 · 1920×1080", note: "For screens and presentations" },
  { cut: "portrait", label: "9:16 · 1080×1920", note: "For phones, Shorts, Reels and Stories" },
];

export default function FilmPage({ githubStats }) {
  return (
    <Layout githubStats={githubStats}>
      <SeoHead
        title="Liso: the film — a 102-second tour of the password manager"
        description="Watch Liso in 1:42: your vault encrypted on your device with post-quantum encryption, real-time sync, 2FA, encrypted files, sharing, and approvals for AI agents."
        path="/film"
        markdownPath="/film.md"
        breadcrumbLabel="The Film"
        ogType="video.other"
        ogVideo
        includeVideo
        dateModified={FILM.updated}
        ogImageAlt="Liso: the film. Only you hold the key."
      />

      <PageBreadcrumb label="The Film" markdownHref="/film.md" updated={FILM.updated} />

      <section className="mx-auto max-w-6xl px-5 sm:px-8 pt-10 pb-12 sm:pt-14">
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#00A465] dark:text-[#02F297]">
            The film · {FILM.durationLabel}
          </p>
          <h1 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[#141414] dark:text-white">
            Only you hold the key.
          </h1>
          <p className="aeo-summary mt-5 text-base sm:text-lg text-[#4B5751] dark:text-[#A5B1AA] leading-relaxed">
            {FILM.description}
          </p>
        </div>

        <div className="mt-10">
          <FilmFacade placement="film_page" />
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-[#6B7670] dark:text-[#8E9993]">
            English narration, captions in the picture. Phones held upright get the vertical cut.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={SITE.webAppUrl}
              onClick={() =>
                trackOutboundConversion({ store: "web_app", placement: "film_page", linkUrl: SITE.webAppUrl, cta: "open_web_app" })
              }
              className="liso-btn-primary !px-5 !py-2.5 !text-xs"
            >
              Open Web App
            </a>
            <Link href="/#downloads" className="liso-btn-secondary !px-5 !py-2.5 !text-xs">
              Get the apps
            </Link>
          </div>
        </div>
      </section>

      <section className="border-y border-black/[0.08] dark:border-white/[0.08] bg-white/70 dark:bg-[#181818]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div id="transcript" className="lg:col-span-7 scroll-mt-24">
            <h2 className="text-2xl font-semibold tracking-tight text-[#141414] dark:text-white">Transcript</h2>
            <p className="mt-2 text-sm text-[#4B5751] dark:text-[#A5B1AA]">
              Every line of narration. Tap a time to play from there.
            </p>
            <ol className="mt-6 divide-y divide-black/[0.06] dark:divide-white/[0.06]">
              {TRANSCRIPT.map((cue) => (
                <li key={cue.start} className="grid grid-cols-[3.25rem_1fr] gap-3 py-2.5">
                  <FilmTimestamp seconds={cue.start} />
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#3E4843] dark:text-[#C5D1CA]">{cue.text}</p>
                </li>
              ))}
            </ol>
          </div>

          <aside className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl p-6 bg-[#F7F8F7] dark:bg-[#141414] border border-black/10 dark:border-white/10">
              <h2 className="text-base font-semibold text-[#141414] dark:text-white">Download the film</h2>
              <p className="mt-1 text-xs text-[#6B7670] dark:text-[#8E9993]">
                H.264 MP4, 60 fps, stereo sound.
              </p>
              <ul className="mt-4 space-y-3">
                {DOWNLOADS.map((d) => (
                  <li key={d.cut}>
                    <a
                      href={filmManifest[d.cut].mp4}
                      download
                      className="flex items-center justify-between gap-4 rounded-xl px-4 py-3 border border-black/10 dark:border-white/10 bg-white dark:bg-[#1B1B1B] hover:border-[#00A465] dark:hover:border-[#02F297] transition-colors"
                    >
                      <span>
                        <span className="block text-sm font-medium text-[#141414] dark:text-white">{d.label}</span>
                        <span className="block text-xs text-[#6B7670] dark:text-[#8E9993]">{d.note}</span>
                      </span>
                      <span className="font-mono text-xs text-[#00A465] dark:text-[#02F297] shrink-0">
                        MP4 · {mb(h264(d.cut).bytes)}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-[#6B7670] dark:text-[#8E9993]">
                Captions file: <a href={filmManifest.vtt} className="font-mono text-[#00A465] dark:text-[#02F297] hover:underline underline-offset-4">WebVTT</a>
              </p>
            </div>

            <div className="rounded-2xl p-6 bg-[#F7F8F7] dark:bg-[#141414] border border-black/10 dark:border-white/10">
              <h2 className="text-base font-semibold text-[#141414] dark:text-white">Go deeper</h2>
              <ul className="mt-3 space-y-2.5 text-sm">
                <li><Link href="/cryptography" className="text-[#00A465] dark:text-[#02F297] hover:underline underline-offset-4">How the encryption works</Link></li>
                <li><Link href="/cli-mcp" className="text-[#00A465] dark:text-[#02F297] hover:underline underline-offset-4">CLI &amp; MCP approvals for AI agents</Link></li>
                <li><Link href="/self-host" className="text-[#00A465] dark:text-[#02F297] hover:underline underline-offset-4">Run your own sync server</Link></li>
                <li><Link href="/pricing" className="text-[#00A465] dark:text-[#02F297] hover:underline underline-offset-4">Plans &amp; pricing</Link></li>
              </ul>
            </div>

            <WatchFilmButton placement="film_aside" />
          </aside>
        </div>
      </section>
    </Layout>
  );
}

export async function getStaticProps() {
  const githubStats = await getGithubStats();
  return { props: { githubStats } };
}
