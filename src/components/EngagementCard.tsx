import { Link } from "@tanstack/react-router";
import { ArrowRight, MapPin } from "lucide-react";
import { RELATIONSHIP_LABELS, displayName, type Engagement } from "@/lib/engagements";

/** Card for one documented engagement, used in the Training page grid. */
export function EngagementCard({ e }: { e: Engagement }) {
  const photo = e.photos[0];
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-rule bg-white shadow-soft transition-transform duration-300 hover:-translate-y-1 dark:bg-white/5">
      <div className="relative aspect-[16/10] overflow-hidden">
        {photo ? (
          <img
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#1b2470] via-[#2a3aa8] to-[#3b4fd8] px-6 text-center">
            <span className="font-display text-3xl font-extrabold tracking-tight text-white/90 md:text-4xl">
              {displayName(e)}
            </span>
          </div>
        )}
        <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink shadow-soft backdrop-blur">
          <MapPin className="h-3.5 w-3.5 text-accent" />
          {e.location}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="font-mono text-[0.65rem] font-bold uppercase tracking-[0.18em] text-accent">
          {RELATIONSHIP_LABELS[e.relationship]}
          {e.deliveryPartner ? ` · ${e.deliveryPartner}` : ""}
        </p>
        <h3 className="mt-3 font-display text-xl font-extrabold tracking-[-0.02em] text-ink md:text-2xl">
          {displayName(e)}
        </h3>
        <p className="mt-1 text-sm text-ink-muted">{e.period}</p>
        <p className="mt-3 text-[15px] leading-[1.6] text-ink-soft">{e.headline}</p>
        <Link
          to="/training/$slug"
          params={{ slug: e.slug }}
          className="group/cta mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-ink transition-colors hover:text-accent"
        >
          View Engagement
          <span className="sr-only">: {e.organisation}</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover/cta:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
