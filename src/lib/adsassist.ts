// The AdsAssist pixel is loaded by Tag Manager, and only once a visitor allows
// advertising cookies: it sends what is typed into forms as they type it.

type Lead = { email?: string; name?: string; phone?: string };
type Pixel = { lead: (lead: Lead) => void; consent: (granted: boolean) => void };

const pixel = () => (window as Window & { adsassist?: Pixel }).adsassist;

/** Call when the server has accepted a form marked data-adsassist-manual. */
export function adsassistLead(lead: Lead): void {
  pixel()?.lead(lead);
}

/** Removes what the pixel stored. */
export function clearAdsassistStorage(): void {
  try {
    localStorage.removeItem("_aa_attr");
  } catch {
    // Storage blocked: nothing was stored.
  }
  for (const name of ["_aa_did", "_aa_attr", "_aa_consent"]) {
    document.cookie = `${name}=; max-age=0; path=/`;
  }
}

/** A running pixel has no off switch, so the page is reloaded without it. */
export function stopAdsassist(): void {
  const running = pixel();
  running?.consent(false);
  clearAdsassistStorage();
  if (running) window.location.reload();
}
