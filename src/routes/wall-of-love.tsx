import { createFileRoute } from "@tanstack/react-router";
import { Star } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { RichHeading } from "@/components/RichHeading";
import { StrategyCallButton } from "@/components/StrategyCallButton";
import { TestimonialCard } from "@/components/TestimonialCard";
import { GridVignetteBackground } from "@/components/ui/vignette-grid-background";
import { buildMeta, jsonLd, breadcrumbSchema } from "@/lib/seo";
import { TESTIMONIALS } from "@/lib/testimonials";

export const Route = createFileRoute("/wall-of-love")({
  head: () => {
    const m = buildMeta({
      path: "/wall-of-love",
      title: "Wall of Love | What Clients Say About Working With Ambesh",
      description:
        "Kind words from founders, leaders and teams who have worked with Ambesh Kumar Tiwari on AI adoption, business systems and training.",
      keywords:
        "Ambesh Kumar Tiwari testimonials, AI consultant reviews, AI training reviews, client testimonials",
    });
    return {
      ...m,
      scripts: [
        jsonLd(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Wall of Love", path: "/wall-of-love" },
          ]),
        ),
      ],
    };
  },
  component: WallOfLovePage,
});

function WallOfLovePage() {
  const total = TESTIMONIALS.length;
  const average = (
    TESTIMONIALS.reduce((sum, t) => sum + (t.rating ?? 5), 0) / Math.max(total, 1)
  ).toFixed(1);

  return (
    <>
      <section className="premium-canvas bg-premium-side-gradient relative isolate overflow-hidden">
        <GridVignetteBackground
          className="hidden dark:block opacity-40"
          x={50}
          y={50}
          intensity={100}
          size={48}
          horizontalVignetteSize={80}
          verticalVignetteSize={60}
        />
        <div className="home-grid-light pointer-events-none absolute inset-0" aria-hidden />
        <div className="container-edit relative pt-14 pb-10 md:pt-20 md:pb-14">
          <Reveal>
            <p className="eyebrow eyebrow-indigo">Wall of love</p>
            <h1 className="mt-4 max-w-3xl text-balance font-display text-[2.2rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-ink sm:text-5xl md:text-6xl">
              <RichHeading text={"Kind words from the people\n*I've worked with.*"} />
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-[1.6] text-ink-soft md:text-lg">
              Founders, leaders and teams share what changed after working together on AI adoption,
              business systems and training.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-ink-soft">
              <span className="flex items-center gap-2">
                <Star className="h-4 w-4 fill-current text-accent dark:text-white" aria-hidden />
                <strong className="font-display text-lg text-ink">{average}</strong> average rating
              </span>
              <span>
                <strong className="font-display text-lg text-ink">{total}</strong>{" "}
                {total === 1 ? "testimonial" : "testimonials"}
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-canvas pb-16 md:pb-24">
        <div className="container-edit">
          <div className="columns-1 gap-6 md:columns-2 lg:columns-3">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.id} delay={(i % 3) * 80} className="mb-6 break-inside-avoid">
                <TestimonialCard t={t} />
              </Reveal>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-center gap-4 text-center">
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-ink md:text-3xl">
              Ready to see what AI can do for your business?
            </h2>
            <StrategyCallButton size="lg" label="Work With Me" />
          </div>
        </div>
      </section>
    </>
  );
}
