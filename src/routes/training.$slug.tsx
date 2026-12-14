import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Camera, Check, FileText } from "lucide-react";
import { buildMeta, jsonLd, breadcrumbSchema, SITE_URL, PERSON_ID, WEBSITE_ID } from "@/lib/seo";
import {
  ENGAGEMENTS,
  RELATIONSHIP_LABELS,
  displayName,
  engagementPath,
  getEngagement,
} from "@/lib/engagements";
import { InfoSection, InfoList, linkClass } from "@/components/InfoPage";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/training/$slug")({
  loader: ({ params }) => {
    const engagement = getEngagement(params.slug);
    if (!engagement) throw notFound();
    return { slug: engagement.slug };
  },
  head: ({ loaderData }) => {
    const e = loaderData ? getEngagement(loaderData.slug) : undefined;
    if (!e) return {};
    const path = engagementPath(e.slug);
    const url = `${SITE_URL}${path}`;
    const image = e.photos[0] ? `${SITE_URL}${e.photos[0].src}` : undefined;
    const m = buildMeta({
      path,
      title: e.seoTitle,
      description: e.metaDescription,
      ogType: "article",
      ogImage: image,
      noindex: !e.published,
    });
    return {
      ...m,
      scripts: [
        jsonLd({
          "@context": "https://schema.org",
          "@type": "Article",
          "@id": `${url}#article`,
          headline: e.headline,
          name: e.seoTitle,
          description: e.metaDescription,
          url,
          mainEntityOfPage: url,
          isPartOf: { "@id": WEBSITE_ID },
          author: { "@id": PERSON_ID },
          publisher: { "@id": PERSON_ID },
          dateModified: e.lastUpdated,
          ...(image ? { image } : {}),
        }),
        jsonLd(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Training", path: "/training" },
            { name: displayName(e), path },
          ]),
        ),
      ],
    };
  },
  component: EngagementPage,
});

function EngagementPage() {
  const { slug } = Route.useLoaderData();
  const e = getEngagement(slug)!;
  const index = ENGAGEMENTS.findIndex((x) => x.slug === slug);
  const next = ENGAGEMENTS[(index + 1) % ENGAGEMENTS.length];

  const facts: [string, string | undefined][] = [
    ["Organisation", e.organisation],
    ["Role", RELATIONSHIP_LABELS[e.relationship]],
    ["Delivery", e.deliveryPartner],
    ["When", e.period],
    ["Where", e.location],
    ["Format", e.format],
  ];

  return (
    <div className="bg-canvas">
      <section className="hero-tint relative isolate overflow-hidden bg-premium-side-gradient pb-14 pt-28 md:pb-20 md:pt-36">
        <div className="container-edit relative">
          <Reveal eager>
            <nav aria-label="Breadcrumb" className="text-sm text-ink-muted">
              <Link
                to="/training"
                hash="engagements"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-ink"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> All engagements
              </Link>
            </nav>
            <p className="eyebrow mt-6">
              {displayName(e)} · {RELATIONSHIP_LABELS[e.relationship]}
            </p>
            <h1 className="mt-5 max-w-4xl font-display text-4xl font-extrabold tracking-tighter text-ink md:text-6xl">
              {e.headline}
            </h1>
            <p className="mt-5 max-w-2xl font-serif text-xl italic text-ink-soft md:text-2xl">
              {e.organisation} · {e.period} · {e.location}
            </p>
          </Reveal>
        </div>
      </section>

      <div className="container-edit py-14 md:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <article className="lg:col-span-8">
            <InfoSection title="About the engagement">
              {e.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </InfoSection>

            <InfoSection title="Engagement highlights">
              <ul className="grid gap-3 sm:grid-cols-2">
                {e.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 rounded-2xl border border-rule bg-white px-4 py-3 dark:bg-white/5">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-brand text-white">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-ink">{h}</span>
                  </li>
                ))}
              </ul>
            </InfoSection>

            <InfoSection title="Relevant for">
              <p>{e.comparisonSignal}</p>
            </InfoSection>

            {(e.photos.length > 0 || !e.published) && (
              <InfoSection title="Photographs">
                <div className="grid gap-4 sm:grid-cols-2">
                  {e.photos.map((ph) => (
                    <figure key={ph.src} className="overflow-hidden rounded-2xl border border-rule">
                      <img
                        src={ph.src}
                        alt={ph.alt}
                        width={ph.width}
                        height={ph.height}
                        loading="lazy"
                        decoding="async"
                        className="h-auto w-full object-cover"
                      />
                      {ph.caption && (
                        <figcaption className="px-4 py-3 text-sm text-ink-muted">{ph.caption}</figcaption>
                      )}
                    </figure>
                  ))}
                  {!e.published &&
                    Array.from({ length: Math.max(0, 2 - e.photos.length) }).map((_, i) => (
                      <div
                        key={i}
                        className="flex aspect-[4/3] flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-rule text-ink-muted"
                      >
                        <Camera className="h-6 w-6" />
                        <span className="text-sm">Original photograph to be added</span>
                      </div>
                    ))}
                </div>
              </InfoSection>
            )}

            {(e.evidenceLinks.length > 0 || !e.published) && (
              <InfoSection title="Supporting evidence">
                {e.evidenceLinks.length > 0 ? (
                  <InfoList
                    items={e.evidenceLinks.map((l) => (
                      <a href={l.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
                        {l.label}
                      </a>
                    ))}
                  />
                ) : (
                  <div className="flex items-center gap-3 rounded-2xl border-2 border-dashed border-rule px-5 py-4 text-ink-muted">
                    <FileText className="h-5 w-5 shrink-0" />
                    <span className="text-sm">
                      Event pages, certificates or organiser announcements to be added after approval.
                    </span>
                  </div>
                )}
              </InfoSection>
            )}
          </article>

          <aside className="lg:col-span-4">
            <div className="rounded-[24px] border border-rule bg-white p-6 shadow-soft lg:sticky lg:top-28 dark:bg-white/5">
              <dl className="space-y-4">
                {facts
                  .filter(([, v]) => v)
                  .map(([k, v]) => (
                    <div key={k}>
                      <dt className="font-mono text-[0.65rem] font-bold uppercase tracking-[0.18em] text-ink-muted">
                        {k}
                      </dt>
                      <dd className="mt-1 text-[15px] text-ink">{v}</dd>
                    </div>
                  ))}
              </dl>
              <Link
                to="/contact"
                search={{ service: "training" }}
                className="btn-premium group mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold !text-white"
              >
                Bring AI Training to Your Team
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <div className="mt-4 flex flex-col gap-2 text-sm">
                <Link to="/training" hash="formats" className={linkClass}>
                  AI training programmes
                </Link>
                <Link to="/why-ambesh" className={linkClass}>
                  Why organisations work with Ambesh
                </Link>
                <Link to="/profile" className={linkClass}>
                  Professional profile
                </Link>
              </div>
            </div>
          </aside>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-rule pt-8 sm:flex-row sm:items-center sm:justify-between">
          <Link
            to="/training"
            hash="engagements"
            className="inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" /> All engagements
          </Link>
          <Link
            to="/training/$slug"
            params={{ slug: next.slug }}
            className="inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-accent"
          >
            Next: {displayName(next)} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
