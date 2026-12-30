// Tracking for ambesh.com. Google Analytics and Microsoft Clarity are both
// configured inside Google Tag Manager; the site only loads the container and
// pushes named events to the dataLayer. Never put a name, email, phone number
// or typed text into an event.
//
// To reuse on another website, change WEBSITE_ID, GTM_ID and LIVE_HOST.

export const WEBSITE_ID = "ambesh_com";
export const GTM_ID = "GTM-5HMW8Q3H";
export const LIVE_HOST = /^(www\.)?ambesh\.com$/;
export const CONSENT_KEY = "ambesh_consent";

export type AnalyticsEvent =
  | "generate_lead"
  | "newsletter_subscribe"
  | "lead_magnet_download"
  | "cta_click"
  | "book_call_click"
  | "ai_audit_click"
  | "training_enquiry_click"
  | "speaking_enquiry_click"
  | "whatsapp_click"
  | "phone_click"
  | "email_click"
  | "social_click"
  | "book_click"
  | "form_view"
  | "form_start"
  | "form_error"
  | "form_submit_attempt"
  | "form_abandon"
  | "scroll_depth"
  | "engaged_visitor"
  | "section_view"
  | "testimonial_view"
  | "case_study_view"
  | "page_not_found";

/** Every parameter an event may carry. Each push clears the ones it does not set. */
export const PARAM_KEYS = [
  "cta_id",
  "cta_text",
  "cta_location",
  "destination_url",
  "page_type",
  "service_type",
  "lead_type",
  "form_id",
  "percent",
  "seconds",
  "section_name",
] as const;

export type Params = Partial<Record<(typeof PARAM_KEYS)[number], string>>;

// EEA, UK and Switzerland must opt in before any analytics cookie is set.
const OPT_IN_REGIONS = [
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE", "IT",
  "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE",
  "IS", "LI", "NO", "GB", "CH",
];

// The same places recognised in the browser, by timezone, to decide who sees the
// cookie banner. All of Europe/ is included, so it errs towards asking.
const OPT_IN_TIMEZONES =
  /^(Europe\/|Arctic\/|Atlantic\/(Reykjavik|Canary|Madeira|Azores|Faroe)$|Asia\/(Nicosia|Famagusta)$|Africa\/Ceuta$|America\/(Cayenne|Guadeloupe|Martinique|Marigot)$|Indian\/(Reunion|Mayotte)$)/;

/** Whether this visitor must agree before cookies are set. Unknown means yes. */
export function needsConsent(timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone): boolean {
  return !timeZone || OPT_IN_TIMEZONES.test(timeZone);
}

const consentState = (v: "granted" | "denied") =>
  `analytics_storage:'${v}',ad_storage:'${v}',ad_user_data:'${v}',ad_personalization:'${v}'`;

/**
 * Inline <head> script. Sets Google Consent Mode v2 defaults, applies a saved
 * choice, then loads the container on the live site only: not on localhost or
 * preview builds, and not in /admin.
 */
export const GTM_SCRIPT = `(function(w,d){
w.dataLayer=w.dataLayer||[];
function gtag(){w.dataLayer.push(arguments)}
gtag('consent','default',{${consentState("denied")},region:${JSON.stringify(OPT_IN_REGIONS)}});
var z='';try{z=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){}
if(!z||${OPT_IN_TIMEZONES}.test(z))gtag('consent','default',{${consentState("denied")}});
else gtag('consent','default',{${consentState("granted")}});
try{var c=JSON.parse(w.localStorage.getItem('${CONSENT_KEY}'));
if(c){var a=c.ads?'granted':'denied';gtag('consent','update',{analytics_storage:c.analytics?'granted':'denied',ad_storage:a,ad_user_data:a,ad_personalization:a})}}catch(e){}
if(!${LIVE_HOST}.test(w.location.hostname)||/^\\/admin(\\/|$)/.test(w.location.pathname))return;
w.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});
var s=d.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id=${GTM_ID}';
d.head.appendChild(s)})(window,document);`;

/** "/" -> "homepage", "/training/x" -> "training_detail". */
export function pageType(pathname: string): string {
  const [first, second] = pathname.split("/").filter(Boolean);
  if (!first) return "homepage";
  return second ? `${first}_detail` : first;
}

export function trackEvent(event: AnalyticsEvent, params: Params = {}): void {
  if (typeof window === "undefined") return;
  const w = window as Window & { dataLayer?: unknown[] };
  const cleared = Object.fromEntries(PARAM_KEYS.map((k) => [k, undefined]));
  (w.dataLayer ||= []).push({
    ...cleared,
    page_type: pageType(window.location.pathname),
    ...params,
    website_id: WEBSITE_ID,
    event,
  });
}

