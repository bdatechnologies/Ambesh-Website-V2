import { useState } from "react";
import { ArrowUpRight, Globe } from "lucide-react";
import { StarRow } from "@/components/StarIcon";
import { GoogleLogo } from "@/components/TestimonialCard";
import type { Testimonial } from "@/lib/testimonials";

const AVATAR_COLORS = ["#4338ca", "#0f766e", "#b45309", "#be185d", "#1d4ed8", "#7c3aed", "#047857", "#c2410c"];

function initials(name: string) {
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return (first + last).toUpperCase();
}

function avatarColor(name: string) {
  let h = 0;
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return AVATAR_COLORS[h % AVATAR_COLORS.length];
}

export function Stars({ rating, size = "h-3.5 w-3.5" }: { rating: number; size?: string }) {
  const heightClass = size.split(/\s+/).find((c) => c.startsWith("h-")) ?? "h-3.5";
  return (
    <StarRow
      filled={Math.round(rating)}
      heightClass={heightClass}
      filledClass="fill-[#FBBC05] text-[#FBBC05]"
      emptyClass="fill-gray-200 text-gray-200 dark:fill-white/15 dark:text-white/15"
      label={`${rating} out of 5 stars`}
    />
  );
}

function Header({ t }: { t: Testimonial }) {
  const isGoogle = t.source === "google";
  return (
    <>
      <div className="flex items-center gap-3">
        <span
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[13px] font-semibold text-white"
          style={{ background: avatarColor(t.name) }}
          aria-hidden
        >
          {initials(t.name)}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-ink">{t.name}</p>
          <p className="flex items-center gap-1 text-xs text-ink-muted">
            {isGoogle ? <GoogleLogo /> : <Globe className="h-3.5 w-3.5 text-accent" aria-hidden />}
            {isGoogle ? "Google review" : "Review on ambesh.in"}
          </p>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <Stars rating={t.rating ?? 5} />
        {t.service && (
          <span
            className="rounded-full px-2 py-0.5 text-[11px] font-medium text-accent dark:text-white"
            style={{ background: "var(--accent-soft)" }}
          >
            {t.service}
          </span>
        )}
      </div>
    </>
  );
}

const CARD =
  "rounded-2xl border border-rule bg-white p-5 text-left shadow-[0_1px_2px_rgba(15,23,42,0.04)] dark:bg-white/5";

/** Short card for the homepage rows: one sentence, the whole card links to the original. */
export function ReviewExcerptCard({ t }: { t: Testimonial }) {
  return (
    <a
      href={t.sourceUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`${CARD} flex h-full w-[290px] flex-col whitespace-normal transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift sm:w-[330px]`}
    >
      <Header t={t} />
      <p className="mt-3 text-[15px] leading-relaxed text-ink">{t.excerpt ?? t.quote}</p>
    </a>
  );
}

const CLAMP_AT = 220; // characters; longer reviews start collapsed

/** Full review for the Wall of Love. Long reviews start collapsed with a "Read more" toggle. */
export function ReviewFullCard({ t }: { t: Testimonial }) {
  const long = t.quote.length > CLAMP_AT;
  const [open, setOpen] = useState(false);
  return (
    <article className={CARD}>
      <Header t={t} />
      <p className={`mt-3 text-[15px] leading-relaxed text-ink ${long && !open ? "line-clamp-4" : ""}`}>
        {t.quote}
      </p>
      <div className="mt-3 flex items-center justify-between gap-3 text-xs">
        {long ? (
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="font-semibold text-accent hover:underline dark:text-white"
            aria-expanded={open}
          >
            {open ? "Show less" : "Read more"}
          </button>
        ) : (
          <span />
        )}
        {t.sourceUrl && (
          <a
            href={t.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 text-ink-muted hover:text-ink"
          >
            View original
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
          </a>
        )}
      </div>
    </article>
  );
}
