import { Link } from "@tanstack/react-router";
import { ArrowRight, Quote } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { GOOGLE_PROFILE } from "@/lib/testimonials";

type Testimonial = {
  /** Stable key for the slot. */
  id: string;
  /** Fill only with an authentic, approved testimonial, quoted word for word. */
  quote?: string;
  name?: string;
  designation?: string;
  organisation?: string;
  /** Where the review was published, e.g. "Google review". */
  source?: string;
  sourceUrl?: string;
};

/**
 * Verified testimonials for /training. A slot is published only when it has
 * a real quote and name. Empty slots render as placeholders in development
 * only, so placeholder copy never reaches the live site; with no approved
 * testimonials the whole section stays hidden in production.
 */
export const TRAINING_TESTIMONIALS: Testimonial[] = [
  // Taken word for word from published reviews on the Wall of Love
  // (src/lib/testimonials.ts). Add designation/organisation once confirmed.
  {
    id: "google-vikas-setia",
    quote:
      "It was a very insightful session on chatGPT and AI tools. Truly recommended for anyone looking for insights on scope of AI and real time practical applications.",
    name: "Vikas Setia",
    source: "Google review",
    sourceUrl: GOOGLE_PROFILE.url,
  },
  {
    id: "google-jagrat-mehta",
    quote:
      "Thanks, You explained each and every feature of ChatGPT in a very practical manner, so that we can use it efficiently in our work.",
    name: "Jagrat Mehta",
    source: "Google review",
    sourceUrl: GOOGLE_PROFILE.url,
  },
  {
    id: "site-review-1840",
    quote:
      "The insights and practical examples provided during the training were invaluable.",
    name: "Srestha Nandy",
    source: "Review on ambesh.in",
    sourceUrl: "https://www.ambesh.in/reviews",
  },
];

const isApproved = (t: Testimonial) => Boolean(t.quote && t.name);

export function TrainingTestimonials() {
  const showPlaceholders = import.meta.env.DEV;
  const items = TRAINING_TESTIMONIALS.filter((t) => isApproved(t) || showPlaceholders);
  if (items.length === 0) return null;

  return (
    <section id="testimonials" className="relative bg-canvas pt-14 pb-14 md:pt-20 md:pb-24 lg:pt-24 lg:pb-32">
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
              <li key={t.id}>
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
                      {(role || !approved) && (
                        <p className="mt-1 text-sm text-ink-soft">
                          {approved ? role : "Designation · Organisation"}
                        </p>
                      )}
                      {approved && t.source && (
                        <p className="mt-2 font-mono text-[0.65rem] font-bold uppercase tracking-[0.18em] text-ink-muted">
                          {t.sourceUrl ? (
                            <a href={t.sourceUrl} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
                              {t.source}
                            </a>
                          ) : (
                            t.source
                          )}
                        </p>
                      )}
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