/** Which contact event a link stands for, if any. */
export function contactClickEvent(href: string): AnalyticsEvent | null {
  if (/^tel:/i.test(href)) return "phone_click";
  if (/^mailto:/i.test(href)) return "email_click";
  if (/^(whatsapp:|https?:\/\/(wa\.me|(api\.|chat\.|www\.)?whatsapp\.com)([/?#]|$))/i.test(href)) {
    return "whatsapp_click";
  }
  return null;
}

const SOCIAL = /^https?:\/\/([\w-]+\.)?(linkedin\.com|youtube\.com|youtu\.be|instagram\.com|x\.com|twitter\.com|facebook\.com)([/?#]|$)/i;
const BOOK = /^(\/book([?#]|$)|https?:\/\/([\w-]+\.)*(amazon\.[a-z.]+|amzn\.[a-z]+)\/)/i;

/** All the named events a click on this link stands for. */
export function linkEvents(href: string, text: string): AnalyticsEvent[] {
  const events: AnalyticsEvent[] = [];
  const contact = contactClickEvent(href);
  if (contact) events.push(contact);
  if (SOCIAL.test(href)) events.push("social_click");
  if (BOOK.test(href)) events.push("book_click");
  if (/^\/contact\b.*[?&]service=training\b/.test(href)) events.push("training_enquiry_click");
  if (/^\/contact\b.*[?&]service=strategy\b/.test(href)) events.push("book_call_click");
  if (/^\/contact\b.*[?&]service=diagnostic\b/.test(href)) events.push("ai_audit_click");
  if (/^\/contact\b/.test(href) && /speak|keynote/i.test(text)) events.push("speaking_enquiry_click");
  return events;
}

/** Link text or destination with any email address or phone number removed. */
export function redact(value: string): string {
  return value
    .replace(/\s+/g, " ")
    .trim()
    .replace(/[^\s@]+@[^\s@]+\.[^\s@]+/g, "[email]")
    .replace(/\+?\d[\d ()-]{7,}\d/g, "[phone]")
    .slice(0, 100);
}

/** Scheme only for email and phone links; no query or hash for the rest. */
export function safeDestination(href: string): string {
  const scheme = /^(mailto|tel|whatsapp):/i.exec(href);
  if (scheme) return scheme[0].toLowerCase();
  return redact(href.split(/[?#]/)[0]);
}

export const slug = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, 40);

function locationOf(el: Element): string {
  if (el.closest("header, nav")) return "navigation";
  if (el.closest("footer")) return "footer";
  if (el.closest("[role=dialog], .fixed")) return "popup";
  const section = el.closest("main section");
  if (!section) return "page";
  if (section === document.querySelector("main section")) return "hero";
  return slug(section.id || section.querySelector("h2")?.textContent || "") || "page";
}

/**
 * Reports link and button clicks anywhere on the site, including links that
 * come from the CMS. Outbound links and downloads are already measured by
 * Analytics, so they are not repeated here.
 */
export function installClickTracking(): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = (e: MouseEvent) => {
    // auxclick also fires for the right button, which only opens a menu.
    if (e.type === "auxclick" && e.button !== 1) return;
    const el = (e.target as Element | null)?.closest?.("a[href], button.btn-premium, [data-cta]");
    if (!el || (el as HTMLButtonElement).type === "submit" || el.closest("[data-no-track]")) return;
    const href = el.getAttribute("href") ?? "";
    const text = redact(el.getAttribute("aria-label") || el.textContent || "");
    const location = locationOf(el);
    const events = linkEvents(href, text);
    const isCta =
      el.matches(".btn-premium, [data-cta]") ||
      /^\/contact\b/.test(href) ||
      contactClickEvent(href) === "whatsapp_click";
    if (isCta) events.unshift("cta_click");
    if (events.length === 0) return;
    const params: Params = {
      cta_id: el.getAttribute("data-cta") || `${location}_${slug(text)}`,
      cta_text: text,
      cta_location: location,
      destination_url: safeDestination(href),
      service_type: /[?&]service=([a-z]+)/.exec(href)?.[1],
    };
    events.forEach((event) => trackEvent(event, params));
  };
  document.addEventListener("click", handler, true);
  document.addEventListener("auxclick", handler, true);
  return () => {
    document.removeEventListener("click", handler, true);
    document.removeEventListener("auxclick", handler, true);
  };
}
