import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo } from "react";
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  Bot,
  Briefcase,
  Building2,
  Check,
  CheckCircle2,
  GraduationCap,
  Layers,
  MapPin,
  Mic,
  Rocket,
  Sparkles,
  Star,
  Users,
  Workflow,
} from "lucide-react";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { Reveal } from "@/components/Reveal";
import { buildMeta, jsonLd, breadcrumbSchema, faqSchema, SITE_URL, PERSON_ID } from "@/lib/seo";
import { TrainingFaq, TRAINING_FAQS } from "@/components/TrainingFaq";
import { GridVignetteBackground } from "@/components/ui/vignette-grid-background";
import { usePageContent } from "@/hooks/use-page-content";
import { getPageContent } from "@/lib/supabase";
import { EXACT_DEFAULT_TRAINING_CONTENT } from "@/lib/cms-defaults";
import { RichHeading } from "@/components/RichHeading";
import { Beliefs } from "@/components/Beliefs";

export const Route = createFileRoute("/training")({
  loader: async () => {
    return await getPageContent("training");
  },
  head: () => {
    const m = buildMeta({
      path: "/training",
      title: "Corporate AI Training & Workshops | Ambesh Kumar Tiwari",
      description:
        "Hands-on corporate AI training for leaders, professionals, departments and technology teams, from AI awareness to AI capability. Customised programmes, keynotes and adoption programmes.",
      keywords:
        "corporate AI training India, leadership AI workshop, department AI training, AI workflow bootcamp, Ambesh Kumar Tiwari training",
    });
    return {
      ...m,
      scripts: [
        jsonLd({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Corporate AI Training & Workshops",
          serviceType: "Corporate AI training",
          provider: { "@id": PERSON_ID },
          description:
            "Hands-on AI training for leaders, professionals, departments and technology teams, designed around each organisation's audience and objectives.",
          url: `${SITE_URL}/training`,
        }),
        jsonLd(faqSchema(TRAINING_FAQS)),
        jsonLd(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Training", path: "/training" },
          ]),
        ),
      ],
    };
  },
  component: TrainingPage,
});

function parseStat(
  rawVal: string,
  defaultEnd: number,
  defaultPrefix: string,
  defaultSuffix: string,
  defaultDecimals: number
) {
  if (!rawVal) {
    return {
      end: defaultEnd,
      prefix: defaultPrefix,
      suffix: defaultSuffix,
      decimals: defaultDecimals,
      isCustomText: false,
      rawText: "",
    };
  }
  const numMatch = rawVal.match(/^([^0-9.]*)([0-9]+(?:\.[0-9]+)?)(.*)$/);
  if (numMatch) {
    const prefix = numMatch[1] || "";
    const end = parseFloat(numMatch[2]);
    const suffix = numMatch[3] || "";
    const decimals = numMatch[2].includes(".") ? numMatch[2].split(".")[1].length : 0;
    return { end, prefix, suffix, decimals, isCustomText: false, rawText: rawVal };
  }
  return { end: defaultEnd, prefix: "", suffix: "", decimals: 0, isCustomText: true, rawText: rawVal };
}

