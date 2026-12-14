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
    <section id="industries" className="relative bg-canvas pb-14 md:pb-24 lg:pb-32">
      <div className="container-edit">
        <div className="rounded-[32px] border border-rule bg-ink/[0.02] px-6 py-12 md:px-12 md:py-16 dark:bg-white/5">
          <Reveal>
            <p className="eyebrow">Industry Experience</p>
            <h2 className="mt-4 font-display text-4xl font-extrabold tracking-[-0.03em] text-ink md:text-5xl">
              Different Industries.
              <br />
              <span className="font-serif italic text-accent">Different Challenges.</span>
            </h2>
            <p className="mt-5 max-w-3xl text-lg leading-[1.6] text-ink-soft">
              Every industry operates differently. My training programmes are designed around the
              professional responsibilities, workflows and challenges of the people in the room.
            </p>
          </Reveal>
          <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((ind, i) => (
              <li key={ind.title}>
                <Reveal delay={40 + (i % 3) * 60}>
                  <ind.icon className="h-7 w-7 text-accent" strokeWidth={1.6} aria-hidden />
                  <h3 className="mt-4 font-display text-xl font-bold tracking-[-0.01em] text-ink">{ind.title}</h3>
                  <p className="mt-2 text-[15px] leading-[1.6] text-ink-soft">{ind.body}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
