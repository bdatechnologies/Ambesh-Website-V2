import { useEffect, useRef, useState } from "react";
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
      // Above the voice assistant, which sits in the bottom corner.
      className="fixed inset-x-4 bottom-4 z-[2147483647] max-h-[80vh] max-w-md overflow-y-auto rounded-3xl border border-rule bg-canvas p-6 shadow-lift md:left-6 md:right-auto md:bottom-6"
    >
      <h2 id="cookie-title" className="font-display text-lg font-bold tracking-tight text-ink">
        Your cookie choices
      </h2>
      <p className="mt-2 text-sm text-ink-muted">
        We use cookies to see how the site is used and, if you allow it, to measure our ads. See our{" "}
        <Link to="/privacy" className="underline">
          Privacy Policy
        </Link>
        .
      </p>

      {choosing && (
        <div className="mt-4 space-y-3 text-sm text-ink">
          {(
            [
              ["analytics", "Analytics", "Visits, clicks and session replays."],
              ["ads", "Advertising", "Ad measurement and follow-up, including details you type into our forms."],
            ] as const
          ).map(([key, label, note]) => (
            <label key={key} className="flex items-start gap-3">
              <input
                type="checkbox"
                className="mt-1 h-4 w-4"
                checked={draft[key]}
                onChange={(e) => setDraft({ ...draft, [key]: e.target.checked })}
              />
              <span>
                <span className="font-semibold">{label}</span>
                <span className="block text-ink-muted">{note}</span>
              </span>
            </label>
          ))}
        </div>
      )}

      <div className="mt-5 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => decide({ analytics: true, ads: true })}
          className="btn-premium inline-flex h-12 items-center justify-center rounded-full px-6 text-sm font-semibold"
        >
          Accept all
        </button>
        <button type="button" onClick={() => decide({ analytics: false, ads: false })} className={secondary}>
          Reject all
        </button>
        <button
          type="button"
          onClick={() => (choosing ? decide(draft) : setChoosing(true))}
          className={`${secondary} col-span-2`}
        >
          {choosing ? "Save my choices" : "Choose"}
        </button>
      </div>
    </div>
  );
}
