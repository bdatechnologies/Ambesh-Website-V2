// The visitor's cookie choice. Applied through Google Consent Mode v2, which
// Google Analytics and Microsoft Clarity both read. The saved choice is also
// applied by the inline script in analytics.ts before the container loads.

import { CONSENT_KEY } from "./analytics";
import { stopAdsassist } from "./adsassist";

export type Consent = { analytics: boolean; ads: boolean };

export const OPEN_CONSENT_EVENT = "open-cookie-settings";

export function readConsent(): Consent | null {
  try {
    const c = JSON.parse(localStorage.getItem(CONSENT_KEY) ?? "null");
    return c && typeof c.analytics === "boolean" ? { analytics: c.analytics, ads: !!c.ads } : null;
  } catch {
    return null;
  }
}

export function saveConsent(choice: Consent): void {
  try {
    localStorage.setItem(CONSENT_KEY, JSON.stringify(choice));
  } catch {
    // Storage blocked: the choice still applies to this visit.
  }
  const w = window as Window & { dataLayer?: unknown[] };
  w.dataLayer ||= [];
  // Consent commands must be pushed as an arguments object, not an array.
  function gtag(..._args: unknown[]) {
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer!.push(arguments);
  }
  const ads = choice.ads ? "granted" : "denied";
  gtag("consent", "update", {
    analytics_storage: choice.analytics ? "granted" : "denied",
    ad_storage: ads,
    ad_user_data: ads,
    ad_personalization: ads,
  });
  w.dataLayer.push({ event: "consent_update" });
  if (!choice.analytics) withdrawAnalytics();
  if (!choice.ads) {
    stopMetaPixel();
    stopAdsassist();
  } else {
    (window as Window & { fbq?: (...args: unknown[]) => void }).fbq?.("consent", "grant");
  }
}

// Meta does not read Consent Mode, so it is told directly and its cookies removed.
function stopMetaPixel(): void {
  (window as Window & { fbq?: (...args: unknown[]) => void }).fbq?.("consent", "revoke");
  expireCookies(/^_fb[pc]$/);
}

function expireCookies(names: RegExp): void {
  const domain = window.location.hostname.replace(/^www\./, "");
  for (const pair of document.cookie.split(";")) {
    const name = pair.split("=")[0].trim();
    if (!names.test(name)) continue;
    for (const scope of ["", `; domain=.${domain}`]) {
      document.cookie = `${name}=; max-age=0; path=/${scope}`;
    }
  }
}

// Consent Mode stops new collection; this also ends a session replay that is
// already running and removes the cookies set earlier.
function withdrawAnalytics(): void {
  (window as Window & { clarity?: (...args: unknown[]) => void }).clarity?.("consent", false);
  expireCookies(/^(_ga|_gid|_clck|_clsk)/);
}

export const openCookieSettings = () => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT));
