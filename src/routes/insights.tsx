import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo, type FormEvent, useRef } from "react";
import { Reveal } from "@/components/Reveal";
import { buildMeta, jsonLd, breadcrumbSchema } from "@/lib/seo";
import {
  BookOpen,
  Search,
  Calendar,
  Clock,
  ArrowRight,
  Mail,
  Sparkles,
  Workflow,
  Rocket,
  Lightbulb,
  type LucideIcon,
} from "lucide-react";
import { GridVignetteBackground } from "@/components/ui/vignette-grid-background";
import { usePageContent } from "@/hooks/use-page-content";
import { getPageContent } from "@/lib/supabase";
import { EXACT_DEFAULT_INSIGHTS_CONTENT } from "@/lib/cms-defaults";
import { RichHeading } from "@/components/RichHeading";
import { submitLeadToGHL } from "@/lib/ghl";
import { getAttribution } from "@/lib/attribution";
import { trackEvent } from "@/lib/analytics";
import { formSucceeded } from "@/lib/page-tracking";
import { adsassistLead } from "@/lib/adsassist";

export const Route = createFileRoute("/insights")({
  loader: async () => {
    return await getPageContent("insights");
  },
  head: () => {
    const m = buildMeta({
      path: "/insights",
      title: "Insights & Articles | Ambesh Kumar Tiwari",
      description:
        "Essays and case guides on delegation, operational design, workflow automation, and practical AI adoption for founder-led businesses.",
      keywords:
        "business systems blog, business scaling articles, founder dependency, SOP workflows, corporate AI adoption",
    });
    return {
      ...m,
      scripts: [
        jsonLd(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Insights", path: "/insights" },
          ]),
        ),
      ],
    };
  },
  component: InsightsPage,
});

const categories = [
  "All",
  "Artificial Intelligence",
  "Automation",
  "Entrepreneurship",
  "Perspectives",
] as const;
type Category = (typeof categories)[number];
type ArticleCategory = Exclude<Category, "All">;

// Older CMS entries may still use the previous category names.
const LEGACY_CATEGORIES: Record<string, ArticleCategory> = {
  Systems: "Automation",
  "AI & Tech": "Artificial Intelligence",
  Strategy: "Entrepreneurship",
};

function toCategory(value: string | undefined, fallback: ArticleCategory): ArticleCategory {
  if (!value) return fallback;
  if ((categories as readonly string[]).includes(value) && value !== "All") return value as ArticleCategory;
  return LEGACY_CATEGORIES[value] ?? fallback;
}

// Coded cover art per category, so cards have visual weight without stock photos.
const COVERS: Record<ArticleCategory, { icon: LucideIcon; from: string; to: string }> = {
  "Artificial Intelligence": { icon: Sparkles, from: "#3b4fd8", to: "#1b2470" },
  Automation: { icon: Workflow, from: "#0f8a7e", to: "#0b4a45" },
  Entrepreneurship: { icon: Rocket, from: "#d2631f", to: "#7a2c0d" },
  Perspectives: { icon: Lightbulb, from: "#7c4ddb", to: "#3d1f80" },
};

function ArticleCover({ category, featured = false }: { category: ArticleCategory; featured?: boolean }) {
  const { icon: Icon, from, to } = COVERS[category];
  return (
    <div
      aria-hidden
      className={`relative overflow-hidden ${featured ? "h-56 sm:h-64 lg:h-full lg:min-h-[22rem]" : "aspect-[16/9]"}`}
      style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
    >
      <div
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: featured ? "36px 36px" : "28px 28px",
        }}
      />
      <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/15 blur-2xl" />
      <Icon
        className={`absolute text-white/15 ${featured ? "-bottom-8 -right-6 h-56 w-56" : "-bottom-6 -right-4 h-36 w-36"}`}
        strokeWidth={1.25}
      />
      <span
        className={`absolute left-5 top-5 grid place-items-center rounded-2xl bg-white/15 text-white ring-1 ring-white/25 backdrop-blur-sm ${featured ? "h-14 w-14" : "h-11 w-11"}`}
      >
        <Icon className={featured ? "h-7 w-7" : "h-5 w-5"} />
      </span>
      <span className="absolute bottom-5 left-5 rounded-full bg-white/90 px-3 py-1 font-mono text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-ink">
        {category}
      </span>
    </div>
  );
}

