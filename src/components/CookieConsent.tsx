import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { OPEN_CONSENT_EVENT, readConsent, saveConsent, type Consent } from "@/lib/consent";
import { captureAttribution } from "@/lib/attribution";
import { clearAdsassistStorage } from "@/lib/adsassist";
import { needsConsent } from "@/lib/analytics";

const secondary =
  "inline-flex h-12 items-center justify-center rounded-full border border-rule px-6 text-sm font-semibold text-ink transition hover:bg-sand";

export function CookieConsent() {
  const [open, setOpen] = useState(false);
  const [choosing, setChoosing] = useState(false);
  const [draft, setDraft] = useState<Consent>({ analytics: false, ads: false });

  const dialog = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  // Reopened from the footer: move focus into the dialog.
  useEffect(() => {
    if (open && opener.current) dialog.current?.focus();
  }, [open]);

  const close = () => {
    setOpen(false);
    opener.current?.focus();
    opener.current = null;
  };

  useEffect(() => {
    // Elsewhere it opens only from "Cookie settings" in the footer.
    if (!readConsent() && needsConsent()) setOpen(true);
    // The pixel writes once more while a page is being left, so clear again.
    if (readConsent()?.ads === false) clearAdsassistStorage();
    const reopen = () => {
      opener.current = document.activeElement as HTMLElement | null;
      const on = !needsConsent();
      setDraft(readConsent() ?? { analytics: on, ads: on });
      setChoosing(true);
      setOpen(true);
    };
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
  }, []);

  if (!open) return null;

  const decide = (choice: Consent) => {
    saveConsent(choice);
    captureAttribution();
    close();
  };

  return (
    <div
      ref={dialog}
      tabIndex={-1}
      // Where consent comes first, Escape closes it only once a choice is made.
      onKeyDown={(e) => e.key === "Escape" && (readConsent() || !needsConsent()) && close()}
      data-no-track
      role="dialog"
      aria-labelledby="cookie-title"
      data-lenis-prevent
      // A bar along the bottom, above the voice assistant in the corner.
      className="fixed inset-x-0 bottom-0 z-[2147483647] max-h-[80vh] overflow-y-auto border-t border-rule bg-canvas shadow-lift"
    >
      <div className="container-edit py-4">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 id="cookie-title" className="font-display text-base font-bold tracking-tight text-ink">
              Your cookie choices
            </h2>
            <p className="mt-1 text-sm text-ink-muted">
              We use cookies to see how the site is used and, if you allow it, to measure our ads. See our{" "}
              <Link to="/privacy" className="underline">
                Privacy Policy
              </Link>
              .
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            {!choosing && (
              <button type="button" onClick={() => setChoosing(true)} className={secondary}>
                Manage preferences
              </button>
            )}
            <button
              type="button"
              onClick={() => decide({ analytics: true, ads: true })}
              className="btn-premium inline-flex h-12 items-center justify-center rounded-full px-8 text-sm font-semibold"
            >
              Accept all
            </button>
          </div>
        </div>

        {choosing && (
          <div className="mt-4 divide-y divide-rule border-t border-rule text-sm text-ink">
            <Category title="Strictly necessary" detail="Remembers your cookie choice and keeps the site working.">
              <span className="eyebrow eyebrow-blue">Always active</span>
            </Category>
            {(
              [
                ["analytics", "Performance", "Google Analytics and Microsoft Clarity: visits, clicks and session replays."],
                ["ads", "Targeting", "Meta Pixel and AdsAssist: ad measurement and follow-up, including details you type into our forms."],
              ] as const
            ).map(([key, title, detail]) => (
              <Category key={key} title={`${title} cookies`} detail={detail}>
                <input
                  type="checkbox"
                  role="switch"
                  aria-label={`${title} cookies`}
                  className="h-5 w-5"
                  checked={draft[key]}
                  onChange={(e) => setDraft({ ...draft, [key]: e.target.checked })}
                />
              </Category>
            ))}
            <div className="flex flex-wrap justify-end gap-3 pt-3">
              <button type="button" onClick={() => decide({ analytics: false, ads: false })} className={secondary}>
                Reject all
              </button>
              <button type="button" onClick={() => decide(draft)} className={secondary}>
                Save my preferences
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/** One row of the preferences list: a title that opens its description, and its control. */
function Category({ title, detail, children }: { title: string; detail: string; children: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 py-3">
      <details className="flex-1">
        <summary className="cursor-pointer font-semibold">{title}</summary>
        <p className="mt-1 text-ink-muted">{detail}</p>
      </details>
      {children}
    </div>
  );
}
