import { ArrowUpRight } from "lucide-react";
import { Marquee } from "@/components/Marquee";
import { GoogleLogo } from "@/components/TestimonialCard";
import { ReviewExcerptCard, Stars } from "@/components/ReviewCard";
import { GOOGLE_PROFILE, type Testimonial } from "@/lib/testimonials";

/** Google rating summary plus two rows of short reviews drifting in opposite directions. */
export function ReviewMarquee({ items }: { items: Testimonial[] }) {
  const rows = [items.filter((_, i) => i % 2 === 0), items.filter((_, i) => i % 2 === 1)];
  return (
    <div>
      <a
        href={GOOGLE_PROFILE.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-full border border-rule bg-white px-4 py-2 text-sm shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors hover:border-accent dark:bg-white/5"
      >
        <span className="scale-110">
          <GoogleLogo />
        </span>
        <span className="font-display text-base font-extrabold text-ink">{GOOGLE_PROFILE.rating}</span>
        <Stars rating={GOOGLE_PROFILE.rating} size="h-4 w-4" />
        <span className="text-ink-muted">
          from <span className="font-semibold text-ink">{GOOGLE_PROFILE.count} Google reviews</span>
        </span>
        <ArrowUpRight className="h-4 w-4 text-ink-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </a>

      <div className="mt-8 space-y-4">
        {rows.map((row, r) => (
          <Marquee
            key={r}
            items={row.map((t) => (
              <ReviewExcerptCard key={t.id} t={t} />
            ))}
            speed={r === 0 ? 80 : 90}
            reverse={r === 1}
            fade={64}
            fadeColor="var(--canvas)"
            gapClassName="gap-4"
            itemClassName="flex shrink-0 items-stretch"
            className="py-1"
          />
        ))}
      </div>
    </div>
  );
}
