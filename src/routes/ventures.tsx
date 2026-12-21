import { createFileRoute, Link } from "@tanstack/react-router";
import { BusinessSystemDiagram } from "@/components/BusinessSystemDiagram";
import { ArrowDown, ArrowRight, ArrowUpRight, ImageIcon, Monitor } from "lucide-react";
import { GridPulse } from "@/components/GridPulse";
import { GridVignetteBackground } from "@/components/ui/vignette-grid-background";
import { Reveal } from "@/components/Reveal";
import { buildMeta, jsonLd, breadcrumbSchema } from "@/lib/seo";

export const Route = createFileRoute("/ventures")({
  head: () => {
    const m = buildMeta({
      path: "/ventures",
      title: "Ventures | Companies and Products Built by Ambesh Kumar Tiwari",
      description:
        "BDA Technologies, Automation School, LinkAssist, BrandingChef, HireAssist, TaskAssist, QA Assist, SalesAssist and AdsAssist: the companies and AI products built by Ambesh Kumar Tiwari.",
      keywords: "BDA Technologies, Automation School, LinkAssist, BrandingChef, HireAssist, TaskAssist, QA Assist, SalesAssist, AdsAssist, Ambesh Tiwari ventures",
    });
    return {
      ...m,
      scripts: [
        jsonLd(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Ventures", path: "/ventures" },
          ]),
        ),
      ],
    };
  },
  component: VenturesPage,
});

// Optional hero photo shown on the right of the page header. Leave undefined to show a placeholder.
const HERO_PHOTO: string | undefined = "/ventures/ambesh-kumar-tiwari-founder-bda-technologies.webp";

type Tone = "mint" | "blue" | "sand";

interface Venture {
  name: string;
  logo?: string;
  category: string;
  est: string;
  /** True for square icon logos (shown smaller and rounded). */
  square?: boolean;
  headline: string;
  body: string;
  cta: string;
  href: string;
  tone: Tone;
  /** Your role in this venture, shown at the top right of the card. */
  role?: string;
  /** Optional showcase image or screenshot (for example "/ventures/bda.jpg"). */
  image?: string;
  /** Placeholder text shown until an image is added. Set to enable the showcase slot. */
  showcase?: string;
  /** Show the connected-business diagram in the showcase slot. */
  system?: boolean;
}

// Ventures left out of the logo strip under the hero (their cards further down still show).
const HIDDEN_FROM_STRIP = new Set(["LinkAssist.ai", "Automation School", "SalesAssist"]);

const VENTURES: Venture[] = [
  {
    name: "BDA Technologies",
    logo: "/logos/bda-tight.png",
    category: "Business transformation & AI solutions",
    est: "2017",
    headline: "Reimagine your business. Redefine how it runs.",
    body: "Helping businesses transform the way they operate through connected systems, technology and AI.",
    cta: "Visit BDA Technologies",
    href: "https://bdatechnologies.com",
    tone: "mint",
    role: "Founder & CEO",
    system: true,
  },
  {
    name: "LinkAssist.ai",
    logo: "/logos/linkassist-tight.png",
    category: "AI product",
    est: "2025",
    headline: "Build a presence that brings business.",
    body: "Helping professionals turn their expertise into content, build authority and start more business conversations through LinkedIn.",
    cta: "Explore LinkAssist",
    href: "https://linkassist.ai",
    tone: "blue",
  },
  {
    name: "Automation School",
    logo: "/logos/automation-school-tight.png",
    category: "AI education",
    est: "2023",
    headline: "Learn today. Build tomorrow.",
    body: "Making AI and automation education accessible to professionals who want to develop practical skills and create new opportunities.",
    cta: "Explore Automation School",
    href: "https://automationschool.in",
    tone: "blue",
  },
  {
    name: "HireAssist",
    logo: "/logos/hireassist-tight.png",
    category: "AI product",
    est: "2024",
    headline: "Hiring, made simpler.",
    body: "An AI assistant for recruitment workflows.",
    cta: "Visit HireAssist",
    href: "https://hireassist.org",
    tone: "sand",
  },
  {
    name: "TaskAssist",
    logo: "/logos/taskassist-tight.png",
    category: "AI product",
    est: "2025",
    headline: "Productivity for the overwhelmed.",
    body: "An AI productivity tool for overwhelmed professionals.",
    cta: "Visit TaskAssist",
    href: "https://taskassist.in",
    tone: "sand",
  },
  {
    name: "SalesAssist",
    logo: "/logos/salesassist-tight.jpeg",
    category: "AI product",
    est: "2025",
    headline: "Sell with more confidence.",
    body: "An AI assistant for sales teams and workflows.",
    cta: "Visit SalesAssist",
    href: "https://salesassist.co.in",
    tone: "sand",
  },
  {
    name: "AdsAssist",
    logo: "/logos/adsassist.svg",
    category: "AI product",
    est: "2026",
    headline: "Smarter advertising.",
    body: "An AI assistant for planning and running ads.",
    cta: "Visit AdsAssist",
    href: "https://adsassist.in",
    tone: "sand",
  },
];

