import { DATE_PUBLISHED, LAST_UPDATED, PLANS, SITE_META } from "./seoData.mjs";
import { ogImagePath } from "./ogImages.mjs";
import { FILM, transcriptText } from "./film.mjs";
import filmManifest from "./filmManifest.json";

export function canonicalUrl(path = "/") {
  if (!path || path === "/") return `${SITE_META.url}/`;
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_META.url}${clean.replace(/\/+$/, "")}`;
}

export function buildOrganizationNode() {
  return {
    "@type": "Organization",
    "@id": `${SITE_META.url}/#organization`,
    name: SITE_META.organization,
    url: `${SITE_META.url}/`,
    logo: {
      "@type": "ImageObject",
      "@id": `${SITE_META.url}/#logo`,
      url: `${SITE_META.url}/logo512.png`,
      width: 512,
      height: 512,
    },
    description:
      "Stackwares builds Liso, an open-source, zero-knowledge password manager and encrypted file vault with zero tracking and native AI agent MCP support.",
    email: SITE_META.emails.hello,
    sameAs: SITE_META.sameAs,
    knowsAbout: SITE_META.knowsAbout,
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: SITE_META.emails.hello,
        url: `${SITE_META.url}/support`,
        availableLanguage: ["en"],
      },
      {
        "@type": "ContactPoint",
        contactType: "security",
        email: SITE_META.emails.security,
        url: `${SITE_META.url}/security`,
        availableLanguage: ["en"],
      },
      {
        "@type": "ContactPoint",
        contactType: "privacy",
        email: SITE_META.emails.privacy,
        url: `${SITE_META.url}/privacy`,
        availableLanguage: ["en"],
      },
    ],
  };
}

export function buildWebSiteNode() {
  return {
    "@type": "WebSite",
    "@id": `${SITE_META.url}/#website`,
    name: SITE_META.name,
    alternateName: ["Liso Vault", "Liso 2", "Liso Password Manager"],
    url: `${SITE_META.url}/`,
    inLanguage: "en",
    publisher: { "@id": `${SITE_META.url}/#organization` },
  };
}

export function buildSoftwareOffers() {
  const pricingUrl = `${SITE_META.url}/pricing`;
  return [
    {
      "@type": "Offer",
      name: "Liso Cloud Free",
      price: "0",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: pricingUrl,
      description: "Unlimited passwords, items, and synced devices; 2 vaults (1 shared with 1 member); CLI & MCP included; 14-day Premium trial.",
    },
    {
      "@type": "Offer",
      name: "Liso Cloud Premium (Annual)",
      price: "19.99",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: pricingUrl,
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: "19.99",
        priceCurrency: "USD",
        billingDuration: "P1Y",
      },
      description: "Built-in 2FA codes, Password Health & breach alerts, Emergency Access (5 contacts), 10 GiB encrypted files, 100 vaults, unlimited sharing.",
    },
    {
      "@type": "Offer",
      name: "Liso Cloud Premium (Monthly)",
      price: "2.99",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: pricingUrl,
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: "2.99",
        priceCurrency: "USD",
        billingDuration: "P1M",
      },
      description: "Monthly individual Premium subscription with 10 GiB encrypted files, built-in 2FA, Password Health, and Emergency Access.",
    },
    {
      "@type": "Offer",
      name: "Liso Cloud Lifetime",
      price: "99.00",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: pricingUrl,
      description: "One-time payment for individual Premium features with 5 GiB encrypted file storage and up to 50 owned vaults.",
    },
    {
      "@type": "Offer",
      name: "Liso Families (Annual)",
      price: "39.99",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: pricingUrl,
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: "39.99",
        priceCurrency: "USD",
        billingDuration: "P1Y",
      },
      description: "Up to 6 private zero-knowledge accounts, each with full Premium limits (10 GiB encrypted files each, 100 vaults each, 2FA, Health, Emergency Access).",
    },
    {
      "@type": "Offer",
      name: "Liso Families (Monthly)",
      price: "3.99",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: pricingUrl,
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: "3.99",
        priceCurrency: "USD",
        billingDuration: "P1M",
      },
      description: "Monthly Liso Families plan for up to 6 private accounts.",
    },
    {
      "@type": "Offer",
      name: "Liso Self-Hosted & Device-Only",
      price: "0",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: `${SITE_META.url}/self-host`,
      description: "Open-source AGPL-3.0 Cloudflare Workers sync server or offline local-only mode with every feature unlocked free.",
    },
  ];
}

export function buildSoftwareApplicationNode() {
  return {
    "@type": "SoftwareApplication",
    "@id": `${SITE_META.url}/#software`,
    name: SITE_META.name,
    alternateName: "Liso 2",
    applicationCategory: "SecurityApplication",
    applicationSubCategory: "Password Manager & Encrypted File Vault",
    operatingSystem: "Web, iOS, iPadOS, Android, macOS, Windows, Linux, Chrome, Firefox",
    softwareVersion: "2.1.0",
    url: `${SITE_META.url}/`,
    downloadUrl: `${SITE_META.webAppUrl}/`,
    installUrl: `${SITE_META.webAppUrl}/`,
    screenshot: [
      {
        "@type": "ImageObject",
        url: `${SITE_META.url}/images/screenshots/desktop-vault.webp`,
        width: 1600,
        height: 1000,
        caption: "Liso 2 desktop vault interface with All Items, 2FA, Files, Password Health, folders, and end-to-end encrypted items",
      },
      {
        "@type": "ImageObject",
        url: `${SITE_META.url}/images/screenshots/mobile-vault.webp`,
        width: 720,
        height: 1564,
        caption: "Liso 2 mobile app showing dark encrypted vault items and floating Vault, 2FA, and Files navigation",
      },
      {
        "@type": "ImageObject",
        url: `${SITE_META.url}/images/screenshots/desktop-sharing.webp`,
        width: 1600,
        height: 1000,
        caption: "Liso 2 shared vault invitation with role assignment and out-of-band Safety Number verification",
      },
    ],
    license: SITE_META.licenseUrl,
    isAccessibleForFree: true,
    description:
      "Open-source, post-quantum zero-knowledge password manager and encrypted file vault built on XChaCha20-Poly1305, Argon2id, X-Wing (ML-KEM-768), and ML-DSA-65, with zero tracking, no email sign-in, built-in 2FA, Cloudflare self-hosting, and a 36-tool approval-gated MCP server for AI agents.",
    featureList: SITE_META.featureList,
    offers: buildSoftwareOffers(),
    softwareHelp: {
      "@type": "CreativeWork",
      url: `${SITE_META.url}/support`,
    },
    publisher: { "@id": `${SITE_META.url}/#organization` },
    sameAs: SITE_META.sameAs,
  };
}

