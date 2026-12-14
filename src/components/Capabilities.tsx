import { Reveal } from "@/components/Reveal";
import { RichHeading } from "@/components/RichHeading";
import { AboutLogo } from "@/components/AboutLogos";
import { EXACT_DEFAULT_ABOUT_CONTENT } from "@/lib/cms-defaults";

const c = EXACT_DEFAULT_ABOUT_CONTENT.capabilities;

const CARDS = [
  { label: "01", title: c.hired1_title, body: c.hired1_desc },
  { label: "02", title: c.hired2_title, body: c.hired2_desc },
  { label: "03", title: c.hired3_title, body: c.hired3_desc },
];

/** "What Ambesh is hired for": the three ways people work with him. */
export function Capabilities() {
  return (
    <section id="capabilities" className="relative bg-canvas py-14 md:py-16">
      <div className="container-edit">
        <Reveal>
          <p className="eyebrow eyebrow-blue flex items-center gap-2">{c.eyebrow}</p>
          <h2 className="mt-4 max-w-3xl font-serif text-4xl font-semibold leading-[1.05] tracking-tight text-ink md:text-6xl">
            <RichHeading text={c.heading} defaultGradient="hired for." />
          </h2>
          <p className="mt-6 max-w-2xl text-lg text-ink-soft">{c.subheading}</p>
        </Reveal>
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {CARDS.map((h, idx) => (
            <Reveal key={h.title} delay={100}>
              <div className="custom-theme-card group h-full rounded-3xl p-8">
                <div className="flex items-start justify-between">
                  <div className="icon-box flex h-12 w-12 items-center justify-center rounded-xl border border-rule transition-colors duration-300">
                    <AboutLogo
                      variant={idx}
                      className={`h-8 w-8 md:h-9 md:w-9 ${idx === 0 ? "capabilities-first" : ""}`}
                    />
                  </div>
                  <span className="font-mono text-xs text-ink-muted">{h.label}</span>
                </div>
                <h3 className="mt-6 text-2xl font-extrabold tracking-tight text-ink">{h.title}</h3>
                <p className="mt-4 text-base leading-relaxed text-ink-soft">{h.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
