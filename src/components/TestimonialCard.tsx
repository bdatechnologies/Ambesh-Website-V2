import { Link } from "@tanstack/react-router";
import { ArrowRight, Facebook, Globe, Instagram, Linkedin, Mail, Quote, Star, Youtube } from "lucide-react";
import type { ReactNode } from "react";
import type { Testimonial, TestimonialSource } from "@/lib/testimonials";

export const GoogleLogo = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden>
    <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8Z" />
    <path fill="#34A853" d="M12 24c3.2 0 6-1.1 7.9-2.9l-3.9-3c-1.1.7-2.5 1.2-4 1.2-3.1 0-5.7-2.1-6.6-4.9H1.4v3.1A12 12 0 0 0 12 24Z" />
    <path fill="#FBBC05" d="M5.4 14.4a7.2 7.2 0 0 1 0-4.600V6.700H1.400a12 12 0 0 0 0 10.800l4-3.100Z" />
    <path fill="#EA4335" d="M12 4.800c1.800 0 3.300.6 4.600 1.800l3.400-3.400A12 12 0 0 0 1.400 6.700l4 3.100C6.300 6.900 8.900 4.800 12 4.800Z" />
  </svg>
);

const XLogo = () => (
  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current text-ink" aria-hidden>
    <path d="M18.2 2.2h3.3l-7.2 8.3 8.500 11.300h-6.700l-5.200-6.800-6 6.800H1.600l7.700-8.800L1.200 2.200h6.800l4.700 6.200 5.500-6.200Zm-1.200 17.600h1.800L7.100 4.100H5.100L17 19.800Z" />
  </svg>
);

const SOURCES: Record<TestimonialSource, { label: string; icon: ReactNode }> = {
  google: { label: "Google", icon: <GoogleLogo /> },
  linkedin: { label: "LinkedIn", icon: <Linkedin className="h-4 w-4" style={{ color: "#0A66C2" }} /> },
  facebook: { label: "Facebook", icon: <Facebook className="h-4 w-4" style={{ color: "#1877F2" }} /> },
  x: { label: "X", icon: <XLogo /> },
  instagram: { label: "Instagram", icon: <Instagram className="h-4 w-4" style={{ color: "#E4405F" }} /> },
  youtube: { label: "YouTube", icon: <Youtube className="h-4 w-4" style={{ color: "#FF0000" }} /> },
  website: { label: "Website", icon: <Globe className="h-4 w-4 text-accent" /> },
  email: { label: "Email", icon: <Mail className="h-4 w-4 text-accent" /> },
};

