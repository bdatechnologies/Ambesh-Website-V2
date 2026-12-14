import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Globe } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { RichHeading } from "@/components/RichHeading";
import { StrategyCallButton } from "@/components/StrategyCallButton";
import { GoogleLogo } from "@/components/TestimonialCard";
import { ReviewFullCard, Stars } from "@/components/ReviewCard";
import { GridVignetteBackground } from "@/components/ui/vignette-grid-background";
import { buildMeta, jsonLd, breadcrumbSchema } from "@/lib/seo";
import { GOOGLE_PROFILE, WALL_OF_LOVE, topicOf } from "@/lib/testimonials";

export const Route = createFileRoute("/wall-of-love")({
  head: () => {
    const m = buildMeta({
      path: "/wall-of-love",
      title: "Wall of Love | Reviews of Ambesh Kumar Tiwari's AI Training and Consulting",
      description:
        "Public reviews from Google and ambesh.in by people who joined Ambesh Kumar Tiwari's AI training, sessions, mentorship and consulting. Rated 4.9 on Google.",
      keywords:
        "Ambesh Kumar Tiwari reviews, AI trainer reviews, AI consultant reviews, ChatGPT training reviews, Google reviews",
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

type SourceFilter = "all" | "google" | "website";

function WallOfLovePage() {
  const [source, setSource] = useState<SourceFilter>("all");
  const [service, setService] = useState<string>("all");

  const counts = {
    all: WALL_OF_LOVE.length,
    google: WALL_OF_LOVE.filter((t) => t.source === "google").length,
    website: WALL_OF_LOVE.filter((t) => t.source !== "google").length,
  };

  // Topics for the filter, most common first.
  const services = useMemo(() => {
    const tally = new Map<string, number>();
    for (const t of WALL_OF_LOVE) {
      const topic = topicOf(t.service);
      if (topic) tally.set(topic, (tally.get(topic) ?? 0) + 1);
    }
    return [...tally.entries()].sort((a, b) => b[1] - a[1]).map(([name]) => name);
  }, []);

  const shown = WALL_OF_LOVE.filter(
    (t) =>
      (source === "all" || (source === "google" ? t.source === "google" : t.source !== "google")) &&
      (service === "all" || topicOf(t.service) === service),
  );

  const googleTotal = Object.values(GOOGLE_PROFILE.breakdown).reduce((a, b) => a + b, 0);

  return (
    <>
      <section className="hero-tint premium-canvas bg-premium-side-gradient relative isolate overflow-hidden">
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
          <div className="grid items-end gap-10 lg:grid-cols-[1fr_380px]">
            <Reveal>
              <p className="eyebrow eyebrow-indigo">Wall of love</p>
              <h1 className="mt-4 max-w-3xl text-balance font-display text-[2.2rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-ink sm:text-5xl md:text-6xl">
                <RichHeading text={"Kind words from the people\n*I've worked with.*"} />
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-[1.6] text-ink-soft md:text-lg">
                Every review here was posted publicly on Google or on my review page by people who
                joined my AI training, sessions, mentorship or consulting. Each one links back to
                where it was posted.
              </p>
            </Reveal>

            {/* Google rating panel */}
            <Reveal delay={100}>
              <a
                href={GOOGLE_PROFILE.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-2xl border border-rule bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors hover:border-accent dark:bg-white/5"
              >
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-sm font-semibold text-ink">
                    <span className="scale-125">
                      <GoogleLogo />
                    </span>
                    Google reviews
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-ink-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
                <div className="mt-4 flex items-center gap-5">
                  <div className="text-center">
                    <p className="font-display text-5xl font-extrabold leading-none text-ink">
                      {GOOGLE_PROFILE.rating}
                    </p>
                    <div className="mt-2">
                      <Stars rating={GOOGLE_PROFILE.rating} />
                    </div>
                    <p className="mt-1 text-xs text-ink-muted">{GOOGLE_PROFILE.count} reviews</p>
                  </div>
                  <div className="flex-1 space-y-1">
                    {([5, 4, 3, 2, 1] as const).map((n) => {
                      const c = GOOGLE_PROFILE.breakdown[n];
                      return (
                        <div key={n} className="flex items-center gap-2 text-xs text-ink-muted">
                          <span className="w-2 text-right">{n}</span>
                          <span className="h-2 flex-1 overflow-hidden rounded-full bg-gray-100 dark:bg-white/10">
                            <span
                              className="block h-full rounded-full bg-[#FBBC05]"
                              style={{ width: `${(c / Math.max(googleTotal, 1)) * 100}%` }}
                            />
                          </span>
                          <span className="w-5 text-right tabular-nums">{c}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-canvas pb-16 md:pb-24">
        <div className="container-edit">
          {/* Filters */}
          <div className="flex flex-col gap-3 border-b border-rule pb-6 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Where the review was posted">
              {(
                [
                  ["all", "All reviews"],
                  ["google", "Google"],
                  ["website", "ambesh.in"],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSource(key)}
                  aria-pressed={source === key}
                  className={`inline-flex h-9 items-center gap-1.5 rounded-full border px-4 text-sm font-medium transition-colors ${
                    source === key
                      ? "border-ink bg-ink text-white dark:border-white dark:bg-white dark:text-black"
                      : "border-rule bg-white text-ink hover:border-ink dark:bg-white/5"
                  }`}
                >
                  {key === "google" && <GoogleLogo />}
                  {key === "website" && <Globe className="h-3.5 w-3.5" aria-hidden />}
                  {label}
                  <span className="text-xs opacity-60">{counts[key]}</span>
                </button>
              ))}
            </div>
            <label className="flex items-center gap-2 text-sm text-ink-muted">
              Topic
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="h-9 rounded-full border border-rule bg-white px-3 text-sm text-ink dark:bg-white/5"
              >
                <option value="all">All topics</option>
                {services.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <p className="mt-6 text-sm text-ink-muted">
            Showing {shown.length} of {WALL_OF_LOVE.length} written reviews
          </p>

          <div className="mt-4 grid items-start gap-4 md:grid-cols-2 lg:grid-cols-3">
            {shown.map((t) => (
              <ReviewFullCard key={t.id} t={t} />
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
