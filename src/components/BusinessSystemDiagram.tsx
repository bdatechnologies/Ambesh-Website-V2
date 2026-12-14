import { BarChart3, Megaphone, Sparkles, Users, Workflow, type LucideIcon } from "lucide-react";
import { Fragment } from "react";

/**
 * A "connected business" diagram for the BDA Technologies card: four stages a
 * business runs on, linked left to right, with an AI layer underneath that
 * connects to every stage. Pure HTML/CSS so it stays sharp at any size.
 */

const STAGES: { icon: LucideIcon; title: string; tools: string[] }[] = [
  { icon: Megaphone, title: "Attract", tools: ["Website", "Ads", "LinkedIn"] },
  { icon: Users, title: "Convert", tools: ["CRM", "WhatsApp", "Email"] },
  { icon: Workflow, title: "Deliver", tools: ["Projects", "Tasks", "Docs"] },
  { icon: BarChart3, title: "Measure", tools: ["Dashboards", "Reports", "KPIs"] },
];

const AI_CAPABILITIES = ["AI agents", "Workflow automation", "Smart insights"];

const GREEN = "#3f6b2f";

function Connector() {
  return (
    <div className="relative hidden h-px flex-1 self-center lg:block" aria-hidden>
      <div className="absolute inset-0 border-t-2 border-dashed" style={{ borderColor: `${GREEN}55` }} />
      <span
        className="flow-dot absolute -top-[5px] h-2.5 w-2.5 -translate-x-1/2 rounded-full"
        style={{ background: GREEN, boxShadow: `0 0 0 4px ${GREEN}22` }}
      />
    </div>
  );
}

export function BusinessSystemDiagram() {
  return (
    <figure
      className="mt-7 overflow-hidden rounded-2xl border p-5 sm:p-7"
      style={{ background: "#e2eadf", borderColor: `${GREEN}26` }}
    >
      <figcaption
        className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.2em]"
        style={{ color: GREEN }}
      >
        How BDA connects a business
      </figcaption>

      {/* Stages */}
      <div className="mt-5 grid grid-cols-2 gap-3 lg:flex lg:items-stretch lg:gap-0">
        {STAGES.map(({ icon: Icon, title, tools }, i) => (
          <Fragment key={title}>
            <div className="relative rounded-xl bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.06)] lg:w-[22%] lg:shrink-0">
              <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-2.5">
                <span
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-white"
                  style={{ background: GREEN }}
                >
                  <Icon className="h-4 w-4" aria-hidden />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[0.6rem] font-semibold tracking-[0.15em] text-[#6b7f63]">
                    0{i + 1}
                  </p>
                  <p className="text-sm font-semibold leading-tight text-[#1f2a1b]">{title}</p>
                </div>
              </div>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {tools.map((tool) => (
                  <li
                    key={tool}
                    className="rounded-full border px-2 py-0.5 text-[11px] text-[#3b4a35]"
                    style={{ borderColor: `${GREEN}33`, background: "#f4f7f2" }}
                  >
                    {tool}
                  </li>
                ))}
              </ul>
              {/* Link down to the AI layer */}
              <span
                className="absolute -bottom-5 left-1/2 hidden h-5 border-l-2 border-dashed lg:block"
                style={{ borderColor: `${GREEN}55` }}
                aria-hidden
              />
            </div>
            {i < STAGES.length - 1 && <Connector />}
          </Fragment>
        ))}
      </div>

      {/* AI layer */}
      <div
        className="mt-3 flex flex-col gap-3 rounded-xl px-4 py-3.5 text-white sm:flex-row sm:items-center sm:justify-between lg:mt-5"
        style={{ background: `linear-gradient(100deg, ${GREEN}, #22401a)` }}
      >
        <p className="flex items-center gap-2 text-sm font-semibold">
          <Sparkles className="h-4 w-4" aria-hidden />
          AI layer connecting every stage
        </p>
        <ul className="flex flex-wrap gap-1.5">
          {AI_CAPABILITIES.map((c) => (
            <li key={c} className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-medium">
              {c}
            </li>
          ))}
        </ul>
      </div>
    </figure>
  );
}
