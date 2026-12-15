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