// The Liso film as a schema.org VideoObject (home page and /film share one @id).
export function buildVideoNode() {
  const l = filmManifest.landscape;
  const p = filmManifest.portrait;
  return {
    "@type": "VideoObject",
    "@id": `${SITE_META.url}/film#video`,
    name: FILM.title,
    description: FILM.description,
    thumbnailUrl: [l.posterJpg, p.posterJpg],
    uploadDate: FILM.uploadDate,
    duration: FILM.durationIso,
    contentUrl: l.mp4,
    url: `${SITE_META.url}/film`,
    width: l.width,
    height: l.height,
    encodingFormat: "video/mp4",
    inLanguage: "en",
    isFamilyFriendly: true,
    transcript: transcriptText(),
    caption: {
      "@type": "MediaObject",
      contentUrl: `${SITE_META.url}${filmManifest.vtt}`,
      encodingFormat: "text/vtt",
      inLanguage: "en",
    },
    publisher: { "@id": `${SITE_META.url}/#organization` },
    about: { "@id": `${SITE_META.url}/#software` },
  };
}

export function buildBreadcrumbNode(path, pageLabel, parentBreadcrumb = null) {
  const url = canonicalUrl(path);
  const items = [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: `${SITE_META.url}/`,
    },
  ];
  if (parentBreadcrumb && parentBreadcrumb.name && parentBreadcrumb.path) {
    items.push({
      "@type": "ListItem",
      position: items.length + 1,
      name: parentBreadcrumb.name,
      item: canonicalUrl(parentBreadcrumb.path),
    });
  }
  if (path !== "/" && pageLabel) {
    items.push({
      "@type": "ListItem",
      position: items.length + 1,
      name: pageLabel,
      item: url,
    });
  }
  return {
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: items,
  };
}

export function buildFaqNode(path, faqs) {
  if (!faqs || faqs.length === 0) return null;
  const url = canonicalUrl(path);
  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

export function buildHowToNode(path, howTo) {
  if (!howTo) return null;
  const url = canonicalUrl(path);
  return {
    "@type": "HowTo",
    "@id": `${url}#howto`,
    name: howTo.name,
    description: howTo.description,
    totalTime: howTo.totalTime || undefined,
    step: howTo.steps.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: step.name,
      text: step.text,
      url: step.anchor ? `${url}#${step.anchor}` : url,
    })),
  };
}

export function buildPageGraph({
  path = "/",
  title,
  description,
  breadcrumbLabel,
  parentBreadcrumb = null,
  schemaType = "WebPage",
  datePublished = DATE_PUBLISHED,
  dateModified = LAST_UPDATED,
  includeSoftware = false,
  faqs = null,
  howTo = null,
  includeVideo = false,
  speakableSelectors = [".aeo-summary", ".aeo-answer"],
}) {
  const url = canonicalUrl(path);
  const graph = [buildOrganizationNode(), buildWebSiteNode()];

  if (includeSoftware) {
    graph.push(buildSoftwareApplicationNode());
  }

  const pageNode = {
    "@type": schemaType,
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: "en",
    isPartOf: { "@id": `${SITE_META.url}/#website` },
    datePublished,
    dateModified,
    publisher: { "@id": `${SITE_META.url}/#organization` },
  };

  if (
    schemaType === "TechArticle" ||
    schemaType === "Article" ||
    schemaType === "BlogPosting"
  ) {
    pageNode.headline = title;
    pageNode.mainEntityOfPage = url;
    pageNode.image = `${SITE_META.url}${ogImagePath(path)}`;
    pageNode.author = { "@id": `${SITE_META.url}/#organization` };
  }

  if (speakableSelectors && speakableSelectors.length > 0) {
    pageNode.speakable = {
      "@type": "SpeakableSpecification",
      cssSelector: speakableSelectors,
    };
  }

  if (path !== "/" && breadcrumbLabel) {
    const breadcrumb = buildBreadcrumbNode(path, breadcrumbLabel, parentBreadcrumb);
    pageNode.breadcrumb = { "@id": breadcrumb["@id"] };
    graph.push(breadcrumb);
  }

  if (includeVideo) {
    const video = buildVideoNode();
    pageNode.video = { "@id": video["@id"] };
    graph.push(video);
  }

  graph.push(pageNode);

  const faqNode = buildFaqNode(path, faqs);
  if (faqNode) graph.push(faqNode);

  const howToNode = buildHowToNode(path, howTo);
  if (howToNode) graph.push(howToNode);

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

export { PLANS };
