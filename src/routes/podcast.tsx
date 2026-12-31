import { formSucceeded } from "@/lib/page-tracking";
import { getAttribution } from "@/lib/attribution";
import { submitLead } from "@/lib/lead";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Play, Star, User } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { buildMeta, jsonLd, breadcrumbSchema, SITE_URL, DEFAULT_OG_IMAGE } from "@/lib/seo";
import { GridVignetteBackground } from "@/components/ui/vignette-grid-background";
import { usePageContent } from "@/hooks/use-page-content";
import { getPageContent } from "@/lib/supabase";
import { EXACT_DEFAULT_PODCAST_CONTENT } from "@/lib/cms-defaults";
import { RichHeading } from "@/components/RichHeading";
import { GridPulse } from "@/components/GridPulse";

export const Route = createFileRoute("/podcast")({
  loader: async () => {
    return await getPageContent("podcast");
  },
  head: () => {
    const m = buildMeta({
      path: "/podcast",
      title: "Inspire with Ambesh - The Ambesh Kumar Tiwari Show Podcast",
      description:
        "Conversations with founders, operators and builders about ambition, decisions, setbacks, and what it takes to build something real. Hosted by Ambesh Kumar Tiwari.",
      keywords:
        "Ambesh Kumar Tiwari Show podcast, Inspire with Ambesh, AI podcast India, founder podcast India, business podcast India",
    });
    return {
      ...m,
      scripts: [
        jsonLd({
          "@context": "https://schema.org",
          "@type": "PodcastSeries",
          name: "Inspire with Ambesh",
          alternateName: "The Ambesh Kumar Tiwari Show",
          url: `${SITE_URL}/podcast`,
          image: DEFAULT_OG_IMAGE,
          inLanguage: "en",
          description:
            "Conversations with founders, operators and builders. No predictions. No hot takes. Just field notes from people doing the work.",
          author: { "@type": "Person", name: "Ambesh Kumar Tiwari", url: SITE_URL },
        }),
        jsonLd(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Podcast", path: "/podcast" },
          ]),
        ),
      ],
    };
  },
  component: PodcastPage,
});

function useResponsiveBarCount() {
  const [count, setCount] = useState(60);
  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      setCount(w < 480 ? 30 : w < 768 ? 42 : w < 1024 ? 50 : 60);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return count;
}

function Waveform() {
  const barCount = useResponsiveBarCount();
  const bars = Array.from({ length: barCount }, (_, i) => {
    const h = 30 + Math.sin(i * 0.45) * 25 + Math.random() * 30;
    const dur = 0.9 + Math.sin(i * 0.7) * 0.35 + Math.random() * 0.3;
    return { h, dur };
  });
  return (
    <div className="flex h-14 w-full items-center justify-between overflow-hidden sm:h-20 md:h-32">
      {bars.map((b, i) => (
        <div
          key={i}
          className="eq-bar w-1 flex-none rounded-full bg-gradient-brand sm:w-1.5"
          style={{
            height: `${b.h}%`,
            animationDelay: `${i * 45}ms`,
            animationDuration: `${b.dur}s`,
          }}
        />
      ))}
    </div>
  );
}