function TrainingPage() {
  const loaderData = Route.useLoaderData();
  const cms = usePageContent("training", EXACT_DEFAULT_TRAINING_CONTENT, loaderData);

  // Dynamic Hero Stats
  const heroStatsList = useMemo(() => {
    const s1 = parseStat(cms.hero.stat1_val, 5000, "", "+", 0);
    const s2 = parseStat(cms.hero.stat2_val, 50, "", "+", 0);
    const s3 = parseStat(cms.hero.stat3_val, 150, "", "+", 0);
    const s4 = parseStat(cms.hero.stat4_val, 11, "", "+", 0);

    return [
      { ...s1, l: cms.hero.stat1_label, icon: Users },
      { ...s2, l: cms.hero.stat2_label, icon: Building2 },
      { ...s3, l: cms.hero.stat3_label, icon: Rocket },
      { ...s4, l: cms.hero.stat4_label, icon: Layers },
    ];
  }, [cms.hero]);

  // Programmes (six tailored learning experiences)
  const formatsList = useMemo(() => {
    const icons = [Briefcase, Users, Building2, Bot, Mic, Rocket];
    const f = cms.formats as Record<string, string>;
    return [1, 2, 3, 4, 5, 6]
      .map((n, i) => ({
        title: f[`p${n}_title`],
        audience: f[`p${n}_audience`],
        body: f[`p${n}_body`],
        duration: f[`p${n}_duration`],
        icon: icons[i],
      }))
      .filter((p) => p.title);
  }, [cms.formats]);

  // Training approach steps
  const approachList = useMemo(() => {
    const a = cms.approach as Record<string, string>;
    return [1, 2, 3, 4]
      .map((n) => ({ title: a[`s${n}_title`], body: a[`s${n}_body`] }))
      .filter((x) => x.title);
  }, [cms.approach]);

  // Beyond the classroom
  const beyondList = useMemo(() => {
    const icons = [Building2, Bot, BookOpen, GraduationCap, Workflow];
    const b = cms.beyond as Record<string, string>;
    return [1, 2, 3, 4, 5]
      .map((n, i) => ({ title: b[`b${n}_title`], body: b[`b${n}_body`], icon: icons[i] }))
      .filter((x) => x.title);
  }, [cms.beyond]);

  // Dynamic Engagements
  const engagementsList = useMemo(() => {
    const e = cms.engagements as Record<string, string>;
    return [1, 2, 3]
      .map((n) => ({
        name: e[`e${n}_name`],
        location: e[`e${n}_location`],
        format: e[`e${n}_format`],
        image: e[`e${n}_image`],
        link: e[`e${n}_link`],
      }))
      .filter((x) => x.name);
  }, [cms.engagements]);

  // Dynamic Outcomes
  const outcomesList = useMemo(() => {
    return [
      cms.outcomes.outcome_1,
      cms.outcomes.outcome_2,
      cms.outcomes.outcome_3,
      cms.outcomes.outcome_4,
      cms.outcomes.outcome_5,
      cms.outcomes.outcome_6,
    ].filter(Boolean);
  }, [cms.outcomes]);

  // Dynamic Themes
  const themesList = useMemo(() => {
    return [
      { quote: cms.themes.t1_quote, body: cms.themes.t1_body },
      { quote: cms.themes.t2_quote, body: cms.themes.t2_body },
      { quote: cms.themes.t3_quote, body: cms.themes.t3_body },
    ];
  }, [cms.themes]);

  // Dynamic Industries
  const industriesList = useMemo(() => {
    return cms.industries.list
      ? cms.industries.list.split(",").map((s) => s.trim()).filter(Boolean)
      : [];
  }, [cms.industries.list]);

  return (
    <div className="relative w-full bg-canvas min-h-screen" style={{ backgroundImage: "none" }}>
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
        <div className="container-edit relative pt-10 pb-20 md:pt-14 md:pb-24">
          <Reveal eager>
            <p className="eyebrow eyebrow-orange flex items-center gap-2">
              <GraduationCap className="h-3.5 w-3.5" /> {cms.hero.eyebrow}
            </p>
          </Reveal>
          <Reveal delay={80} eager>
            <h1 className="mt-5 max-w-4xl font-display text-[2.4rem] font-extrabold leading-[1.05] tracking-[-0.03em] text-ink dark:text-white sm:text-5xl md:text-6xl lg:text-[4rem]">
              <RichHeading text={cms.hero.heading} />
            </h1>
          </Reveal>
          <Reveal delay={150} eager>
            <p className="mt-6 max-w-2xl text-lg leading-[1.6] text-ink-soft md:text-xl">
              {cms.hero.subheading}
            </p>
            {cms.hero.subheading_2 && (
              <p className="mt-4 max-w-2xl font-serif text-lg italic leading-[1.6] text-ink md:text-xl">
                {cms.hero.subheading_2}
              </p>
            )}
          </Reveal>
          <Reveal delay={220} eager>
            <div className="mt-10 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
              <Link
                to="/contact"
                search={{ service: "training" }}
                className="btn-premium inline-flex h-12 items-center justify-center rounded-full px-2 min-[360px]:px-4 md:px-6 text-[9.5px] min-[340px]:text-[10px] min-[360px]:text-[11px] min-[390px]:text-xs sm:text-sm md:text-[15px] font-semibold whitespace-nowrap w-full sm:w-auto"
              >
                <span className="relative z-10 flex items-center gap-1 min-[360px]:gap-2">
                  {cms.hero.primary_btn_text}
                  <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                </span>
              </Link>
              <a
                href="#formats"
                className="inline-flex h-12 items-center justify-center rounded-full border border-ink/15 bg-canvas/80 px-2 min-[360px]:px-4 md:px-6 text-[9.5px] min-[340px]:text-[10px] min-[360px]:text-[11px] min-[390px]:text-xs sm:text-sm md:text-[15px] font-semibold text-ink backdrop-blur transition-all hover:border-ink/40 hover:bg-canvas whitespace-nowrap w-full sm:w-auto"
              >
                {cms.hero.secondary_btn_text}
              </a>
            </div>
          </Reveal>
          <div className="mt-14 grid gap-6 grid-cols-1 min-[420px]:grid-cols-2 lg:grid-cols-4">
            {heroStatsList.map((s, i) => (
              <Reveal key={`${s.l}-${i}`} delay={60 + i * 60} eager>
                <div className="custom-theme-card-static relative h-full overflow-hidden rounded-[20px] p-4 text-center">
                  <div
                    className="stat-aurora pointer-events-none absolute inset-0 opacity-50"
                    aria-hidden
                  />
                  <div className="relative flex items-center justify-center gap-2">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-brand text-white shadow-glow">
                      <s.icon className="h-3.5 w-3.5" />
                    </div>
                    <p className="stats-value font-display text-2xl font-extrabold tracking-tight text-gradient-brand animate-gradient md:text-3xl">
                      {s.isCustomText ? (
                        s.rawText
                      ) : (
                        <AnimatedCounter end={s.end} prefix={s.prefix} suffix={s.suffix} decimals={s.decimals ?? 0} />
                      )}
                    </p>
                  </div>
                  <p className="stats-label relative mt-2 text-xs uppercase tracking-wider font-semibold text-ink-muted leading-tight">
                    {s.l}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHY I TEACH AI */}
      <section id="why-i-teach" className="relative bg-canvas pt-16 md:pt-24 lg:pt-28">
        <div className="container-edit">
          <div className="grid gap-10 md:grid-cols-12 md:gap-12">
            <Reveal className="md:col-span-5">
              <p className="eyebrow flex items-center gap-2">
                <Sparkles className="h-3.5 w-3.5" /> {cms.why.eyebrow}
              </p>
              <h2 className="mt-4 font-display text-4xl font-extrabold tracking-[-0.03em] text-ink md:text-5xl">
                <RichHeading text={cms.why.heading} />
              </h2>
            </Reveal>
            <Reveal delay={100} className="md:col-span-7">
              <div className="space-y-5 text-lg leading-[1.7] text-ink-soft md:pt-10">
                <p>{cms.why.p1}</p>
                <p>{cms.why.p2}</p>
                <p className="border-l-2 border-accent pl-5 font-serif text-xl italic text-ink md:text-2xl">
                  {cms.why.p3}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FORMATS */}
      <section id="formats" className="relative overflow-hidden bg-canvas py-14 md:py-24 lg:py-32">
        <div className="container-edit relative">
          <div className="grid gap-12 md:grid-cols-12 md:items-end">
            <Reveal className={cms.formats.subheading ? "md:col-span-7" : "md:col-span-12"}>
              <p className="eyebrow flex items-center gap-2">
                <Users className="h-3.5 w-3.5" /> {cms.formats.eyebrow}
              </p>
              <h2 className="mt-4 font-display text-4xl font-extrabold tracking-[-0.03em] md:text-5xl text-ink">
                <RichHeading text={cms.formats.heading} />
              </h2>
            </Reveal>
            {cms.formats.subheading && (
              <Reveal delay={100} className="md:col-span-5">
                <p className="text-lg text-ink-soft">{cms.formats.subheading}</p>
              </Reveal>
            )}
          </div>
          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {formatsList.map((p, i) => (
              <Reveal key={p.title} delay={60 + (i % 3) * 60}>
                <div className="custom-theme-card group relative flex h-full flex-col overflow-hidden rounded-2xl p-8">
                  <div
                    className="pointer-events-none absolute -top-24 -right-24 h-48 w-48 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-60"
                    style={{ background: "var(--accent-soft)" }}
                    aria-hidden
                  />
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-brand text-white shadow-glow">
                    <p.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-7 font-display text-[1.5rem] font-extrabold leading-[1.15] tracking-[-0.025em] text-ink md:text-[1.65rem]">
                    {p.title}
                  </h3>
                  <p className="mt-2 font-serif text-base italic text-ink-soft">{p.audience}</p>
                  <p className="mt-4 flex-1 text-[15px] leading-[1.65] text-ink-soft">{p.body}</p>
                  <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-5">
                    <span className="rounded-full border border-rule px-3 py-1 font-mono text-[0.68rem] font-bold uppercase tracking-[0.12em] text-ink-muted">
                      {p.duration}
                    </span>
                    <Link
                      to="/contact"
                      search={{ service: "training" }}
                      aria-label={`${cms.formats.cta_text}: ${p.title}`}
                      className="group/cta inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-accent"
                    >
                      {cms.formats.cta_text}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover/cta:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* BEYOND THE CLASSROOM */}
      <section id="beyond-the-classroom" className="relative bg-canvas pb-14 md:pb-24 lg:pb-32">
        <div className="container-edit">
          <div className="relative overflow-hidden rounded-[32px] bg-[oklch(0.18_0.04_260)] px-6 py-12 text-white md:px-12 md:py-16">
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
                backgroundSize: "48px 48px",
              }}
              aria-hidden
            />
            <div
              className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-accent/30 blur-3xl"
              aria-hidden
            />
            <div className="relative grid gap-12 lg:grid-cols-12">
              <Reveal className="lg:col-span-5">
                <p className="font-mono text-[0.7rem] font-bold uppercase tracking-[0.22em] text-[#a5b4fc]">
                  {cms.beyond.eyebrow}
                </p>
                <h2 className="mt-4 font-display text-4xl font-extrabold tracking-[-0.03em] !text-white md:text-5xl">
                  <RichHeading text={cms.beyond.heading} />
                </h2>
                <Link
                  to="/why-ambesh"
                  className="group mt-8 inline-flex items-center gap-2 text-base font-semibold text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
                >
                  {cms.beyond.cta_text}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Reveal>
              <ul className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:col-span-7">
                {beyondList.map((b, i) => (
                  <li
                    key={b.title}
                    className={`bg-[oklch(0.2_0.045_260)] p-6 ${i === beyondList.length - 1 && beyondList.length % 2 === 1 ? "sm:col-span-2" : ""}`}
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#a5b4fc]">
                      <b.icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold !text-white">{b.title}</h3>
                    <p className="mt-2 text-[15px] leading-[1.6] text-white/70">{b.body}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* MY TRAINING APPROACH */}
      <section id="approach" className="relative bg-canvas pb-14 md:pb-24 lg:pb-32">
        <div className="container-edit">
          <Reveal>
            <p className="eyebrow flex items-center gap-2">
              <CheckCircle2 className="h-3.5 w-3.5" /> {cms.approach.eyebrow}
            </p>
            <h2 className="mt-4 font-display text-4xl font-extrabold tracking-[-0.03em] text-ink md:text-5xl">
              <RichHeading text={cms.approach.heading} />
            </h2>
          </Reveal>
          <div className="relative mt-14">
            <div
              className="pointer-events-none absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-accent/50 via-accent/25 to-transparent lg:block"
              aria-hidden
            />
            <ol className="relative grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
              {approachList.map((step, i) => (
                <li key={step.title}>
                  <Reveal delay={60 + i * 80}>
                    <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-gradient-brand font-mono text-sm font-bold text-white shadow-glow">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-6 font-display text-2xl font-extrabold tracking-[-0.02em] text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.65] text-ink-soft">{step.body}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* NAMED ENGAGEMENTS */}
      <section className="relative isolate overflow-hidden bg-premium-side-gradient py-14 md:py-24 lg:py-32">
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
          <Reveal>
            <p className="eyebrow flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5" /> {cms.engagements.eyebrow}
            </p>
            <h2 className="mt-4 max-w-3xl font-display text-4xl font-extrabold tracking-[-0.03em] md:text-5xl text-ink">
              <RichHeading text={cms.engagements.heading} />
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {engagementsList.map((e, i) => (
              <Reveal key={e.name} delay={60 + i * 80}>
                <article className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-rule bg-white shadow-soft transition-transform duration-300 hover:-translate-y-1 dark:bg-white/5">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    {e.image ? (
                      <img
                        src={e.image}
                        alt={`AI workshop participants with Ambesh Kumar Tiwari at ${e.name}, ${e.location}`}
                        loading="lazy"
                        decoding="async"
                        width={900}
                        height={675}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#1b2470] via-[#2a3aa8] to-[#3b4fd8]">
                        <span className="font-display text-5xl font-extrabold tracking-tight text-white/90">
                          {e.name}
                        </span>
                      </div>
                    )}
                    <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink shadow-soft backdrop-blur">
                      <MapPin className="h-3.5 w-3.5 text-accent" />
                      {e.location}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-2xl font-extrabold tracking-[-0.02em] text-ink">
                      {e.name}
                    </h3>
                    <p className="mt-2 text-[15px] text-ink-soft">{e.format}</p>
                    {e.link && (
                      <a
                        href={e.link}
                        className="group/cta mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-ink transition-colors hover:text-accent"
                      >
                        {cms.engagements.cta_text}
                        <ArrowRight className="h-4 w-4 transition-transform group-hover/cta:translate-x-1" />
                      </a>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <Link
              to="/work"
              className="group mt-10 inline-flex items-center gap-2 text-base font-semibold text-ink underline decoration-accent/40 underline-offset-4 transition-colors hover:text-accent"
            >
              Explore all nine documented engagements
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* OUTCOMES */}
      <section id="outcomes" className="relative overflow-hidden bg-canvas py-14 md:py-24 lg:py-32">
        <div className="container-edit relative">
          <Reveal>
            <p className="eyebrow flex items-center gap-2">
              <CheckCircle2 className="h-3.5 w-3.5" /> {cms.outcomes.eyebrow}
            </p>
            <h2 className="mt-4 max-w-3xl font-display text-4xl font-extrabold tracking-[-0.03em] md:text-5xl text-ink">
              <RichHeading text={cms.outcomes.heading} />
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-3 md:grid-cols-2">
            {outcomesList.map((o) => (
              <Reveal key={o} delay={60}>
                <div className="custom-theme-card-static flex items-start gap-4 rounded-2xl p-5">
                  <span className="problem-tick mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-brand text-white">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <p className="text-base text-ink">{o}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* THEMES */}
      <section className="relative isolate overflow-hidden bg-premium-side-gradient py-14 md:py-24 lg:py-32">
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
          <Reveal>
            <p className="eyebrow flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5" /> {cms.themes.eyebrow}
            </p>
            <h2 className="mt-4 max-w-3xl font-display text-4xl font-extrabold tracking-[-0.03em] md:text-5xl text-ink">
              <RichHeading text={cms.themes.heading} />
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {themesList.map((t) => (
              <Reveal key={t.quote}>
                <figure className="custom-theme-card-static flex h-full flex-col rounded-2xl p-7">
                  <blockquote className="font-serif text-xl italic leading-snug text-ink">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-5 border-t border-rule pt-5 text-[15px] leading-[1.65] text-ink-soft">
                    {t.body}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-12 flex items-center justify-center gap-2 text-sm text-ink-muted">
              <Star className="h-4 w-4" style={{ fill: "var(--accent)", color: "var(--accent)" }} />
              <span>
                {cms.themes.footer_nps}
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="relative overflow-hidden bg-canvas py-14 md:py-24 lg:py-32">
        <div className="container-edit relative">
          <Reveal>
            <p className="eyebrow flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5" /> {cms.industries.eyebrow}
            </p>
            <h2 className="mt-4 max-w-3xl font-display text-4xl font-extrabold tracking-[-0.03em] md:text-5xl text-ink">
              <RichHeading text={cms.industries.heading} />
            </h2>
          </Reveal>
          <Reveal>
            <div className="mt-12 flex flex-wrap gap-2.5">
              {industriesList.map((i) => (
                <span
                  key={i}
                  className="inline-flex items-center rounded-full border border-rule bg-canvas px-5 py-2.5 text-sm font-medium text-ink transition-all hover:-translate-y-0.5 hover:border-ink hover:shadow-sm"
                >
                  {i}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* BELIEFS */}
      <Beliefs />

      {/* FAQ */}
      <TrainingFaq />

      {/* CTA */}
      <section className="relative bg-canvas pb-16 pt-4 md:pb-24">
        <div className="container-edit">
          <Reveal>
            <div className="bg-ink relative overflow-hidden rounded-[28px] px-6 py-14 text-center md:px-12 md:py-20">
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
                  backgroundSize: "48px 48px",
                }}
                aria-hidden
              />
              <div
                className="pointer-events-none absolute -top-40 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-accent/30 blur-3xl"
                aria-hidden
              />
              <div className="relative mx-auto max-w-3xl">
                <p className="font-mono text-[0.7rem] font-bold uppercase tracking-[0.22em] text-[#a5b4fc]">
                  {cms.cta.eyebrow}
                </p>
                <h2 className="mt-5 font-display text-4xl font-extrabold leading-[1.1] tracking-[-0.03em] !text-white md:text-5xl">
                  <RichHeading text={cms.cta.heading} />
                </h2>
                <p className="mx-auto mt-6 max-w-2xl text-lg leading-[1.6] text-white/75">
                  {cms.cta.subheading}
                </p>
                <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <Link
                    to="/contact"
                    search={{ service: "training" }}
                    className="btn-premium group inline-flex h-14 items-center justify-center gap-2 rounded-full px-8 text-base font-semibold !text-white"
                  >
                    {cms.cta.btn_text}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  {cms.cta.profile_pdf && (
                    <a
                      href={cms.cta.profile_pdf}
                      download
                      className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-white/25 px-8 text-base font-semibold text-white transition-colors hover:border-white/60 hover:bg-white/5"
                    >
                      {cms.cta.profile_btn_text}
                      <ArrowDown className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
