import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, ImageIcon, MapPin } from "lucide-react";
import { buildMeta, jsonLd, breadcrumbSchema, SITE_URL, PERSON_ID, WEBSITE_ID } from "@/lib/seo";
import {
  ENGAGEMENTS,
  displayName,
  engagementPath,
  getEngagement,
  getEngagementByPreviousSlug,
} from "@/lib/engagements";
import { linkClass } from "@/components/InfoPage";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/training/$slug")({
  loader: ({ params }) => {
    const engagement = getEngagement(params.slug);
    if (!engagement) {
      const moved = getEngagementByPreviousSlug(params.slug);
      if (moved) throw redirect({ to: "/training/$slug", params: { slug: moved.slug }, statusCode: 301 });
      throw notFound();
    }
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
  const [heroPhoto, ...morePhotos] = e.photos;


  return (
    <div className="bg-canvas">
      <section className="hero-tint relative isolate overflow-hidden bg-premium-side-gradient pb-12 pt-28 md:pb-16 md:pt-32">
        <div className="container-edit relative">
          <Reveal eager>
            <div className="grid items-center gap-8 md:grid-cols-[1fr_auto] md:gap-12">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-lg font-semibold text-ink md:text-xl">{e.organisation}</p>
                  <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-ink-muted md:hidden">
                    {e.location} · {e.period}
                  </span>
                </div>
                <h1 className="mt-5 font-display text-3xl font-extrabold leading-[1.1] tracking-tighter text-ink sm:text-4xl lg:text-5xl">
                  {e.headline}
                  {e.headlineAccent && (
                    <>
                      <br />
                      <span className="font-serif font-semibold italic text-accent">{e.headlineAccent}</span>
                    </>
                  )}
                </h1>
              </div>
              <div className="hidden flex-col items-end gap-6 md:flex">
                <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-ink-muted">
                  {e.location} · {e.period}
                </span>
                {e.logo && (
                  <div className="flex h-36 w-56 items-center justify-center rounded-[24px] border border-rule bg-white p-6 shadow-soft">
                    <img
                      src={e.logo.src}
                      alt={`${displayName(e)} logo`}
                      width={e.logo.width}
                      height={e.logo.height}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                )}
              </div>
            </div>
          </Reveal>

          {(heroPhoto || !e.published) && (
            <Reveal eager delay={120}>
              <div className="relative mt-10 overflow-hidden rounded-[28px] border border-rule bg-white shadow-soft dark:bg-white/5">
                {heroPhoto ? (
                  <figure>
                    <img
                      src={heroPhoto.src}
                      alt={heroPhoto.alt}
                      width={heroPhoto.width}
                      height={heroPhoto.height}
                      fetchPriority="high"
                      decoding="async"
                      className="aspect-[16/7] w-full object-cover"
                    />
                    {heroPhoto.caption && <figcaption className="sr-only">{heroPhoto.caption}</figcaption>}
                  </figure>
                ) : (
                  <div className="flex aspect-[16/7] w-full flex-col items-center justify-center gap-3 bg-ink/[0.04] text-ink-muted">
                    <ImageIcon className="h-9 w-9" strokeWidth={1.5} />
                    <span className="text-sm md:text-base">
                      Full-width original {displayName(e)} training photograph
                    </span>
                  </div>
                )}
                <a
                  href="#details"
                  aria-label="Read about the engagement"
                  className="absolute bottom-5 left-1/2 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full border border-rule bg-white text-ink shadow-soft transition-transform hover:translate-y-0.5"
                >
                  <ArrowDown className="h-5 w-5" />
                </a>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      <div id="details" className="container-edit scroll-mt-24 py-14 md:py-20">
        <article className="mx-auto max-w-4xl rounded-[28px] border border-rule bg-white px-6 py-10 shadow-soft md:px-12 md:py-14 dark:bg-white/5">
          {e.stats && e.stats.length > 0 && (
            <>
              <dl className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4">
                {e.stats.map((st) => (
                  <div key={st.label}>
                    <dt className="sr-only">{st.label}</dt>
                    <dd>
                      <span className="block font-display text-4xl font-extrabold tracking-tight text-accent">
                        {st.value}
                      </span>
                      <span className="mt-1 block text-[15px] text-ink-soft">{st.label}</span>
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-xs text-ink-muted">Participant numbers are reported attendance.</p>
              <hr className="mt-8 border-rule" />
            </>
          )}

          <section className="mt-8">
            <h2 className="font-display text-2xl font-bold tracking-tight text-ink md:text-3xl">
              {e.storyTitle ?? "About the engagement"}
            </h2>
            <div className="mt-5 space-y-4 text-[17px] leading-[1.75] text-ink-soft">
              {(e.story ?? e.body).map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </section>

          {(morePhotos.length > 0 || !e.published) && (
            <div className={`mt-10 grid gap-4 sm:grid-cols-2 ${morePhotos.length === 3 ? "lg:grid-cols-3" : ""}`}>
              {morePhotos.map((ph) => (
                <figure key={ph.src} className="overflow-hidden rounded-2xl border border-rule">
                  <img
                    src={ph.src}
                    alt={ph.alt}
                    width={ph.width}
                    height={ph.height}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  {ph.caption && (
                    <figcaption className="px-4 py-3 text-sm text-ink-muted">{ph.caption}</figcaption>
                  )}
                </figure>
              ))}
              {!e.published &&
                (e.photoSlots ?? ["Original photograph", "Original photograph"])
                  .slice(morePhotos.length, 2)
                  .map((label, i) => (
                    <div
                      key={i}
                      className="flex aspect-[4/3] flex-col items-center justify-center gap-3 rounded-2xl bg-ink/[0.04] text-ink-muted"
                    >
                      <ImageIcon className="h-7 w-7" strokeWidth={1.5} />
                      <span className="px-4 text-center text-sm">{label}</span>
                    </div>
                  ))}
            </div>
          )}

          {e.reflection && (
            <figure className="mt-10 rounded-2xl bg-accent/[0.06] px-6 py-6 md:px-8">
              <blockquote className="font-serif text-xl font-semibold italic leading-[1.4] text-accent md:text-2xl">
                &ldquo;{e.reflection}&rdquo;
              </blockquote>
              <figcaption className="mt-3 text-sm text-ink-muted">Ambesh Kumar Tiwari</figcaption>
            </figure>
          )}

          {e.sections?.map((sec) => (
            <section key={sec.title} className="mt-10">
              <h2 className="font-display text-2xl font-bold tracking-tight text-ink md:text-3xl">{sec.title}</h2>
              <div className="mt-5 space-y-4 text-[17px] leading-[1.75] text-ink-soft">
                {sec.paragraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </section>
          ))}

          {e.list && e.list.length > 0 && (
            <section className="mt-10">
              <h2 className="font-display text-2xl font-bold tracking-tight text-ink md:text-3xl">
                {e.listTitle}
              </h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {e.list.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 rounded-2xl border border-rule px-4 py-3 text-ink"
                  >
                    <MapPin className="h-4 w-4 shrink-0 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {e.signOff && (
            <p className="mt-10 font-serif text-xl italic text-ink md:text-2xl">{e.signOff}</p>
          )}

          <Link
            to="/training/$slug"
            params={{ slug: next.slug }}
            className="group mt-12 flex items-center justify-between gap-6 rounded-2xl bg-gradient-brand px-6 py-6 text-white shadow-glow transition-transform hover:-translate-y-0.5 md:px-8 md:py-7"
          >
            <span>
              <span className="block font-mono text-xs font-bold uppercase tracking-[0.18em] text-white/70">
                Continue exploring
              </span>
              <span className="mt-2 block font-display text-xl font-bold !text-white md:text-2xl">
                {next.cardTitle ?? displayName(next)}
              </span>
              <span className="mt-1 block text-[15px] text-white/80">{next.teaser ?? next.headline}</span>
            </span>
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/15 transition-transform group-hover:translate-x-1">
              <ArrowRight className="h-5 w-5" />
            </span>
          </Link>
        </article>

        <p className="mx-auto mt-8 max-w-4xl text-center text-sm text-ink-soft">
          Planning AI training for your organisation?{" "}
          <Link
            to="/contact"
            search={{ service: "training" }}
            className="font-semibold text-ink underline decoration-accent/40 underline-offset-4 hover:text-accent"
          >
            Request a training proposal
          </Link>
        </p>
      </div>
    </div>
  );
}