function ArticleMeta({ date, readTime }: { date: string; readTime: string }) {
  return (
    <div className="flex items-center gap-3 text-xs text-ink-muted">
      <span className="flex items-center gap-1">
        <Calendar className="h-3.5 w-3.5" />
        {date}
      </span>
      <span className="flex items-center gap-1">
        <Clock className="h-3.5 w-3.5" />
        {readTime}
      </span>
    </div>
  );
}

interface Article {
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: ArticleCategory;
  slug: string;
}

function InsightsPage() {
  const loaderData = Route.useLoaderData();
  const content = usePageContent("insights", EXACT_DEFAULT_INSIGHTS_CONTENT, loaderData);

  const hero = content.hero || EXACT_DEFAULT_INSIGHTS_CONTENT.hero;
  const articlesSec = content.articles || EXACT_DEFAULT_INSIGHTS_CONTENT.articles;
  const newsletter = content.newsletter || EXACT_DEFAULT_INSIGHTS_CONTENT.newsletter;

  const [selectedCategory, setSelectedCategory] = useState<Category>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const articleList = useMemo<Article[]>(() => {
    return [
      {
        title: articlesSec.art1_title || "Why Your Business is Stuck: The Founder Dependency Trap",
        excerpt:
          articlesSec.art1_excerpt ||
          "If every decision, client issue, and operational query flows through you, you haven't built a company - you've built a high-paying job. Here is how to step out of the loop.",
        date: articlesSec.art1_date || "July 12, 2026",
        readTime: articlesSec.art1_read_time || "6 min read",
        category: toCategory(articlesSec.art1_category, "Entrepreneurship"),
        slug: articlesSec.art1_slug || "founder-dependency-trap",
      },
      {
        title:
          articlesSec.art2_title ||
          "Pragmatic AI: When to Use LLMs (And When to Avoid Them)",
        excerpt:
          articlesSec.art2_excerpt ||
          "Most corporate AI implementations fail because leaders attempt to automate complex reasoning before stabilizing basic workflows. Let's look at the real opportunity.",
        date: articlesSec.art2_date || "June 28, 2026",
        readTime: articlesSec.art2_read_time || "8 min read",
        category: toCategory(articlesSec.art2_category, "Artificial Intelligence"),
        slug: articlesSec.art2_slug || "pragmatic-ai-use-cases",
      },
      {
        title:
          articlesSec.art3_title ||
          "The 90-Day Strategy Sprint: Aligning Team Workflows",
        excerpt:
          articlesSec.art3_excerpt ||
          "How to translate long-term goals into clear, department-level weekly actions that teams can execute autonomously without constant leadership check-ins.",
        date: articlesSec.art3_date || "May 15, 2026",
        readTime: articlesSec.art3_read_time || "5 min read",
        category: toCategory(articlesSec.art3_category, "Perspectives"),
        slug: articlesSec.art3_slug || "90-day-strategy-sprint",
      },
      {
        title:
          articlesSec.art4_title ||
          "SOPs That Sell: Writing Workflows Your Team Will Actually Use",
        excerpt:
          articlesSec.art4_excerpt ||
          "SOPs languish in shared drives because they are written like compliance manuals. Here is a framework for creating action-oriented guides that drive consistency.",
        date: articlesSec.art4_date || "April 02, 2026",
        readTime: articlesSec.art4_read_time || "7 min read",
        category: toCategory(articlesSec.art4_category, "Automation"),
        slug: articlesSec.art4_slug || "writing-useful-sops",
      },
    ];
  }, [articlesSec]);

  const filteredArticles = useMemo(() => {
    return articleList.filter((article) => {
      const matchesCategory = selectedCategory === "All" || article.category === selectedCategory;
      const matchesSearch =
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [articleList, selectedCategory, searchQuery]);

  // Stops a double click sending the request, and counting it, twice.
  const sending = useRef(false);

  async function onNewsletterSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending.current) return;
    sending.current = true;
    const email = (new FormData(e.currentTarget).get("email") as string) || "";

    try {
      if (typeof submitLeadToGHL === "function") {
        const result = await submitLeadToGHL({
          data: {
            name: email.split("@")[0] || "Insights Reader",
            email,
            serviceLabel: "Newsletter - Private Letter Signup",
            pageUrl: typeof window !== "undefined" ? window.location.href : "",
            attribution: getAttribution(),
          },
        });
        if (result?.success) {
          formSucceeded("newsletter_insights");
          adsassistLead({ email });
          trackEvent("newsletter_subscribe", { form_id: "newsletter_insights" });
        } else {
          trackEvent("form_error", { form_id: "newsletter_insights" });
        }
      }
    } catch (error) {
      console.warn("GHL sync notice:", error);
    }
    sending.current = false;

    setSubscribed(true);
    const recipient = newsletter.recipient_email || "hello@ambesh.com";
    window.location.href = `mailto:${recipient}?subject=Subscribe%20to%20Private%20Letter&body=Please%20add%20${encodeURIComponent(email)}%20to%20the%20newsletter%20list.`;
  }

  return (
    <>
      <section className="hero-tint relative isolate overflow-hidden bg-premium-side-gradient py-14 md:py-24 lg:py-32">
        <GridVignetteBackground
          className="hidden dark:block opacity-40"
          x={50}
          y={50}
          intensity={100}
          size={48}
          horizontalVignetteSize={80}
          verticalVignetteSize={60}
        />
        <div className="home-grid-light pointer-events-none absolute inset-0" aria-hidden />
        <div className="container-edit relative">
          <Reveal>
            <p className="eyebrow flex items-center gap-2">
              <BookOpen className="h-3.5 w-3.5" /> {hero.eyebrow}
            </p>
            <h1 className="mt-5 max-w-3xl font-display text-[2.4rem] font-extrabold leading-[1.05] tracking-[-0.03em] text-ink sm:text-5xl md:text-6xl">
              <RichHeading
                text={hero.heading}
                defaultContent={
                  <>
                    A Curious Mind.
                    <br />
                    <span className="font-serif italic font-medium text-gradient-brand animate-gradient">
                      A World of Possibilities.
                    </span>
                  </>
                }
              />
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-[1.6] text-ink-soft">
              {hero.description}
            </p>
          </Reveal>

          {/* Search and Filters */}
          <Reveal delay={150}>
            <div className="mt-12 flex flex-col gap-5 md:flex-row md:items-center md:justify-between border-b border-rule pb-8">
              {/* Category Buttons */}
              <div className="flex flex-wrap gap-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all ${
                      selectedCategory === cat
                        ? "bg-gradient-brand text-canvas shadow-lift"
                        : "border border-rule bg-canvas text-ink-soft hover:bg-sand"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Search Bar */}
              <div className="relative w-full max-w-sm">
                <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-ink-muted" />
                <input
                  type="text"
                  placeholder={hero.search_placeholder || "Search articles..."}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-full border border-rule bg-canvas py-2 pl-9 pr-4 text-xs text-ink outline-none focus:border-ink/30 focus:bg-canvas transition-colors"
                />
              </div>
            </div>
          </Reveal>

          {filteredArticles.length > 0 ? (
            <div className="insights-card-grid mt-12 space-y-6">
              {/* Featured article */}
              <Reveal>
                <article className="custom-theme-card group grid overflow-hidden rounded-2xl lg:grid-cols-[1.05fr_1fr]">
                  <ArticleCover category={filteredArticles[0].category} featured />
                  <div className="flex flex-col justify-between p-7 md:p-10">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="eyebrow eyebrow-indigo">Featured</span>
                        <ArticleMeta date={filteredArticles[0].date} readTime={filteredArticles[0].readTime} />
                      </div>
                      <h2 className="mt-6 font-display text-[1.75rem] font-extrabold leading-[1.15] tracking-[-0.03em] text-ink transition-colors group-hover:text-accent md:text-4xl">
                        {filteredArticles[0].title}
                      </h2>
                      <p className="mt-5 text-base leading-[1.7] text-ink-soft md:text-lg">
                        {filteredArticles[0].excerpt}
                      </p>
                    </div>
                    <div className="mt-8 border-t border-rule pt-5">
                      <span className="inline-flex items-center gap-1 text-sm font-semibold text-ink transition-colors group-hover:text-accent">
                        Read essay{" "}
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
                </article>
              </Reveal>

              {/* Remaining articles */}
              {filteredArticles.length > 1 && (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {filteredArticles.slice(1).map((article, i) => (
                    <Reveal key={article.slug} delay={80 * (i + 1)}>
                      <article className="custom-theme-card group flex h-full flex-col overflow-hidden rounded-2xl">
                        <ArticleCover category={article.category} />
                        <div className="flex flex-1 flex-col justify-between p-6">
                          <div>
                            <ArticleMeta date={article.date} readTime={article.readTime} />
                            <h3 className="mt-4 font-display text-xl font-extrabold leading-[1.25] tracking-[-0.025em] text-ink transition-colors group-hover:text-accent">
                              {article.title}
                            </h3>
                            <p className="mt-3 line-clamp-3 text-[15px] leading-[1.65] text-ink-soft">
                              {article.excerpt}
                            </p>
                          </div>
                          <div className="mt-6 border-t border-rule pt-4">
                            <span className="inline-flex items-center gap-1 text-sm font-semibold text-ink transition-colors group-hover:text-accent">
                              Read essay{" "}
                              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                            </span>
                          </div>
                        </div>
                      </article>
                    </Reveal>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <Reveal>
              <div className="mt-12 rounded-2xl border border-dashed border-rule custom-theme-card-static py-16 text-center">
                <p className="text-sm text-ink-muted">No articles found matching your criteria.</p>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* Newsletter signup banner */}
      <section className="relative bg-canvas pb-16 pt-4 md:pb-24">
        <div className="container-edit">
          <Reveal>
            <div className="bg-ink relative isolate overflow-hidden rounded-[28px] px-6 py-12 text-center shadow-lift md:px-12 md:py-16">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07]"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(255,255,255,0.9) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.9) 1px, transparent 1px)",
                  backgroundSize: "44px 44px",
                }}
              />
              <div
                aria-hidden
                className="pointer-events-none absolute -top-32 left-1/2 -z-10 h-72 w-[36rem] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
                style={{ background: "var(--accent)" }}
              />
              <p className="flex items-center justify-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#a5b4fc]">
                <Mail className="h-3.5 w-3.5" aria-hidden /> {newsletter.eyebrow}
              </p>
              <h2 className="mx-auto mt-5 max-w-2xl font-display text-3xl font-extrabold leading-[1.15] tracking-[-0.03em] !text-white sm:text-4xl md:text-5xl">
                <RichHeading
                  text={newsletter.heading}
                  defaultContent={
                    <>
                      The World Is Changing.
                      <br />
                      <span className="font-serif italic font-medium text-gradient-brand">
                        Never Stop Learning.
                      </span>
                    </>
                  }
                />
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-base leading-[1.7] text-white/75 md:text-lg">
                {newsletter.description}
              </p>
              {subscribed ? (
                <p
                  role="status"
                  className="mx-auto mt-8 w-fit rounded-full border border-emerald-400/30 bg-emerald-400/10 px-6 py-3 text-sm font-semibold text-emerald-300"
                >
                  Thank you for subscribing! Check your inbox soon.
                </p>
              ) : (
                <form method="post"
                  data-form-id="newsletter_insights" data-adsassist-manual
                  onSubmit={onNewsletterSubmit}
                  className="mx-auto mt-8 flex max-w-lg flex-col gap-3 sm:flex-row"
                >
                  <label className="sr-only" htmlFor="insights-newsletter-email">
                    Email address
                  </label>
                  <input
                    id="insights-newsletter-email"
                    type="email"
                    name="email"
                    required
                    autoComplete="email"
                    placeholder={newsletter.email_placeholder || "Your email address"}
                    className="h-12 w-full shrink-0 rounded-full sm:flex-1 border border-white/15 bg-white/10 px-5 text-sm text-white outline-none transition-colors placeholder:text-white/55 focus:border-white/40 focus:bg-white/15"
                  />
                  <button
                    type="submit"
                    className="btn-premium group inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold"
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      {newsletter.btn_text}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </button>
                </form>
              )}
              <p className="mt-4 text-sm text-white/60">{newsletter.disclaimer}</p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
