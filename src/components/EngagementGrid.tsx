import { useState } from "react";
import { ENGAGEMENTS, RELATIONSHIP_LABELS, type Relationship } from "@/lib/engagements";
import { EngagementCard } from "@/components/EngagementCard";
import { Reveal } from "@/components/Reveal";

type Filter = "all" | Relationship;

/** All documented engagements with delivery-type filters (all render on the server). */
export function EngagementGrid() {
  const [filter, setFilter] = useState<Filter>("all");
  const kinds = (Object.keys(RELATIONSHIP_LABELS) as Relationship[]).filter((k) =>
    ENGAGEMENTS.some((e) => e.relationship === k),
  );
  const shown = filter === "all" ? ENGAGEMENTS : ENGAGEMENTS.filter((e) => e.relationship === filter);

  return (
    <>
      <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter engagements">
        {(["all", ...kinds] as Filter[]).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setFilter(k)}
            aria-pressed={filter === k}
            className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
              filter === k
                ? "border-transparent bg-ink text-white"
                : "border-rule bg-white/70 text-ink-soft hover:border-accent hover:text-ink dark:bg-white/5"
            }`}
          >
            {k === "all" ? "All" : RELATIONSHIP_LABELS[k]}
          </button>
        ))}
      </div>
      <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((e, i) => (
          <li key={e.slug}>
            <Reveal delay={40 + (i % 3) * 60} className="h-full">
              <EngagementCard e={e} />
            </Reveal>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-sm text-ink-muted">
        Each engagement is labelled by how it was delivered. Participant numbers are reported
        attendance and are not added together.
      </p>
    </>
  );
}
