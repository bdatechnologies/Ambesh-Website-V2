import {
  Briefcase,
  Building2,
  Factory,
  GraduationCap,
  Landmark,
  Megaphone,
  Monitor,
  Scale,
  ShoppingBag,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";

const INDUSTRIES: { icon: LucideIcon; title: string; body: string }[] = [
  { icon: Landmark, title: "Banking & Finance", body: "Financial research, reporting and operational productivity." },
  { icon: Scale, title: "Legal & Compliance", body: "Professional documentation, research and compliance workflows." },
  { icon: Building2, title: "Government & Public Sector", body: "Administrative productivity, data analysis and institutional AI adoption." },
  { icon: ShoppingBag, title: "Retail & E-commerce", body: "Marketing, customer experience and workflow automation." },
  { icon: GraduationCap, title: "Education & Research", body: "Research assistance, learning and academic productivity." },
  { icon: Monitor, title: "Technology & SaaS", body: "Productivity, AI agents and intelligent workflows." },
  { icon: Factory, title: "Manufacturing", body: "Operational reporting, knowledge management and process improvement." },
  { icon: Briefcase, title: "Professional Services", body: "Client servicing, documentation and knowledge-based work." },
  { icon: Megaphone, title: "Marketing & Media", body: "Content creation, campaign research and creative productivity." },
];

export function TrainingIndustries() {
  return (
    <section id="industries" className="relative bg-canvas pb-12 md:pb-16">
      <div className="container-edit">
        <div className="rounded-[28px] border border-rule bg-ink/[0.02] px-6 py-10 md:px-10 md:py-12 dark:bg-white/5">
          <Reveal>
            <div className="grid gap-4 md:grid-cols-12 md:items-end md:gap-10">
              <div className="md:col-span-6">
                <p className="eyebrow">Industry Experience</p>
                <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-ink md:text-4xl">
                  Different Industries.{" "}
                  <span className="font-serif italic text-accent">Different Challenges.</span>
                </h2>
              </div>
              <p className="text-base leading-[1.6] text-ink-soft md:col-span-6">
                Every industry operates differently. My training programmes are designed around the
                professional responsibilities, workflows and challenges of the people in the room.
              </p>
            </div>
          </Reveal>
          <ul className="mt-8 grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-3">
            {INDUSTRIES.map((ind, i) => (
              <li key={ind.title}>
                <Reveal delay={40 + (i % 3) * 60} className="h-full">
                  <div className="flex h-full flex-col items-start gap-2 rounded-2xl border border-rule bg-white/70 p-3.5 sm:flex-row sm:gap-3 sm:p-4 dark:bg-white/5">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-accent/10">
                      <ind.icon className="h-[18px] w-[18px] text-accent" strokeWidth={1.8} aria-hidden />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-sm font-bold leading-snug tracking-[-0.01em] text-ink sm:text-base">{ind.title}</h3>
                      <p className="mt-0.5 hidden text-sm leading-[1.5] text-ink-muted sm:block">{ind.body}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