const TONES: Record<Tone, { card: string; label: string; headline: string; body: string; slot: string; link: string }> = {
  mint: {
    card: "bg-[#edf1ea]",
    label: "text-[#3d5446]",
    headline: "text-[#14241b]",
    body: "text-[#3a4a41]",
    slot: "bg-[#dde6dd] text-[#46604f]",
    link: "text-[#2f4a3a]",
  },
  blue: {
    card: "bg-[#ecf0fa]",
    label: "text-[#27358a]",
    headline: "text-[#27358a]",
    body: "text-[#3b4466]",
    slot: "bg-[#dde4f4] text-[#4a5a8c]",
    link: "text-[#27358a]",
  },
  sand: {
    card: "bg-[#f1eee8]",
    label: "text-[#6a5f4c]",
    headline: "text-[#241f16]",
    body: "text-[#4a4435]",
    slot: "bg-[#e6e1d6] text-[#6a5f4c]",
    link: "text-[#3b3426]",
  },
};

function VentureCard({ v, row = false }: { v: Venture; row?: boolean }) {
  const t = TONES[v.tone];
  const soon = v.href === "#";
  const logo = v.logo ? (
    <img
      src={v.logo}
      alt={v.name}
      loading="lazy"
      className="h-10 w-auto max-w-[8rem] object-contain object-left md:h-12"
    />
  ) : (
    <p
      className={`font-display text-2xl font-extrabold leading-tight tracking-tight ${t.headline}`}
    >
      {v.name}
    </p>
  );
  return (
    <article className={`flex h-full flex-col rounded-[28px] p-7 md:p-9 ${t.card}`}>
      <p
        className={`text-right font-mono text-[0.7rem] font-semibold uppercase tracking-[0.18em] ${t.label}`}
      >
        Est. {v.est}
      </p>

      <div className={`mt-6 ${row ? "grid items-center gap-6 md:grid-cols-[auto_1fr] md:gap-8" : ""}`}>
        <div className={row ? "flex items-center" : "mb-5"}>{logo}</div>
        <div>
          <p
            className={`mb-3 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.18em] ${t.label}`}
          >
            {v.category}
          </p>
          <h3
            style={{ color: "inherit" }}
            className={`font-display text-xl font-bold leading-snug tracking-tight md:text-2xl ${t.headline}`}
          >
            {v.headline}
          </h3>
          <p className={`mt-3 max-w-2xl text-base leading-[1.7] md:text-lg ${t.body}`}>{v.body}</p>
        </div>
      </div>

      {v.system && <BusinessSystemDiagram />}

      {v.showcase !== undefined &&
        (v.image ? (
          <img
            src={v.image}
            alt={`${v.name} showcase`}
            loading="lazy"
            className="mt-7 aspect-[16/7] w-full rounded-2xl object-cover"
          />
        ) : (
          <div
            className={`mt-7 flex aspect-[16/7] w-full flex-col items-center justify-center rounded-2xl px-6 text-center ${t.slot}`}
            role="img"
            aria-label={v.showcase}
          >
            <Monitor className="h-9 w-9 opacity-70" aria-hidden />
            <p className="mt-3 text-base">{v.showcase}</p>
          </div>
        ))}

      <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-7">
        {!soon ? (
          <a
            href={v.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`group inline-flex items-center gap-2 text-base font-semibold ${t.link}`}
          >
            <span className="border-b border-current/30 pb-0.5 transition-colors group-hover:border-current">
              {v.cta}
            </span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        ) : (
          <span />
        )}
        {v.role && (
          <span
            className={`inline-flex h-10 items-center rounded-full border border-current/30 px-5 text-sm font-semibold ${t.label}`}
          >
            {v.role}
          </span>
        )}
      </div>
    </article>
  );
}