/** Round logo of the platform the review came from, linking to the original when a URL is given. */
function SourceBadge({ source, url, className = "" }: { source: TestimonialSource; url?: string; className?: string }) {
  const meta = SOURCES[source];
  const badge = (
    <span
      title={`Review from ${meta.label}`}
      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white shadow-soft ring-1 ring-rule ${className}`}
    >
      <span className="sr-only">Review from {meta.label}</span>
      {meta.icon}
    </span>
  );
  return url ? (
    <a href={url} target="_blank" rel="noopener noreferrer" className="shrink-0 transition-transform hover:scale-105">
      {badge}
    </a>
  ) : (
    badge
  );
}


function initials(name: string) {
  const words = name.split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w));
  return words
    .slice(0, 2)
    .map((w) => w.charAt(0).toUpperCase())
    .join("");
}

export function TestimonialCard({
  t,
  className = "",
  variant = "default",
  dense = false,
}: {
  t: Testimonial;
  className?: string;
  variant?: "default" | "feature" | "compact";
  /** Smaller type and padding for the feature variant, for tight spaces. */
  dense?: boolean;
}) {
  const rating = t.rating ?? 5;
  const subtitle = [t.role, t.company, t.location].filter(Boolean).join(" · ");

  if (variant === "compact") {
    return (
      <figure
        className={`custom-theme-card-static flex h-full flex-col rounded-[20px] p-5 ${className}`}
      >
        <div className="flex h-8 items-center justify-between">
          <Quote className="h-5 w-5 fill-current text-accent" aria-hidden />
          {t.source && <SourceBadge source={t.source} url={t.sourceUrl} />}
        </div>
        <blockquote className="mt-3 flex-1 text-[13.5px] leading-[1.6] text-ink-soft">
          &ldquo;{t.quote}&rdquo;
        </blockquote>
        <figcaption className="mt-4 flex items-start gap-3 border-t border-rule pt-4">
          {t.avatar ? (
            <img
              src={t.avatar}
              alt={t.name}
              loading="lazy"
              className="h-10 w-10 shrink-0 rounded-full object-cover"
            />
          ) : (
            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-soft font-display text-sm font-bold text-accent"
              aria-hidden
            >
              {initials(t.name)}
            </div>
          )}
          <div className="min-w-0">
            <p className="text-sm font-semibold leading-snug text-ink">{t.name}</p>
            {t.role && <p className="mt-0.5 text-xs leading-snug text-ink-muted">{t.role}</p>}
            {t.logo ? (
              <img src={t.logo} alt={t.company ?? ""} loading="lazy" className="mt-2 h-6 w-auto max-w-[9rem] object-contain object-left" />
            ) : (
              t.company && <p className="mt-2 text-sm font-bold leading-snug text-ink">{t.company}</p>
            )}
          </div>
        </figcaption>
      </figure>
    );
  }

  if (variant === "feature") {
    return (
      <figure
        className={`flex flex-col rounded-[20px] border border-rule bg-white shadow-lift dark:bg-[var(--card,#111827)] ${dense ? "p-6" : "p-8 md:p-10"} ${className}`}
      >
        {t.context && (
          <p className="mb-6 font-mono text-[0.65rem] font-semibold uppercase tracking-[0.15em] text-ink-muted">
            {t.context}
          </p>
        )}
        <blockquote className="space-y-4">
          {t.quote.split("\n\n").map((para, i) => (
            <p
              key={i}
              className={
                i === 0
                  ? `font-display font-bold leading-snug tracking-tight text-ink ${dense ? "text-lg" : "text-xl md:text-2xl"}`
                  : "text-base leading-[1.7] text-ink-soft md:text-lg"
              }
            >
              &ldquo;{para}&rdquo;
            </p>
          ))}
        </blockquote>
        <figcaption className="mt-8 flex items-center gap-4">
          {t.avatar && (
            <img
              src={t.avatar}
              alt={t.name}
              loading="lazy"
              className="h-14 w-14 shrink-0 rounded-full object-cover"
            />
          )}
          <div>
            <p className="text-sm text-ink-muted">{t.name}</p>
            {subtitle && <p className="mt-0.5 text-sm font-medium leading-snug text-ink">{subtitle}</p>}
          </div>
        </figcaption>
        {t.cta && (
          <Link
            to={t.cta.href as string}
            className="group mt-6 inline-flex w-fit items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-accent"
          >
            {t.cta.label}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        )}
      </figure>
    );
  }

  return (
    <figure
      className={`custom-theme-card relative flex h-full flex-col rounded-[20px] p-6 md:p-7 ${className}`}
    >
      {t.source ? (
        <div className="absolute right-5 top-5">
          <SourceBadge source={t.source} url={t.sourceUrl} />
        </div>
      ) : (
        <Quote
          className="absolute right-6 top-6 h-8 w-8 text-accent/15 dark:text-white/15"
          aria-hidden
        />
      )}

      {t.context && (
        <p className="mb-4 pr-12 font-mono text-[0.65rem] font-semibold uppercase tracking-[0.15em] text-ink-muted">
          {t.context}
        </p>
      )}

      <div className="flex gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
        {Array.from({ length: rating }).map((_, i) => (
          <Star key={i} className="testimonial-star h-4 w-4 fill-current text-accent dark:text-white" />
        ))}
      </div>

      {t.highlight && (
        <p className="mt-4 w-fit rounded-full bg-accent-soft px-3 py-1 font-mono text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-accent">
          {t.highlight}
        </p>
      )}

      <blockquote className="mt-4 flex-1 space-y-3 text-[15px] leading-[1.7] text-ink-soft">
        {t.quote.split("\n\n").map((para, i) => (
          <p key={i}>&ldquo;{para}&rdquo;</p>
        ))}
      </blockquote>

      <figcaption className="mt-6 flex items-center gap-3 border-t border-rule pt-5">
        {t.avatar ? (
          <img
            src={t.avatar}
            alt={t.name}
            loading="lazy"
            className="h-11 w-11 shrink-0 rounded-full object-cover"
          />
        ) : (
          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent-soft font-display text-sm font-bold text-accent"
            aria-hidden
          >
            {initials(t.name)}
          </div>
        )}
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold leading-snug text-ink">{t.name}</p>
          {subtitle && <p className="text-xs leading-snug text-ink-muted">{subtitle}</p>}
        </div>
        {t.linkedin && (
          <a
            href={t.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${t.name} on LinkedIn`}
            className="shrink-0 text-ink-muted transition-colors hover:text-accent"
          >
            <Linkedin className="h-4 w-4" />
          </a>
        )}
      </figcaption>

      {t.cta && (
        <Link
          to={t.cta.href as string}
          className="group mt-5 inline-flex w-fit items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-accent"
        >
          {t.cta.label}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </figure>
  );
}
