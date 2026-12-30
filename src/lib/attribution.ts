// Visitor attribution for ambesh.com.
//
// 1. Incoming: when a visitor lands from a tagged link (utm_*), an ad click id
//    or another website, we remember where they came from. The first touch is
//    kept for good; the last touch is replaced on every new tagged or referred
//    visit. Both travel with any form the visitor submits, so each lead in
//    GoHighLevel shows its source, medium and campaign.
// 2. Outgoing: links to Ambesh's own ventures get utm_source=ambesh.com so
//    those sites' analytics credit traffic sent from here.

import { CONSENT_KEY } from "./analytics.ts";

export type Touch = {
  source: string;
  medium: string;
  campaign?: string;
  term?: string;
  content?: string;
  id?: string;
  gclid?: string;
  fbclid?: string;
  landingPage: string;
  referrer?: string;
  at: string;
};

export type Attribution = { first?: Touch; last?: Touch };

const UTM_KEYS = ["source", "medium", "campaign", "term", "content", "id"] as const;
const MAX_LEN = 150;

const clean = (v: string | null | undefined) => {
  const s = (v ?? "").trim().slice(0, MAX_LEN);
  return s || undefined;
};

const hostOf = (url: string) => {
  try {
    return new URL(url).hostname.toLowerCase().replace(/^www\./, "");
  } catch {
    return "";
  }
};

const matches = (host: string, domains: string[]) =>
  domains.some((d) => host === d || host.endsWith(`.${d}`));

const SEARCH = ["google.com", "google.co.in", "bing.com", "duckduckgo.com", "yahoo.com", "ecosia.org", "yandex.com", "baidu.com"];
const SOCIAL = ["linkedin.com", "lnkd.in", "t.co", "x.com", "twitter.com", "facebook.com", "fb.com", "instagram.com", "l.instagram.com", "youtube.com", "youtu.be", "whatsapp.com", "wa.me", "threads.net", "reddit.com", "quora.com", "medium.com"];
const AI = ["chatgpt.com", "chat.openai.com", "perplexity.ai", "claude.ai", "gemini.google.com", "copilot.microsoft.com", "you.com", "phind.com"];

/** Short, readable source name for a referring host, e.g. "lnkd.in" -> "linkedin". */
function sourceFromHost(host: string): string {
  if (matches(host, ["linkedin.com", "lnkd.in"])) return "linkedin";
  if (matches(host, ["t.co", "x.com", "twitter.com"])) return "x";
  if (matches(host, ["facebook.com", "fb.com"])) return "facebook";
  if (matches(host, ["youtube.com", "youtu.be"])) return "youtube";
  if (matches(host, ["whatsapp.com", "wa.me"])) return "whatsapp";
  if (matches(host, ["chatgpt.com", "chat.openai.com"])) return "chatgpt";
  if (host === "gemini.google.com") return "gemini";
  if (/(^|\.)google\.[a-z.]+$/.test(host)) return "google";
  if (matches(host, ["instagram.com"])) return "instagram";
  if (matches(host, ["perplexity.ai"])) return "perplexity";
  if (matches(host, ["claude.ai"])) return "claude";
  if (matches(host, ["bing.com"])) return "bing";
  if (matches(host, ["duckduckgo.com"])) return "duckduckgo";
  return host;
}

function mediumFromHost(host: string): string {
  if (matches(host, AI)) return "ai";
  if (matches(host, SEARCH) || /(^|\.)google\.[a-z.]+$/.test(host)) return "organic";
  if (matches(host, SOCIAL)) return "social";
  return "referral";
}

/**
 * Works out where a page view came from. Returns null for a direct visit or a
 * click from another page of the same site, so those never overwrite a real
 * source.
 */
