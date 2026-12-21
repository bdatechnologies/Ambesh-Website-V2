import { Link } from "@tanstack/react-router";
import { ArrowRight, MapPin } from "lucide-react";
import { displayName, type Engagement } from "@/lib/engagements";

/** "Bank of Tanzania" -> "BoT", "IEEE, Visakhapatnam" -> "IEEE", "Growth School" -> "GS". */
export function initialsFor(name: string): string {
  const first = name.split(",")[0].trim();
  if (/^[A-Z]{2,6}$/.test(first)) return first;
  return first
    .split(/\s+/)
    .map((w) => (/^(of|and|the|for)$/i.test(w) ? w[0].toLowerCase() : w[0].toUpperCase()))
    .join("")
    .slice(0, 4);
}

/** The client's logo on a clean white tile, or a matching initials badge when no logo is available. */
function LogoTile({ e }: { e: Engagement }) {
  return (
    <div className="flex h-16 w-28 shrink-0 items-center justify-center rounded-2xl border border-rule bg-white p-2.5 shadow-soft transition-transform duration-300 group-hover:scale-[1.04]">
      {e.logo ? (
        <img
          src={e.logo.src}
          alt={`${e.organisation} logo`}
          width={e.logo.width}
          height={e.logo.height}
          loading="lazy"
          decoding="async"
          className="max-h-full max-w-full object-contain"
        />
      ) : (
        <span className="font-display text-lg font-extrabold tracking-tight text-accent" aria-hidden>
          {initialsFor(displayName(e))}
        </span>
      )}
    </div>
  );
}

/** Card for one documented engagement, used in the Training page grid. */
export function EngagementCard({ e }: { e: Engagement }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-rule bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-lift dark:bg-white/5 md:p-7">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#1b2470] via-[#2a3aa8] to-[#3b4fd8] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        aria-hidden
      />
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="font-display text-xl font-extrabold tracking-[-0.02em] text-ink md:text-2xl">
            {displayName(e)}
          </h3>
          <p className="mt-1 text-sm text-ink-muted">{e.period}</p>
        </div>
        <LogoTile e={e} />
      </div>

      <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-ink-soft">
        <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden />
        {e.location}
      </p>

      <p className="mt-4 text-[15px] leading-[1.6] text-ink-soft">{e.headline}</p>

      <Link
        to="/training/$slug"
        params={{ slug: e.slug }}
        className="group/cta mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-ink transition-colors hover:text-accent"
      >
        View Engagement
        <span className="sr-only">: {e.organisation}</span>
        <ArrowRight className="h-4 w-4 transition-transform group-hover/cta:translate-x-1" />
      </Link>
    </article>
  );
}
