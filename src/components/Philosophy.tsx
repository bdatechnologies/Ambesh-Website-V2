import { Reveal } from "@/components/Reveal";
import { RichHeading } from "@/components/RichHeading";
import { PHILOSOPHY_BELIEFS, PHILOSOPHY_HEADING } from "@/lib/about-philosophy";

export function Philosophy() {
  return (
    <section id="beliefs" className="relative bg-canvas py-14 md:py-24 lg:py-32">
      <div className="container-edit relative">
        <Reveal>
          <p className="eyebrow eyebrow-indigo inline-flex">My philosophy</p>
          <h2 className="mt-4 font-display text-4xl font-extrabold leading-[1.1] tracking-[-0.03em] text-ink md:text-5xl">
            <RichHeading text={PHILOSOPHY_HEADING} />
          </h2>
        </Reveal>

        <ol className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
          {PHILOSOPHY_BELIEFS.map((b, i) => (
            <Reveal key={b.title} delay={(i % 2) * 80}>
              <li className="border-b border-rule pb-8">
                <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-accent">
                  Belief {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 font-display text-2xl font-extrabold leading-snug tracking-tight text-ink">
                  {b.title}
                </h3>
                <p className="mt-3 text-base leading-[1.7] text-ink-soft md:text-lg">{b.body}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
