/**
 * Permanent redirects for addresses from the previous WordPress site that
 * used to live on ambesh.com, so old links, bookmarks and search results land
 * on the closest page of this site instead of a 404.
 *
 * Keys are paths without a trailing slash, lower-case. Pure module (no
 * imports) so it can run in the server entry and in unit tests.
 */
const MAP: Record<string, string> = {
  // About
  "/about-ambesh-tiwari": "/about",
  "/the-story-of-ambesh-written-by-chatgpt": "/about",
  "/entrepreneur": "/about",

  // Blog, categories and articles -> Insights
  "/blog": "/insights",
  "/tips": "/insights",
  "/uncategorized": "/insights",
  "/personal-branding": "/insights",
  "/social-media": "/insights",
  "/freebies": "/insights",
  "/community": "/insights",
  "/5-entrepreneurship-basics-for-beginners": "/insights",
  "/5-ways-to-improve-online-visibility": "/insights",
  "/5-ways-to-improve-your-online-marketing-strategy": "/insights",
  "/7-proven-tips-to-improve-your-perosnal-branding-on-social-media-in-2021": "/insights",
  "/7-proven-tips-to-improve-your-personal-brand-on-social-media-in-2021": "/insights",
  "/freelancing-versus-consulting-whats-the-difference": "/insights",
  "/how-ai-is-revolutionizing-customer-experience": "/insights",
  "/how-chatgpt-training-is-revolutionizing-businesses": "/insights",
  "/how-to-create-an-online-portfolio-in-5-steps": "/insights",
  "/how-to-grow-your-business-7-things-you-need-to-do": "/insights",
  "/personal-branding-strategies-20-tips-from-experts": "/insights",
  "/the-beginners-guide-to-personal-branding": "/insights",
  "/the-difference-between-marketing-and-branding": "/insights",
  "/what-and-who-is-an-entrepreneurial-marketer": "/insights",
  "/why-personal-branding-is-important": "/insights",

  // Podcast and guests
  "/episode": "/podcast",
  "/be-my-podcast-guest": "/podcast",
  "/rishi-tanna": "/podcast",
  "/saji-mathews": "/podcast",
  "/political-baaba": "/podcast",

  // Calls and contact
  "/call": "/contact",
  "/book-call": "/contact",
  "/growth-call": "/contact",
  "/stay-connected": "/contact",
  "/dfy-growth": "/contact",

  // AI training offers
  "/chatgpt": "/training",
  "/automation-masterclass": "/training",
  "/thank-you-ai": "/training",
  "/thank-you-amw": "/training",

  // Policies and shop
  "/privacy-policy": "/privacy",
  "/cart": "/",
  "/checkout": "/",
};

/** Paginated archives, e.g. /blog/page/2 or /personal-branding/page/3. */
const PAGED = /^\/(blog|personal-branding|tips|social-media|uncategorized)\/page\/\d+$/;

/** Returns the new path for an old WordPress address, or null if none applies. */
export function legacyRedirect(pathname: string): string | null {
  const path = pathname.toLowerCase().replace(/\/+$/, "") || "/";
  if (path === "/") return null;
  if (MAP[path]) return MAP[path];
  if (PAGED.test(path)) return "/insights";
  return null;
}

/**
 * Images renamed to descriptive, search-friendly file names. The old URLs may
 * already be indexed by Google Images or embedded elsewhere, so they move
 * permanently to the new file.
 */
const IMAGES: Record<string, string> = {
  "/ambesh-hero-cutout-400.webp": "/ambesh-kumar-tiwari-ai-educator-400.webp",
  "/ambesh-hero-cutout-640.webp": "/ambesh-kumar-tiwari-ai-educator-640.webp",
  "/ambesh-hero-cutout-940.webp": "/ambesh-kumar-tiwari-ai-educator-940.webp",
  "/ambesh-image.png": "/ambesh-kumar-tiwari-monogram.png",
  "/ambesh-tiwari.jpg": "/ambesh-kumar-tiwari-portrait.jpg",
  "/atlogo-blue.webp": "/ambesh-kumar-tiwari-logo.webp",
  "/book-cover-1100.jpg": "/accelerate-with-ai-book-cover.jpg",
  "/kindle-cover.webp": "/accelerate-with-ai-kindle-cover.webp",
  "/book-pages/contents.webp": "/book-pages/accelerate-with-ai-table-of-contents.webp",
  "/book-pages/foreword.webp": "/book-pages/accelerate-with-ai-foreword.webp",
  "/endorsements/william-koehler.webp": "/endorsements/william-koehler-accelerate-with-ai-endorsement.webp",
  "/podcast/ambesh-podcast.jpg": "/podcast/ambesh-kumar-tiwari-inspire-podcast-host.jpg",
  "/podcast/inspire-cover.jpg": "/podcast/inspire-with-ambesh-tiwari-podcast-cover.jpg",
  "/podcast/episodes/money-mindset.jpg": "/podcast/episodes/inspire-podcast-money-mindset.jpg",
  "/podcast/episodes/dont-follow-passion.jpg": "/podcast/episodes/inspire-podcast-dont-follow-your-passion.jpg",
  "/podcast/episodes/lemons-lemonade.jpg": "/podcast/episodes/inspire-podcast-lemons-to-lemonade.jpg",
  "/service-os.webp": "/ai-business-operating-system-dashboards.webp",
  "/service-transformation.webp": "/ai-business-transformation-strategy.webp",
  "/service-ai-training.webp": "/corporate-ai-training-workshop.webp",
  "/ventures/hero.webp": "/ventures/ambesh-kumar-tiwari-ventures-ai-automation.webp",
  "/training/landmark-group-dubai.webp": "/training/ai-training-landmark-group-dubai.webp",
  "/training/icai-nirc-new-delhi.webp": "/training/ai-training-icai-nirc-new-delhi.webp",
  "/training/ministry-of-finance-tanzania.webp": "/training/ai-training-ministry-of-finance-tanzania.webp",
};

/** Returns the new URL for a renamed image, or null. */
export function legacyImageRedirect(pathname: string): string | null {
  return IMAGES[pathname] ?? null;
}
