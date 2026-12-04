import Head from "next/head";
import { SITE } from "../lib/siteConfig";
import { DATE_PUBLISHED, LAST_UPDATED } from "../lib/seoData.mjs";
import { buildPageGraph, canonicalUrl } from "../lib/schema";
import { ogImagePath } from "../lib/ogImages.mjs";
import { FILM } from "../lib/film.mjs";
import filmManifest from "../lib/filmManifest.json";

export default function SeoHead({
  title = "Liso — Zero-Knowledge Password Manager & Encrypted Vault",
  description = "Open-source, zero-knowledge password manager and encrypted file vault with XChaCha20-Poly1305, no email sign-in, built-in CLI & MCP, and free self-hosting.",
  path = "/",
  markdownPath = null,
  breadcrumbLabel = null,
  parentBreadcrumb = null,
  schemaType = "WebPage",
  ogType = "website",
  datePublished = DATE_PUBLISHED,
  dateModified = LAST_UPDATED,
  includeSoftware = false,
  includeSchema = false,
  faqs = null,
  howTo = null,
  noindex = false,
  ogImageAlt = null,
  includeVideo = false,
  ogVideo = false,
}) {
  const canonical = canonicalUrl(path);
  const ogImage = `${SITE.url}${ogImagePath(path)}`;
  const imageAlt = ogImageAlt || title;

  const graph = noindex
    ? null
    : buildPageGraph({
        path,
        title,
        description,
        breadcrumbLabel,
        parentBreadcrumb,
        schemaType,
        datePublished,
        dateModified,
        includeSoftware: includeSoftware || includeSchema,
        faqs,
        howTo,
        includeVideo,
      });

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta
        name="robots"
        content={
          noindex
            ? "noindex, follow"
            : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        }
      />

      {!noindex && <link rel="canonical" href={canonical} />}
      {!noindex && markdownPath && (
        <link
          rel="alternate"
          type="text/markdown"
          title={`${title} (Markdown)`}
          href={`${SITE.url}${markdownPath}`}
        />
      )}

      <meta property="og:type" content={ogType} />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:locale" content="en_US" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      {!noindex && <meta property="og:url" content={canonical} />}
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:type" content="image/png" />
      <meta property="og:image:alt" content={imageAlt} />

      {ogVideo && (
        <>
          <meta property="og:video" content={filmManifest.landscape.mp4} />
          <meta property="og:video:secure_url" content={filmManifest.landscape.mp4} />
          <meta property="og:video:type" content="video/mp4" />
          <meta property="og:video:width" content={String(filmManifest.landscape.width)} />
          <meta property="og:video:height" content={String(filmManifest.landscape.height)} />
          <meta property="video:duration" content={String(FILM.durationS)} />
        </>
      )}

      {ogType === "article" && (
        <>
          <meta property="article:published_time" content={`${datePublished}T00:00:00Z`} />
          <meta property="article:modified_time" content={`${dateModified}T00:00:00Z`} />
          <meta property="article:author" content={SITE.organization} />
        </>
      )}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:image:alt" content={imageAlt} />

      {graph && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
        />
      )}
    </Head>
  );
}
