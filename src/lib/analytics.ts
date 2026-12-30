// Analytics for ambesh.com. Google Analytics and Microsoft Clarity are both
// configured inside Google Tag Manager; the site only loads the container and
// pushes named events to the dataLayer. Never put a name, email, phone number
// or message into an event.

export const GTM_ID = "GTM-5HMW8Q3H";

export type AnalyticsEvent =
  | "generate_lead"
  | "newsletter_signup"
  | "whatsapp_click"
  | "phone_click"
  | "email_click";

// EEA, UK and Switzerland: no analytics cookies, because the site has no
// consent banner to ask these visitors first.
const NO_COOKIE_REGIONS = [
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE", "IT",
  "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE",
  "IS", "LI", "NO", "GB", "CH",
];

const AD_SIGNALS_OFF = "ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'";

/**
 * Inline <head> script. Sets consent defaults, then loads the container on the
 * live site only: not on localhost or preview builds, and not in /admin.
 */
export const GTM_SCRIPT = `(function(w,d){
w.dataLayer=w.dataLayer||[];
function gtag(){w.dataLayer.push(arguments)}
gtag('consent','default',{analytics_storage:'denied',${AD_SIGNALS_OFF},region:${JSON.stringify(NO_COOKIE_REGIONS)}});
gtag('consent','default',{analytics_storage:'granted',${AD_SIGNALS_OFF}});
if(!/^(www\\.)?ambesh\\.com$/.test(w.location.hostname)||/^\\/admin(\\/|$)/.test(w.location.pathname))return;
w.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});
var s=d.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id=${GTM_ID}';
d.head.appendChild(s)})(window,document);`;

export function trackEvent(event: AnalyticsEvent, params: Record<string, string> = {}): void {
  if (typeof window === "undefined") return;
  const w = window as Window & { dataLayer?: unknown[] };
  (w.dataLayer ||= []).push({ ...params, event });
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

/**
 * Reports WhatsApp, phone and email link clicks anywhere on the site, including
 * links that come from the CMS. Only the event name is sent, never the link.
 */
export function installContactClickTracking(): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = (e: MouseEvent) => {
    // auxclick also fires for the right button, which only opens a menu.
    if (e.type === "auxclick" && e.button !== 1) return;
    const a = (e.target as Element | null)?.closest?.("a[href]");
    const event = a && contactClickEvent(a.getAttribute("href") ?? "");
    if (event) trackEvent(event);
  };
  document.addEventListener("click", handler, true);
  document.addEventListener("auxclick", handler, true);
  return () => {
    document.removeEventListener("click", handler, true);
    document.removeEventListener("auxclick", handler, true);
  };
}
