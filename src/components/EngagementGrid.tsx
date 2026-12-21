import { ENGAGEMENTS } from "@/lib/engagements";
import { EngagementCard } from "@/components/EngagementCard";
import { Reveal } from "@/components/Reveal";

/** All documented engagements, each shown with the client's logo. */
export function EngagementGrid() {
  return (
    <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {ENGAGEMENTS.map((e, i) => (
        <li key={e.slug}>
          <Reveal delay={40 + (i % 3) * 60} className="h-full">
            <EngagementCard e={e} />
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
