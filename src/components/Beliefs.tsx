import { Reveal } from "@/components/Reveal";
import { RichHeading } from "@/components/RichHeading";
import { GridVignetteBackground } from "@/components/ui/vignette-grid-background";
import { EXACT_DEFAULT_ABOUT_CONTENT } from "@/lib/cms-defaults";

const b = EXACT_DEFAULT_ABOUT_CONTENT.beliefs;

const CARDS = [
  { n: "01", h: b.b1_title, b: b.b1_desc },
  { n: "02", h: b.b2_title, b: b.b2_desc },
  { n: "03", h: b.b3_title, b: b.b3_desc },
  { n: "04", h: b.b4_title, b: b.b4_desc },
];

/** "Four beliefs that shape every engagement". */
export function Beliefs() {
  return (
    <section className="relative isolate overflow-hidden bg-premium-side-gradient py-14 md:py-16">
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
          <p className="eyebrow eyebrow-indigo flex items-center gap-2">{b.eyebrow}</p>
          <h2 className="mt-4 max-w-3xl font-serif text-4xl font-semibold leading-[1.05] tracking-tight text-ink md:text-6xl">
            <RichHeading text={b.heading} defaultGradient="every engagement." />
          </h2>
        </Reveal>
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {CARDS.map((c) => (
            <Reveal key={c.n} delay={80}>
              <div className="custom-theme-card group h-full rounded-3xl p-7">
                <div className="flex items-start justify-between">
                  <p className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-ink-muted">
                    Belief
                  </p>
                  <span className="font-mono text-xs text-ink-muted">{c.n}</span>
                </div>
                <h3 className="mt-4 text-xl font-bold leading-snug text-ink">{c.h}</h3>
                <p className="mt-4 text-sm leading-relaxed text-ink-soft">{c.b}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
