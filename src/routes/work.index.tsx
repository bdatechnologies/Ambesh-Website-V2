import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { buildMeta, jsonLd, breadcrumbSchema, SITE_URL, PERSON_ID, WEBSITE_ID } from "@/lib/seo";
import {
  ENGAGEMENTS,
  RELATIONSHIP_LABELS,
  engagementPath,
  publishedEngagements,
  type Relationship,
} from "@/lib/engagements";
import { InfoHero } from "@/components/InfoPage";
import { EngagementCard } from "@/components/EngagementCard";
import { Reveal } from "@/components/Reveal";

const TITLE = "AI Training Engagements | Work | Ambesh Kumar Tiwari";
const DESCRIPTION =
  "A record of Ambesh Kumar Tiwari's AI education engagements: institutional programmes, corporate workshops, banking and government training, curriculum work and invited sessions.";

export const Route = createFileRoute("/work/")({
  head: () => {
    const published = publishedEngagements();
    const m = buildMeta({
      path: "/work",
      title: TITLE,
      description: DESCRIPTION,
      // Index the library only once at least one engagement is approved.
      noindex: published.length === 0,
    });
    return {
      ...m,
      scripts: [
        jsonLd({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "@id": `${SITE_URL}/work#page`,
          url: `${SITE_URL}/work`,
          name: TITLE,
          description: DESCRIPTION,
          isPartOf: { "@id": WEBSITE_ID },
          about: { "@id": PERSON_ID },
          mainEntity: {
            "@type": "ItemList",
            itemListElement: published.map((e, i) => ({
              "@type": "ListItem",
              position: i + 1,
              url: `${SITE_URL}${engagementPath(e.slug)}`,
              name: e.seoTitle,
            })),
          },
        }),
        jsonLd(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Work", path: "/work" },
          ]),
        ),
      ],
    };
  },
  component: WorkLibrary,
});

type Filter = "all" | Relationship;

function WorkLibrary() {
  const [filter, setFilter] = useState<Filter>("all");
  const kinds = (Object.keys(RELATIONSHIP_LABELS) as Relationship[]).filter((k) =>
    ENGAGEMENTS.some((e) => e.relationship === k),
  );
  const shown = filter === "all" ? ENGAGEMENTS : ENGAGEMENTS.filter((e) => e.relationship === filter);

  return (
    <div className="bg-canvas">
      <InfoHero
        eyebrow="Engagement library"
        title="AI Education in Practice."
        subtitle="Institutional programmes, corporate workshops, banking and government training, curriculum work and invited sessions."
      />

      <div className="container-edit py-14 md:py-20">
        <p className="max-w-3xl text-[17px] leading-[1.75] text-ink-soft">
          Each engagement is labelled by how it was delivered: personally, through a delivery
          partner, as a team contribution or as an invited guest session. Participant numbers are
          reported attendance and are not added together.
        </p>

        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter engagements">
          {(["all", ...kinds] as Filter[]).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setFilter(k)}
              aria-pressed={filter === k}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                filter === k
                  ? "border-transparent bg-ink text-white"
                  : "border-rule text-ink-soft hover:border-accent hover:text-ink"
              }`}
            >
              {k === "all" ? "All" : RELATIONSHIP_LABELS[k]}
            </button>
          ))}
        </div>

        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((e, i) => (
            <li key={e.slug}>
              <Reveal delay={40 + (i % 3) * 60} className="h-full">
                <EngagementCard e={e} />
              </Reveal>
            </li>
          ))}
        </ul>

        <div className="mt-16 flex flex-col items-start gap-4 border-t border-rule pt-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-[17px] text-ink-soft">
            Planning AI training for your organisation? Share your audience, objectives, location
            and dates.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/contact"
              search={{ service: "training" }}
              className="btn-premium group inline-flex h-12 items-center gap-2 rounded-full px-7 text-sm font-semibold !text-white"
            >
              Bring AI Training to Your Team
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/why-ambesh"
              className="inline-flex h-12 items-center rounded-full border border-rule px-7 text-sm font-semibold text-ink transition-colors hover:border-accent"
            >
              Why Ambesh
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