export function resolveTouch(href: string, referrer: string, ownHost: string, now = new Date()): Touch | null {
  let url: URL;
  try {
    url = new URL(href);
  } catch {
    return null;
  }
  const own = ownHost.toLowerCase().replace(/^www\./, "");
  const landingPage = url.pathname + url.search;
  const refHost = hostOf(referrer);
  const external = refHost && refHost !== own && !refHost.endsWith(`.${own}`) ? referrer.slice(0, MAX_LEN) : undefined;
  const at = now.toISOString();
  const p = url.searchParams;
  const clickIds: Pick<Touch, "gclid" | "fbclid"> = {};
  for (const k of ["gclid", "fbclid"] as const) {
    const v = clean(p.get(k));
    if (v) clickIds[k] = v;
  }

  const utm: Partial<Record<(typeof UTM_KEYS)[number], string>> = {};
  for (const k of UTM_KEYS) {
    const v = clean(p.get(`utm_${k}`));
    if (v) utm[k] = v.toLowerCase();
  }
  if (utm.source || utm.medium || utm.campaign) {
    return {
      source: utm.source ?? (external ? sourceFromHost(hostOf(external)) : "(not set)"),
      medium: utm.medium ?? "(not set)",
      campaign: utm.campaign,
      term: utm.term,
      content: utm.content,
      ...(utm.id ? { id: utm.id } : {}),
      ...clickIds,
      landingPage,
      referrer: external,
      at,
    };
  }

  if (p.get("gclid") || p.get("gbraid") || p.get("wbraid")) return { source: "google", medium: "cpc", ...clickIds, landingPage, referrer: external, at };
  if (p.get("msclkid")) return { source: "bing", medium: "cpc", landingPage, referrer: external, at };
  if (p.get("li_fat_id")) return { source: "linkedin", medium: "paid-social", landingPage, referrer: external, at };
  if (p.get("fbclid")) return { source: "facebook", medium: "social", ...clickIds, landingPage, referrer: external, at };

  if (external) {
    const host = hostOf(external);
    return { source: sourceFromHost(host), medium: mediumFromHost(host), landingPage, referrer: external, at };
  }
  return null;
}

/** Merges a new page view into what we already know about the visitor. */
export function mergeAttribution(prev: Attribution, touch: Touch | null, direct: Touch): Attribution {
  if (touch) return { first: prev.first ?? touch, last: touch };
  if (!prev.first) return { first: direct, last: direct };
  return prev;
}

/** Human-readable lines for the lead note in the CRM. */
export function describeAttribution(a: Attribution | undefined): string[] {
  if (!a?.first && !a?.last) return [];
  const line = (label: string, t?: Touch) => {
    if (!t) return [];
    const parts = [
      `${label}: ${t.source} / ${t.medium}`,
      t.campaign ? `  Campaign: ${t.campaign}` : "",
      t.content ? `  Content: ${t.content}` : "",
      t.term ? `  Term: ${t.term}` : "",
      t.id ? `  Campaign ID: ${t.id}` : "",
      t.gclid ? `  gclid: ${t.gclid}` : "",
      t.fbclid ? `  fbclid: ${t.fbclid}` : "",
      `  Landing page: ${t.landingPage}`,
      t.referrer ? `  Referrer: ${t.referrer}` : "",
      `  When: ${t.at}`,
    ];
    return parts.filter(Boolean);
  };
  const same = a.first && a.last && a.first.at === a.last.at;
  return ["\n=== Attribution ===", ...line("First touch", a.first), ...(same ? [] : line("Last touch", a.last))];
}

/** Server-side guard: keeps only known string fields, trimmed. */
export function sanitizeAttribution(input: unknown): Attribution | undefined {
  if (!input || typeof input !== "object") return undefined;
  const pick = (t: unknown): Touch | undefined => {
    if (!t || typeof t !== "object") return undefined;
    const o = t as Record<string, unknown>;
    const s = (k: string) => (typeof o[k] === "string" ? clean(o[k] as string) : undefined);
    const source = s("source");
    const medium = s("medium");
    if (!source || !medium) return undefined;
    return {
      source,
      medium,
      campaign: s("campaign"),
      term: s("term"),
      content: s("content"),
      id: s("id"),
      gclid: s("gclid"),
      fbclid: s("fbclid"),
      landingPage: s("landingPage") ?? "/",
      referrer: s("referrer"),
      at: s("at") ?? "",
    };
  };
  const o = input as Record<string, unknown>;
  const out: Attribution = { first: pick(o.first), last: pick(o.last) };
  return out.first || out.last ? out : undefined;
}