function ProductTile({ v }: { v: Venture }) {
  return (
    <a
      href={v.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full flex-col rounded-3xl bg-[#f1eee8] p-5 transition-transform duration-300 hover:-translate-y-1"
    >
      <div className="flex h-12 items-center">
        {v.logo && (
          <img
            src={v.logo}
            alt={v.name}
            loading="lazy"
            className={
              v.square
                ? "h-12 w-12 rounded-[22%] object-cover"
                : "h-9 w-auto max-w-full object-contain object-left mix-blend-multiply"
            }
          />
        )}
      </div>
      <p className="mt-4 font-mono text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-[#6a5f4c]">
        Est. {v.est}
      </p>
      <h3 className="mt-2 font-display text-lg font-bold leading-snug tracking-tight text-[#241f16]">
        {v.name}
      </h3>
      <p className="mt-2 text-sm leading-[1.6] text-[#4a4435]">{v.body}</p>
      <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-[#3b3426]">
        Visit
        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </span>
    </a>
  );
}

function VenturesPage() {
  return (
    <>
      {/* HERO */}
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
        <div className="container-edit relative pt-10 pb-16 md:pt-14 md:pb-20">
          <div className="grid items-center gap-16 md:grid-cols-12 md:gap-16">
            <div className="md:col-span-7">
              <Reveal eager>
                <p className="eyebrow eyebrow-blue inline-flex">What I build</p>
              </Reveal>
              <Reveal delay={100} eager>
                <h1 className="mt-6 font-display text-[2.4rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-ink sm:text-5xl lg:text-[clamp(3rem,4.4vw,4rem)]">
                  Building today.
                  <br />
                  <span className="font-serif font-semibold italic text-gradient-brand lg:whitespace-nowrap">
                    Empowering tomorrow.
                  </span>
                </h1>
              </Reveal>
              <Reveal delay={250} eager>
                <p className="mt-8 max-w-xl text-lg leading-[1.7] text-ink-soft">
                  I believe the right technology can change the course of a business, a career or
                  even a life. Through my ventures, I&rsquo;m working to make those possibilities
                  accessible to more people.
                </p>
              </Reveal>
              <Reveal delay={400} eager className="mt-10">
                <div className="flex flex-wrap items-center gap-6">
                  <a
                    href="#ventures"
                    className="btn-premium inline-flex h-14 items-center gap-2 rounded-full px-8 text-base font-semibold"
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      Explore my ventures <ArrowDown className="h-4 w-4" />
                    </span>
                  </a>
                  <Link
                    to="/contact"
                    search={{ service: "strategy" }}
                    className="group inline-flex items-center gap-2 border-b border-ink/30 pb-1 text-base font-semibold text-ink transition-colors hover:border-ink"
                  >
                    Build with us
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </Reveal>
            </div>

            {/* Optional photo: set HERO_PHOTO at the top of this file (for example "/ventures/hero.jpg"). */}
            <Reveal delay={200} eager className="md:col-span-5">
              {HERO_PHOTO ? (
                <img
                  src={HERO_PHOTO}
                  alt="Ambesh Kumar Tiwari, founder of BDA Technologies, in a navy blazer in his office"
                  width={880}
                  height={1100}
                  className="aspect-[4/5] w-full rounded-3xl border border-rule object-cover object-top shadow-lift"
                  loading="eager"
                  fetchPriority="high"
                />
              ) : (
                <div
                  className="flex aspect-[4/5] w-full flex-col items-center justify-center rounded-3xl bg-[#e3e7ef] px-6 text-center text-[#4a5568]"
                  role="img"
                  aria-label="Photo placeholder"
                >
                  <ImageIcon className="h-10 w-10 opacity-70" aria-hidden />
                  <p className="mt-4 text-lg font-medium">Your photograph</p>
                  <p className="mt-1 text-sm opacity-80">On stage, at work or with the team</p>
                </div>
              )}
            </Reveal>
          </div>

        </div>
      </section>

      {/* VENTURE LOGOS (same band style as the Book page's "Featured in") */}
      <section className="relative bg-canvas py-6">
        <div className="container-edit">
          <Reveal eager>
            <p className="text-center text-xs uppercase tracking-widest text-ink-muted">My ventures</p>
          </Reveal>
          <Reveal delay={150}>
            <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-12 gap-y-6 md:gap-x-16">
              {VENTURES.filter((v) => !HIDDEN_FROM_STRIP.has(v.name)).map((v) => (
                <li key={v.name} className="flex items-center justify-center">
                  {v.logo ? (
                    <img
                      src={v.logo}
                      alt={v.name}
                      loading="lazy"
                      className="h-8 w-auto max-w-[9rem] object-contain"
                    />
                  ) : (
                    <span className="font-display text-lg font-extrabold tracking-tight text-ink">
                      {v.name}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* VENTURES */}
      <section id="ventures" className="relative bg-canvas py-14 md:py-24 lg:py-32">
        <div className="container-edit relative">
          <Reveal>
            <div className="grid items-end gap-6 md:grid-cols-2 md:gap-14">
              <div>
                <p className="eyebrow eyebrow-indigo inline-flex">Built with purpose</p>
                <h2 className="mt-4 font-display text-4xl font-extrabold leading-[1.1] tracking-[-0.03em] text-ink md:text-5xl">
                  Different ventures.
                  <br />
                  <span className="font-serif font-semibold italic text-gradient-brand">
                    One shared purpose.
                  </span>
                </h2>
              </div>
              <p className="text-lg leading-[1.7] text-ink-soft">
                Everything I build starts with a problem worth solving and a belief that technology
                can make things better.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 space-y-5">
            <Reveal>
              <VentureCard v={VENTURES[0]} row />
            </Reveal>
            <div className="grid gap-5 md:grid-cols-2">
              {VENTURES.slice(1, 3).map((v, i) => (
                <Reveal key={v.name} delay={i * 80}>
                  <VentureCard v={v} row />
                </Reveal>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {VENTURES.slice(3).map((v, i) => (
                <Reveal key={v.name} delay={i * 60}>
                  <ProductTile v={v} />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PURPOSE (light) */}
      <section className="relative isolate overflow-hidden bg-canvas bg-premium-side-gradient py-16 md:py-28 lg:py-36">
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
        <div className="container-edit relative">
          <div className="grid gap-10 md:grid-cols-12 md:items-start md:gap-14">
            <Reveal className="md:col-span-5">
              <p className="eyebrow eyebrow-indigo inline-flex">The purpose behind it all</p>
              <h2 className="mt-4 font-display text-4xl font-extrabold leading-[1.1] tracking-[-0.03em] text-ink md:text-5xl">
                Building what I once{" "}
                <span className="font-serif font-semibold italic text-gradient-brand">
                  wished existed.
                </span>
              </h2>
            </Reveal>
            <Reveal delay={120} className="md:col-span-7">
              <div className="space-y-5 text-base leading-[1.75] text-ink-soft md:text-lg">
                <p>
                  I&rsquo;ve experienced the frustration of having ideas but lacking the resources to
                  bring them to life.
                </p>
                <p>
                  Today, I have an opportunity to change that, not just for myself, but for others who
                  have dreams bigger than their circumstances.
                </p>
                <p>
                  Every company I build, every product I create and every platform I launch is a step
                  towards making technology, knowledge and opportunity more accessible.
                </p>
                <p className="font-semibold italic text-ink">
                  Because someone&rsquo;s potential should never be determined by what they have
                  access to today.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CTA (dark band with a white card, like the homepage newsletter) */}
      <section className="relative isolate overflow-hidden bg-[oklch(0.18_0.04_260)] py-16 md:py-28 lg:py-36">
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
        <div className="container-edit relative">
          <Reveal>
            <div className="rounded-[28px] border border-accent/25 bg-white px-6 py-12 text-center shadow-soft md:px-14 md:py-16">
              <p className="eyebrow eyebrow-indigo inline-flex">Build with us</p>
              <h2 className="mx-auto mt-5 max-w-3xl font-display text-3xl font-extrabold leading-[1.1] tracking-tight !text-[#0e1626] md:text-5xl">
                Let&rsquo;s build something
                <br />
                <span className="font-serif font-semibold italic text-[#2e4399]">that matters.</span>
              </h2>
              <p className="mx-auto mt-6 max-w-2xl text-base leading-[1.7] text-[#475066] md:text-lg">
                I&rsquo;m looking for curious minds who see possibilities where others see
                limitations, and believe their work can make a difference beyond themselves.
              </p>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-6">
                <a
                  href="https://career.bdatechnologies.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-premium inline-flex h-14 items-center gap-2 rounded-full px-8 text-base font-semibold"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Explore careers <ArrowRight className="h-4 w-4" />
                  </span>
                </a>
                <Link
                  to="/contact"
                  search={{ service: "strategy" }}
                  className="group inline-flex items-center gap-2 text-base font-semibold text-[#0e1626]"
                >
                  Let&rsquo;s collaborate
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
