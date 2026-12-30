/**
 * SEO + AEO helpers.
 * Centralised so every route stays consistent and JSON-LD stays valid.
 */

export const SITE_URL = "https://ambesh.com";
export const SITE_NAME = "Ambesh Kumar Tiwari";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;

export type RouteMeta = {
  path: string;
  title: string;
  description: string;
  /** Social share title (OpenGraph + Twitter). Defaults to `title`. */
  ogTitle?: string;
  /** Social share description (OpenGraph + Twitter). Defaults to `description`. */
  ogDescription?: string;
  keywords?: string;
  ogImage?: string;
  ogType?: "website" | "article" | "book" | "profile";
  /** Keep the page out of search indexes (e.g. unapproved drafts). */
  noindex?: boolean;
};

/**
 * Build a canonical, OpenGraph, Twitter, robots and keywords meta block
 * for any route. Title/description deduplicate against root by name/property.
 */
export function buildMeta(m: RouteMeta) {
  const url = `${SITE_URL}${m.path === "/" ? "" : m.path}`;
  const image = m.ogImage ?? DEFAULT_OG_IMAGE;
  const ogType = m.ogType ?? "website";
  const ogTitle = m.ogTitle ?? m.title;
  const ogDescription = m.ogDescription ?? m.description;
  return {
    meta: [
      { title: m.title },
      { name: "description", content: m.description },
      ...(m.keywords ? [{ name: "keywords", content: m.keywords }] : []),
      {
        name: "robots",
        content: m.noindex
          ? "noindex, follow"
          : "index, follow, max-image-preview:large, max-snippet:-1",
      },
      { name: "author", content: "Ambesh Kumar Tiwari" },

      // OpenGraph
      { property: "og:type", content: ogType },
      { property: "og:url", content: url },
      { property: "og:title", content: ogTitle },
      { property: "og:description", content: ogDescription },
      { property: "og:image", content: image },
      { property: "og:locale", content: "en_IN" },
      { property: "og:site_name", content: SITE_NAME },

      // Twitter
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: ogTitle },
      { name: "twitter:description", content: ogDescription },
      { name: "twitter:image", content: image },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

/**
 * JSON-LD script tag - inject via head().scripts.
 * AEO engines (ChatGPT, Perplexity, Google AI Overviews) prefer schema.org
 * structured data when deciding what to cite.
 */
export function jsonLd(data: Record<string, unknown> | Array<Record<string, unknown>>) {
  return {
    type: "application/ld+json",
    children: JSON.stringify(data),
  };
}

/* ============== Reusable schema fragments ============== */

/**
 * One stable identity graph for the whole site. Every page that mentions
 * Ambesh or BDA Technologies should reference these @ids instead of
 * re-describing them, so search engines and AI systems resolve one entity.
 *
 * Only facts that are visible on the site and confirmed belong here.
 * Unverified numbers, degrees and social profile URLs are deliberately left
 * out until the owner confirms them.
 */
export const PERSON_ID = `${SITE_URL}/#person`;

/** Official social profiles, confirmed by Ambesh. Used for the footer and sameAs. */
export const SOCIAL_PROFILES = [
  { label: "LinkedIn", url: "https://www.linkedin.com/in/ambeshtiwari" },
  { label: "YouTube", url: "https://www.youtube.com/@ambeshtiwari" },
  { label: "Instagram", url: "https://www.instagram.com/iambeshtiwari" },
  { label: "X", url: "https://x.com/iambeshtiwari" },
  { label: "Facebook", url: "https://www.facebook.com/ambeshtiwariofficial" },
] as const;
export const BDA_ID = "https://bdatechnologies.com/#organization";
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const personEntity = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Ambesh Kumar Tiwari",
  givenName: "Ambesh",
  additionalName: "Kumar",
  familyName: "Tiwari",
  alternateName: ["Ambesh Tiwari", "Ambesh"],
  url: `${SITE_URL}/`,
  jobTitle: "Founder and AI Educator",
  description:
    "Ambesh Kumar Tiwari is an entrepreneur, author of Accelerate with AI, AI educator and founder of BDA Technologies.",
  worksFor: { "@id": BDA_ID },
  nationality: { "@type": "Country", name: "India" },
  sameAs: [...SOCIAL_PROFILES.map((s) => s.url), "https://topmate.io/ambeshtiwari"],
  knowsAbout: [
    "Artificial Intelligence",
    "Generative AI",
    "AI Agents",
    "Business Automation",
    "Business Operating Systems",
    "Digital Transformation",
    "AI Training",
    "Business Process Automation",
    "Entrepreneurship",
  ],
};

// Contact details and city are the ones already published on the site
// (contact page, privacy policy and terms); no street address is published.
export const BDA_EMAIL = "hello@ambesh.com";
export const BDA_TELEPHONE = "+91-8929465115";

export const bdaEntity = {
  "@type": "Organization",
  "@id": BDA_ID,
  name: "BDA Technologies",
  legalName: "BDA Technologies Private Limited",
  url: "https://bdatechnologies.com/",
  founder: { "@id": PERSON_ID },
  foundingDate: "2017",
  email: BDA_EMAIL,
  telephone: BDA_TELEPHONE,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Delhi",
    addressRegion: "Delhi",
    addressCountry: "IN",
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    email: BDA_EMAIL,
    telephone: BDA_TELEPHONE,
    areaServed: ["IN", "AE", "TZ"],
    availableLanguage: ["English", "Hindi"],
  },
};

export const websiteEntity = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: `${SITE_URL}/`,
  // Google uses this as the site name shown above search results (instead of "ambesh.com").
  name: "Ambesh Kumar Tiwari",
  alternateName: ["Ambesh Tiwari"],
  inLanguage: "en-IN",
  publisher: { "@id": PERSON_ID },
};

/** Site-wide JSON-LD graph, emitted once from the root route. */
export const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [personEntity, bdaEntity, websiteEntity],
};

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((i, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: i.name,
      item: `${SITE_URL}${i.path === "/" ? "" : i.path}`,
    })),
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