// ---- Outgoing links to Ambesh's ventures ----

export const VENTURE_DOMAINS = ["bdatechnologies.com", "linkassist.ai", "automationschool.in", "hireassist.org", "newsletter.ambesh.com"];

/** "/" -> "home", "/training/ai-training-in-x" -> "training-ai-training-in-x". */
export function pageSlug(pathname: string): string {
  const s = pathname.split("/").filter(Boolean).join("-").toLowerCase();
  return s || "home";
}

/** Adds ambesh.com UTMs to a venture link. Leaves other links, and links already tagged, alone. */
export function tagVentureLink(href: string, pathname: string): string {
  let url: URL;
  try {
    url = new URL(href);
  } catch {
    return href;
  }
  if (!/^https?:$/.test(url.protocol)) return href;
  if (!matches(url.hostname.toLowerCase().replace(/^www\./, ""), VENTURE_DOMAINS)) return href;
  if (url.searchParams.has("utm_source")) return href;
  url.searchParams.set("utm_source", "ambesh.com");
  url.searchParams.set("utm_medium", "referral");
  url.searchParams.set("utm_campaign", "ambesh-website");
  url.searchParams.set("utm_content", pageSlug(pathname));
  return url.toString();
}

// ---- Browser glue ----

const FIRST_KEY = "ambesh_attr_first";
const LAST_KEY = "ambesh_attr_last";

function read(key: string): Touch | undefined {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as Touch) : undefined;
  } catch {
    return undefined;
  }
}

/** Call once when the site loads in the browser. */
export function captureAttribution(): void {
  if (typeof window === "undefined") return;
  try {
    // A visitor who rejected analytics is not remembered. In Europe, where
    // consent comes first, nothing is stored until they have chosen.
    const choice = JSON.parse(localStorage.getItem(CONSENT_KEY) ?? "null");
    if (choice?.analytics === false) {
      localStorage.removeItem(FIRST_KEY);
      localStorage.removeItem(LAST_KEY);
      return;
    }
    if (!choice && Intl.DateTimeFormat().resolvedOptions().timeZone?.startsWith("Europe/")) return;
    const prev: Attribution = { first: read(FIRST_KEY), last: read(LAST_KEY) };
    const { href, hostname, pathname, search } = window.location;
    const touch = resolveTouch(href, document.referrer, hostname);
    const direct: Touch = { source: "(direct)", medium: "(none)", landingPage: pathname + search, at: new Date().toISOString() };
    const next = mergeAttribution(prev, touch, direct);
    // Ad click identifiers are dropped if advertising was rejected.
    const save = (key: string, t: Touch | undefined) => {
      if (!t) return;
      const kept = choice?.ads === false ? { ...t, gclid: undefined, fbclid: undefined } : t;
      localStorage.setItem(key, JSON.stringify(kept));
    };
    save(FIRST_KEY, next.first);
    save(LAST_KEY, next.last);
  } catch {
    // Storage blocked (private mode, strict settings): attribution is best effort.
  }
}

/** What to send with a form submission. */
export function getAttribution(): Attribution | undefined {
  if (typeof window === "undefined") return undefined;
  const a: Attribution = { first: read(FIRST_KEY), last: read(LAST_KEY) };
  return a.first || a.last ? a : undefined;
}

/**
 * Tags venture links just before they are followed (click, middle-click,
 * right-click "copy link", keyboard). Works for links that come from the CMS too.
 */
export function installVentureLinkTagging(): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = (e: Event) => {
    const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
    if (!a) return;
    const tagged = tagVentureLink(a.href, window.location.pathname);
    if (tagged !== a.href) a.href = tagged;
  };
  const events = ["pointerdown", "keydown", "contextmenu", "focusin"];
  events.forEach((ev) => document.addEventListener(ev, handler, true));
  return () => events.forEach((ev) => document.removeEventListener(ev, handler, true));
}
