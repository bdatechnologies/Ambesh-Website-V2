import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";

/**
 * Shared layout for plain, text-first information pages (/profile,
 * /why-ambesh). Everything renders on the server so crawlers and AI
 * systems see the full content without JavaScript.
 */
export function InfoHero({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return (
    <section className="hero-tint relative isolate overflow-hidden bg-premium-side-gradient pb-14 pt-28 md:pb-20 md:pt-36">
      <div className="container-edit relative">
        <Reveal eager>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-5 max-w-4xl font-display text-4xl font-extrabold tracking-tighter text-ink md:text-6xl">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl font-serif text-xl italic text-ink-soft md:text-2xl">
            {subtitle}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function InfoSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-rule py-10 first:border-t-0 first:pt-0 md:py-12">
      <h2 className="font-display text-2xl font-bold tracking-tight text-ink md:text-3xl">{title}</h2>
      <div className="mt-5 space-y-4 text-[17px] leading-[1.75] text-ink-soft">{children}</div>
    </section>
  );
}

export function InfoList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3">
          <span aria-hidden className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export const linkClass =
  "font-semibold text-ink underline decoration-accent/40 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent";
