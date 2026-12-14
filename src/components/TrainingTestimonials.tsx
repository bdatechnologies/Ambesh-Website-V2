import { Link } from "@tanstack/react-router";
import { ArrowRight, Quote } from "lucide-react";
import { Reveal } from "@/components/Reveal";

type Testimonial = {
  /** Who this slot is meant for; shown under the attribution. */
  group: string;
  /** Fill all three only with an authentic, approved testimonial. */
  quote?: string;
  name?: string;
  designation?: string;
  organisation?: string;
};

/**
 * Verified testimonials for /training. A slot is published only when it has
 * a real quote and name. Empty slots render as placeholders in development
 * only, so placeholder copy never reaches the live site; with no approved
 * testimonials the whole section stays hidden in production.
 */
export const TRAINING_TESTIMONIALS: Testimonial[] = [
  { group: "Corporate leadership" },
  { group: "Institutional organisers" },
  { group: "Training participants" },
];

const isApproved = (t: Testimonial) => Boolean(t.quote && t.name);

export function TrainingTestimonials() {
  const showPlaceholders = import.meta.env.DEV;
  const items = TRAINING_TESTIMONIALS.filter((t) => isApproved(t) || showPlaceholders);
  if (items.length === 0) return null;

  return (
    <section id="testimonials" className="relative bg-canvas pb-14 md:pb-24 lg:pb-32">
      <div className="container-edit">
        <Reveal>
          <p className="eyebrow flex items-center gap-2">
            <Quote className="h-3.5 w-3.5" /> Voices from the Training Room
          </p>
          <h2 className="mt-4 font-display text-4xl font-extrabold tracking-[-0.03em] text-ink md:text-5xl">
            Their Words.
            <br />
            <span className="font-serif italic text-accent">The Reason I Keep Teaching.</span>
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-[1.6] text-ink-soft">
            Every training engagement is an opportunity to help someone discover what they are
            capable of achieving with AI.
          </p>
        </Reveal>

        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {items.map((t, i) => {
            const approved = isApproved(t);
            const role = [t.designation, t.organisation].filter(Boolean).join(" · ");
            return (
              <li key={t.group}>
                <Reveal delay={60 + i * 80} className="h-full">
                  <figure
                    className={`flex h-full flex-col rounded-[24px] p-7 ${
                      approved
                        ? "border border-rule bg-white shadow-soft dark:bg-white/5"
                        : "border-2 border-dashed border-rule"
                    }`}
                  >
                    <span aria-hidden className="font-serif text-5xl leading-none text-accent">
                      &ldquo;
                    </span>
                    <blockquote
                      className={`mt-2 flex-1 font-serif text-lg italic leading-[1.5] ${
                        approved ? "text-ink" : "text-ink-muted"
                      }`}
                    >
                      {approved ? t.quote : "Insert an authentic, approved testimonial here."}
                    </blockquote>
                    <figcaption className="mt-6 border-t border-rule pt-5">
                      <p className="font-display text-lg font-bold text-ink">
                        {approved ? t.name : "Participant name"}
                      </p>
                      <p className="mt-1 text-sm text-ink-soft">
                        {approved ? role : "Designation · Organisation"}
                      </p>
                      <p className="mt-2 font-mono text-[0.65rem] font-bold uppercase tracking-[0.18em] text-ink-muted">
                        {t.group}
                      </p>
                    </figcaption>
                  </figure>
                </Reveal>
              </li>
            );
          })}
        </ul>

        <div className="mt-10 text-center">
          <Link
            to="/wall-of-love"
            className="group inline-flex items-center gap-2 text-base font-semibold text-ink underline decoration-accent/40 underline-offset-4 transition-colors hover:text-accent"
          >
            Explore the Wall of Love
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
