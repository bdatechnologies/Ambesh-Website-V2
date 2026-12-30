import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { Monogram } from "@/components/Monogram";
import { AboutLogo } from "@/components/AboutLogos";
import { GridPulse } from "@/components/GridPulse";
import { BeliefLogo } from "@/components/BeliefLogos";
import { buildMeta, jsonLd, breadcrumbSchema, SITE_URL, PERSON_ID, WEBSITE_ID } from "@/lib/seo";
import { GridVignetteBackground } from "@/components/ui/vignette-grid-background";
import { usePageContent } from "@/hooks/use-page-content";
import { getPageContent } from "@/lib/supabase";
import { EXACT_DEFAULT_ABOUT_CONTENT } from "@/lib/cms-defaults";
import { RichHeading } from "@/components/RichHeading";
import { StoryChapters } from "@/components/StoryChapters";
import { Roles } from "@/components/Roles";
import { Philosophy } from "@/components/Philosophy";

export const Route = createFileRoute("/about")({
  loader: async () => {
    return await getPageContent("about");
  },
  head: () => {
    const m = buildMeta({
      path: "/about",
      title: "About Ambesh Kumar Tiwari | Practical AI & Operations Adoption Partner",
      description:
        "Ambesh Kumar Tiwari works with founder-led companies to design operating systems, document SOPs, and install practical AI leverage across departments.",
      keywords:
        "Ambesh Kumar Tiwari, business operating systems, AI adoption partner, BDA Technologies founder, Automation School founder, Accelerate with AI author",

      ogType: "profile",
    });
    return {
      ...m,
      scripts: [
        jsonLd({
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          "@id": `${SITE_URL}/about#profile`,
          url: `${SITE_URL}/about`,
          isPartOf: { "@id": WEBSITE_ID },
          // The Person is described once, site-wide, in lib/seo.ts.
          mainEntity: { "@id": PERSON_ID },
        }),
        jsonLd(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
        ),
      ],
    };
  },
  component: AboutPage,
});

function AboutPage() {
  const loaderData = Route.useLoaderData();
  const cms = usePageContent("about", EXACT_DEFAULT_ABOUT_CONTENT, loaderData);

  return (
    <div className="min-h-screen w-full relative bg-canvas">
      {/* HERO */}
      <section className="hero-tint relative isolate overflow-hidden bg-premium-side-gradient">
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
        <div className="container-edit relative grid items-center gap-12 pt-10 pb-24 md:grid-cols-12 md:gap-16 md:pt-14 md:pb-32">
          <div className="md:col-span-7">
            <Reveal eager>
              <p className="eyebrow eyebrow-blue flex items-center gap-2">
                {cms.hero.eyebrow}
              </p>
            </Reveal>
            <Reveal delay={100} eager>
              <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.1] tracking-[-0.03em] text-ink sm:text-5xl md:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
                <RichHeading text={cms.hero.heading} />
              </h1>
            </Reveal>
            <Reveal delay={250} eager>
              <p className="mt-5 font-serif text-xl italic text-ink-soft md:text-2xl">
                {cms.hero.tagline}
              </p>
            </Reveal>
            <Reveal delay={320} eager>
              <div className="mt-8 max-w-xl space-y-4 text-lg text-ink-soft">
                <p>{cms.hero.subheading}</p>
                <p>{cms.hero.paragraph_2}</p>
                <p>{cms.hero.paragraph_3}</p>
              </div>
            </Reveal>
            <Reveal delay={420} eager className="mt-10">
              <a
                href="#story"
                className="btn-premium inline-flex h-14 items-center gap-2 rounded-full px-8 text-base font-semibold"
              >
                <span className="relative z-10 flex items-center gap-2">
                  {cms.hero.button_text} <ArrowDown className="h-4 w-4" />
                </span>
              </a>
              <Link
                to="/profile"
                className="ml-0 mt-4 block text-sm font-semibold text-ink underline decoration-accent/40 underline-offset-4 transition-colors hover:text-accent sm:ml-6 sm:mt-0 sm:inline"
              >
                Read the professional profile
              </Link>
            </Reveal>
          </div>
          <Reveal delay={200} eager className="md:col-span-5">
            <Monogram
              className="aspect-[4/5] w-full"
              since={cms.hero.since}
              photo={{
                src: "/ambesh-kumar-tiwari-author-ai-educator-delhi.webp",
                alt: "Ambesh Kumar Tiwari smiling, seated in front of a bookshelf with a globe and podcast microphone",
              }}
            />
          </Reveal>
        </div>
      </section>

      {/* THREE ROLES */}
      <Roles />

      {/* THE STORY - editorial narrative */}
      <section id="story" className="relative isolate overflow-hidden bg-premium-side-gradient py-14 md:py-16">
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
        <StoryChapters />
      </section>

      {/* MY PHILOSOPHY */}
      <Philosophy />

      {/* CLOSING CTA */}
      <section className="cta-dark relative overflow-hidden border-b border-white/10">
        <div className="dark pointer-events-none absolute inset-0" aria-hidden>
          <GridVignetteBackground
            className="opacity-50"
            x={50}
            y={50}
            intensity={100}
            size={48}
            horizontalVignetteSize={80}
            verticalVignetteSize={60}
          />
          <GridPulse />
        </div>
        <div
          className="pointer-events-none absolute -top-40 left-1/2 h-[40rem] w-[40rem] -translate-x-1/2 rounded-full opacity-30 blur-3xl"
          style={{ background: "var(--accent)" }}
          aria-hidden
        />
        <div className="pointer-events-none absolute inset-0 md:hidden" aria-hidden>
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(125% 70% at 50% -12%, color-mix(in oklch, var(--accent) 28%, transparent) 0%, transparent 62%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(75% 45% at 100% 105%, color-mix(in oklch, var(--accent) 18%, transparent) 0%, transparent 55%)",
            }}
          />
          <div
            className="absolute inset-x-0 top-0 h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent, color-mix(in oklch, var(--accent) 55%, transparent) 50%, transparent)",
            }}
            aria-hidden
          />
        </div>
        <div className="container-edit relative py-12 text-center md:py-24 lg:py-32">
          <Reveal>
            <p className="eyebrow eyebrow-indigo flex items-center justify-center gap-2">
              A belief I live by
            </p>
            <blockquote className="mx-auto mt-8 max-w-4xl font-serif text-3xl font-medium italic leading-[1.2] tracking-tight text-white md:text-5xl">
              &ldquo;You don&rsquo;t have to know everything.{" "}
              <span className="pr-2">
                You just have to be willing to learn from those who know what you don&rsquo;t.
              </span>
              &rdquo;
            </blockquote>
            <p className="mx-auto mt-8 max-w-2xl text-lg text-white/70">
              This belief has shaped my journey as an entrepreneur, educator and lifelong learner.
            </p>
          </Reveal>
          <Reveal delay={200} className="mt-10">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-white">
              Ambesh Kumar Tiwari
            </p>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