function PodcastPage() {
  const loaderData = Route.useLoaderData();
  const cms = usePageContent("podcast", EXACT_DEFAULT_PODCAST_CONTENT, loaderData);

  // Where to listen. Until direct links are added in the admin, every platform opens the
  // Podlink hub for the show, which lists all of them.
  const HUB = "https://pod.link/1494207196";
  const platformLinks = [
    { name: "Spotify", logo: "/logos/platforms/spotify.svg", href: cms.platforms.spotify_url !== "#" ? cms.platforms.spotify_url : HUB },
    { name: "Apple Podcasts", logo: "/logos/platforms/apple-podcasts.svg", href: cms.platforms.apple_url !== "#" ? cms.platforms.apple_url : HUB },
    { name: "YouTube", logo: "/logos/platforms/youtube.svg", href: cms.platforms.youtube_url !== "#" ? cms.platforms.youtube_url : "https://www.youtube.com/@ambeshtiwari" },
    { name: "Amazon Music", logo: "/logos/platforms/amazon-music.svg", href: HUB },
    { name: "JioSaavn", logo: "/logos/platforms/jiosaavn.png", href: cms.platforms.jiosaavn_url !== "#" ? cms.platforms.jiosaavn_url : HUB },
  ];

  // Featured episodes: real YouTube videos. Each uses a saved copy of its thumbnail and falls
  // back to YouTube's hqdefault.jpg if that file is ever missing. Keep blurbs to 15 to 20 words.
  const episodesList = [
    {
      id: "hPnmkcJMDpE",
      title: "Master your money mindset",
      guest: "Shankar K, SEBI Registered RIA",
      blurb:
        "Explore how your relationship with money shapes your wealth, decisions and financial freedom.",
      image: "/podcast/episodes/inspire-podcast-money-mindset.jpg",
    },
    {
      id: "6UYBVH2toT4",
      title: "Don't follow your passion blindly",
      guest: "Amitabh Tiwari, aka Political Baaba",
      blurb:
        "Rethink conventional career advice and discover why following your passion isn't always the best path.",
      image: "/podcast/episodes/inspire-podcast-dont-follow-your-passion.jpg",
    },
    {
      id: "eKMpZpd7o0Y",
      title: "When life gives you lemons, make a lemonade",
      guest: "Rishi Tanna, Known Industry expert",
      blurb:
        "Discover how setbacks can become opportunities and why resilience matters.",
      image: "/podcast/episodes/inspire-podcast-lemons-to-lemonade.jpg",
    },
  ].map((e) => ({ ...e, link: `https://www.youtube.com/watch?v=${e.id}` }));

  // Stops a double click sending the request twice.
  const sending = useRef(false);

  async function onUpdatesSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending.current) return;
    sending.current = true;
    const email = (new FormData(e.currentTarget).get("email") as string) || "";
    formSucceeded("podcast_updates");

    try {
      await submitLead({
        data: {
          name: email.split("@")[0] || "Podcast listener",
          email,
          serviceLabel: "Podcast updates signup",
          pageUrl: window.location.href,
          attribution: getAttribution(),
        },
      });
    } catch (error) {
      console.warn("Podcast signup was not sent:", error);
    }
    sending.current = false;

    window.location.href = `mailto:hello@ambesh.com?subject=Subscribe%20to%20podcast%20updates&body=Subscribe%20${encodeURIComponent(email)}`;
  }

  return (
    <>
      {/* HERO */}
      <section className="hero-tint relative isolate overflow-hidden premium-canvas bg-premium-side-gradient">
        <div className="home-grid-light pointer-events-none absolute inset-0" aria-hidden />
        <GridVignetteBackground
          className="hidden dark:block opacity-40"
          x={50}
          y={50}
          intensity={100}
          size={48}
          horizontalVignetteSize={80}
          verticalVignetteSize={60}
        />
        <div className="container-edit relative pt-10 pb-16 md:pt-14 md:pb-20">
          <div className="grid items-center gap-16 md:grid-cols-12 md:gap-16">
            <div className="md:col-span-7">
              <Reveal eager>
                <p className="eyebrow eyebrow-blue inline-flex">The podcast</p>
              </Reveal>
              <Reveal delay={100} eager>
                <h1 className="mt-6 font-display text-5xl font-extrabold leading-[1.05] tracking-[-0.03em] text-ink sm:text-6xl lg:text-7xl">
                  Inspire with
                  <br />
                  <span className="font-serif font-semibold italic text-gradient-brand">Ambesh.</span>
                </h1>
              </Reveal>
              <Reveal delay={250} eager>
                <p className="mt-6 max-w-xl text-xl font-bold leading-snug text-ink md:text-2xl">
                  Every life has a story. Every story has something to teach us.
                </p>
                <p className="mt-5 max-w-xl text-base leading-[1.7] text-ink-soft md:text-lg">
                  Conversations with people who dared to dream, took chances, faced failures and
                  created their own paths. Through their journeys, I hope you discover something that
                  changes yours.
                </p>
              </Reveal>
              <Reveal delay={400} eager className="mt-8">
                <a
                  href="#episodes"
                  className="btn-premium inline-flex h-14 items-center gap-2 rounded-full px-8 text-base font-semibold"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Explore conversations <ArrowRight className="h-4 w-4" />
                  </span>
                </a>
              </Reveal>
            </div>
            <Reveal delay={200} eager className="md:col-span-5">
              <div className="overflow-hidden rounded-3xl bg-[#0f4388] text-center text-white shadow-lift">
                <img
                  src="/podcast/inspire-with-ambesh-tiwari-podcast-cover.jpg"
                  alt="Inspire with Ambesh podcast cover art"
                  className="aspect-square w-full object-cover"
                />
              </div>
              <div className="mt-6">
                <Waveform />
              </div>
            </Reveal>
          </div>

        </div>
      </section>

      {/* LISTEN ON (same band style as the Book page's "Featured in") */}
      <section className="relative bg-canvas py-6">
        <div className="container-edit">
          <Reveal eager>
            <p className="text-center text-xs uppercase tracking-widest text-ink-muted">Listen on</p>
          </Reveal>
          <Reveal delay={150}>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 md:gap-x-12">
              {platformLinks.map((p) => (
                <a
                  key={p.name}
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-ink-soft transition-colors hover:text-ink"
                >
                  <img src={p.logo} alt="" className="h-5 w-5 shrink-0 rounded-[4px] object-contain" />
                  {p.name}
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* FEATURED EPISODES */}
      <section id="episodes" className="relative isolate overflow-hidden bg-canvas">
        <div className="container-edit relative py-16">
          <Reveal>
            <p className="eyebrow flex items-center gap-2">
              <Star className="h-3.5 w-3.5" /> {cms.featured.eyebrow}
            </p>
            <h2 className="mt-4 max-w-3xl text-3xl font-extrabold leading-[1.05] tracking-tighter sm:text-4xl md:text-6xl text-ink">
              <RichHeading text={cms.featured.heading} />
            </h2>
            <p className="mt-6 max-w-2xl text-lg text-ink-muted">
              {cms.featured.subheading}
            </p>
          </Reveal>
          <div className="mt-12 grid gap-5 md:mt-16 md:grid-cols-3">
            {episodesList.map((e) => (
              <Reveal key={e.title} delay={80}>
                <a
                  href={e.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="custom-theme-card group flex h-full flex-col rounded-3xl p-6"
                >
                  <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-ink/10">
                    <img
                      src={e.image}
                      alt={`${e.title}, with ${e.guest}`}
                      loading="lazy"
                      onError={(ev) => {
                        const img = ev.currentTarget;
                        const fallback = `https://i.ytimg.com/vi/${e.id}/hqdefault.jpg`;
                        if (img.src !== fallback) img.src = fallback;
                      }}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute inset-0 flex items-center justify-center bg-black/15 transition-colors group-hover:bg-black/25">
                      <span className="grid h-14 w-14 place-items-center rounded-full bg-white/95 shadow-lift">
                        <Play className="ml-0.5 h-6 w-6 fill-[#e62117] text-[#e62117]" />
                      </span>
                    </span>
                  </div>
                  <h3 className="mt-6 text-xl font-bold leading-snug tracking-tight transition-colors group-hover:text-violet text-ink">
                    {e.title}
                  </h3>
                  <p className="mt-2 text-sm font-semibold text-ink">With {e.guest}</p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">{e.blurb}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-violet">
                    Watch on YouTube
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
          <Reveal delay={250} className="mt-12">
            <a
              href="https://www.youtube.com/@ambeshtiwari"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-base font-semibold text-ink hover:text-violet transition-colors"
            >
              Explore all episodes
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>
      </section>

      {/* THE PURPOSE BEHIND THE PODCAST (same design as the original host section) */}
      <section className="relative isolate overflow-hidden">
        <div className="home-grid-light pointer-events-none absolute inset-0" aria-hidden />
        <GridVignetteBackground
          className="hidden dark:block opacity-40"
          x={50}
          y={50}
          intensity={100}
          size={48}
          horizontalVignetteSize={80}
          verticalVignetteSize={60}
        />
        <div className="container-edit relative py-16">
          <div className="grid gap-12 md:grid-cols-12 md:items-center">
            <Reveal className="md:col-span-5">
              <div className="relative aspect-square w-full overflow-hidden rounded-3xl shadow-glow">
                <img
                  src="/podcast/ambesh-kumar-tiwari-inspire-podcast-host.jpg"
                  alt="Ambesh Kumar Tiwari recording an episode of Inspire with Ambesh"
                  loading="lazy"
                  className="h-full w-full object-cover object-[50%_20%] transition-transform duration-700 hover:scale-105"
                />
              </div>
            </Reveal>
            <Reveal delay={120} className="md:col-span-7">
              <p className="eyebrow flex items-center gap-2">
                <User className="h-3.5 w-3.5" /> The purpose behind the podcast
              </p>
              <h2 className="mt-4 text-3xl font-extrabold leading-[1.05] tracking-tighter sm:text-4xl md:text-5xl text-ink">
                Some lessons can&rsquo;t be found in <span className="text-gradient-brand">books.</span>
              </h2>
              <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink-muted">
                <p>
                  Some of the most valuable things I&rsquo;ve learned in life have come from listening
                  to other people&rsquo;s experiences.
                </p>
                <p>
                  I started Inspire with Ambesh to share those moments of discovery with others.
                </p>
                <p>
                  If a conversation can give someone the courage to start, the strength to continue or
                  the confidence to dream a little bigger, then this podcast has served its purpose.
                </p>
              </div>
              <Link
                to="/about"
                className="group mt-8 inline-flex items-center gap-2 text-base font-semibold text-ink hover:text-violet transition-colors"
              >
                {cms.host.btn_text}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="relative isolate overflow-hidden py-16">
        <div className="container-edit relative">
          <Reveal className="relative overflow-hidden rounded-3xl border border-rule bg-canvas p-8 md:p-16">
            <div className="absolute inset-0 tex-dots-soft opacity-60" aria-hidden />
            <div className="relative grid gap-10 md:grid-cols-2 md:items-center">
              <div>
                <p className="eyebrow eyebrow-indigo inline-flex">Stay inspired</p>
                <h3 className="mt-4 text-3xl font-extrabold leading-tight tracking-tighter sm:text-4xl md:text-5xl text-ink">
                  A little inspiration{" "}
                  <span className="font-serif font-semibold italic text-gradient-brand">
                    goes a long way.
                  </span>
                </h3>
                <p className="mt-4 text-ink-muted leading-relaxed">
                  New conversations, thoughtful perspectives and lessons worth carrying into your own
                  journey.
                </p>
              </div>
              <form method="post"
                data-form-id="podcast_updates"
                onSubmit={onUpdatesSubmit}
                className="flex flex-col gap-3"
              >
                <input
                  type="email"
                  name="email"
                  required
                  placeholder={cms.newsletter.email_placeholder}
                  className="h-14 w-full rounded-full border border-rule bg-canvas px-6 text-ink placeholder:text-ink-muted/60 focus:border-violet focus:outline-none"
                />
                <button
                  type="submit"
                  className="btn-premium inline-flex h-14 w-full items-center justify-center gap-2 rounded-full px-7 text-base font-semibold text-white"
                >
                  Keep me inspired <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            </div>
          </Reveal>
        </div>
      </section>

      {/* BE MY GUEST (dark band with a white card, like the Ventures call-to-action) */}
      <section className="relative isolate overflow-hidden bg-[oklch(0.18_0.04_260)] py-16 md:py-28 lg:py-36">
        <div className="dark pointer-events-none absolute inset-0" aria-hidden>
          <GridVignetteBackground
            className="opacity-50"
            x={50}
            y={50}
            intensity={100}
            size={48}
            horizontalVignetteSize={80}
            verticalVignetteSize={60}
          />
          <GridPulse />
        </div>
        <div
          className="pointer-events-none absolute -top-40 left-1/2 h-[40rem] w-[40rem] -translate-x-1/2 rounded-full opacity-30 blur-3xl"
          style={{ background: "var(--accent)" }}
          aria-hidden
        />
        <div className="container-edit relative">
          <Reveal>
            <div className="rounded-[28px] border border-accent/25 bg-white px-6 py-12 text-center shadow-soft md:px-14 md:py-16">
              <p className="eyebrow eyebrow-indigo inline-flex">Be my guest</p>
              <h2 className="mx-auto mt-5 max-w-3xl font-display text-3xl font-extrabold leading-[1.1] tracking-tight !text-[#0e1626] md:text-5xl">
                Your story could inspire{" "}
                <span className="font-serif font-semibold italic text-[#2e4399]">
                  someone&rsquo;s next chapter.
                </span>
              </h2>
              <div className="mx-auto mt-6 max-w-2xl space-y-4 text-base leading-[1.7] text-[#475066] md:text-lg">
                <p>
                  You don&rsquo;t need an extraordinary life to have an extraordinary story.
                  Sometimes, the experiences we take for granted are exactly what someone else needs
                  to hear.
                </p>
                <p className="font-semibold text-[#0e1626]">I&rsquo;d love to listen to yours.</p>
              </div>
              <Link
                to="/contact"
                search={{ type: "podcast" }}
                className="btn-premium mt-9 inline-flex h-14 items-center justify-center gap-2 rounded-full px-8 text-base font-semibold text-white"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Share your story <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
