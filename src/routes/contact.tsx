import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowRight,
  Plus,
  Minus,
  Mail,
  MessageCircle,
  CheckCircle2,
  X,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { buildMeta, jsonLd, breadcrumbSchema, faqSchema, SITE_URL } from "@/lib/seo";
import { whatsappUrl, WA_MESSAGES } from "@/lib/wa";
import { submitLeadToGHL } from "@/lib/ghl";
import { getAttribution } from "@/lib/attribution";
import { trackEvent } from "@/lib/analytics";
import { formSucceeded } from "@/lib/page-tracking";
import { adsassistLead } from "@/lib/adsassist";
import { usePageContent } from "@/hooks/use-page-content";
import { getPageContent } from "@/lib/supabase";
import { EXACT_DEFAULT_CONTACT_CONTENT } from "@/lib/cms-defaults";
import { RichHeading } from "@/components/RichHeading";

// Shown on the page and sent to Google as FAQ structured data.
export const faqs = [
  {
    q: "Can I invite Ambesh for a corporate AI workshop?",
    a: "Yes. Share your audience profile, learning objectives and preferred dates through the enquiry form.",
  },
  {
    q: "Is Ambesh available for keynote speaking?",
    a: "Yes. Ambesh speaks at conferences, leadership meetings and industry events on practical AI adoption. Share the event, audience and date through the enquiry form to check availability.",
  },
  {
    q: "Can you help my organisation implement AI?",
    a: "Yes. Together with his team at BDA Technologies, Ambesh helps organisations turn AI opportunities into practical solutions, from identifying the right use cases to building and rolling them out.",
  },
  {
    q: "Can I book a personal consultation?",
    a: "Yes. Choose AI Strategy & Advisory in the enquiry form and share a little context about what you are working on. You will hear back with available times.",
  },
  {
    q: "Are you open to international engagements?",
    a: "Yes. Ambesh has delivered training and sessions across India, the UAE and Africa, and works both in person and virtually.",
  },
];

export const Route = createFileRoute("/contact")({
  loader: async () => {
    return await getPageContent("contact");
  },
  head: () => {
    const m = buildMeta({
      path: "/contact",
      title: "Book a Practical AI Workshop - Contact Ambesh Kumar Tiwari",
      description:
        "Free 30-minute discovery. No pitch deck. Just a practical diagnosis of where AI fits in your team's workflow and what should happen next. 24-hour response.",
      keywords:
        "book AI training workshop, hire AI trainer India, contact Ambesh Kumar Tiwari, corporate AI training booking, AI workflow strategy",
    });
    return {
      ...m,
      scripts: [
        jsonLd({
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Contact Ambesh Kumar Tiwari",
          url: `${SITE_URL}/contact`,
          mainEntity: {
            "@type": "Person",
            name: "Ambesh Kumar Tiwari",
            email: "hello@ambesh.com",
            contactPoint: {
              "@type": "ContactPoint",
              contactType: "Booking and enquiries",
              email: "hello@ambesh.com",
              telephone: "+91-8929465115",
              areaServed: ["IN", "AE", "TZ"],
              availableLanguage: ["English", "Hindi"],
            },
          },
        }),
        jsonLd(faqSchema(faqs)),
        jsonLd(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
        ),
      ],
    };
  },
  component: ContactPage,
});

type ServiceKey = "diagnostic" | "training" | "strategy" | "automation";
const SERVICE_LABELS: Record<ServiceKey, string> = {
  diagnostic: "Business Systems Diagnostic",
  training: "AI Training",
  strategy: "AI Strategy & Advisory",
  automation: "AI Implementation",
};

const INTERESTS = [
  "AI Training & Workshops",
  "Speaking & Keynotes",
  "AI Strategy & Advisory",
  "AI Implementation",
  "Partnership & Collaboration",
  "Media & Podcast",
  "Something Else",
];

const EVENT_INTERESTS = ["AI Training & Workshops", "Speaking & Keynotes"];

const LABEL_CLASS =
  "mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-ink-muted font-mono-label";

const INTEREST_FOR_SERVICE: Record<string, string> = {
  training: "AI Training & Workshops",
  strategy: "AI Strategy & Advisory",
  diagnostic: "AI Strategy & Advisory",
  automation: "AI Implementation",
};

function readQuery() {
  if (typeof window === "undefined") return { service: "", type: "" };
  const params = new URLSearchParams(window.location.search);
  return {
    service: params.get("service") || "",
    type: params.get("type") || "",
  };
}

function ContactPage() {
  const loaderData = Route.useLoaderData();
  const cms = usePageContent("contact", EXACT_DEFAULT_CONTACT_CONTENT, loaderData);
  const [submitting, setSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [service, setService] = useState("");
  const [type, setType] = useState("");
  const [interest, setInterest] = useState("");

  useEffect(() => {
    const q = readQuery();
    setService(q.service);
    setType(q.type);
    // Pre-select "What brings you here?" when arriving from a service-specific button.
    if (q.type === "podcast") setInterest("Media & Podcast");
    else if (q.service in INTEREST_FOR_SERVICE) setInterest(INTEREST_FOR_SERVICE[q.service]);
  }, []);

  const serviceLabel =
    (service as ServiceKey) in SERVICE_LABELS ? SERVICE_LABELS[service as ServiceKey] : "";
  const isPodcast = type === "podcast";

  const waMessage = isPodcast
    ? WA_MESSAGES.podcast
    : service === "diagnostic"
      ? WA_MESSAGES.diagnostic
      : service === "training"
        ? WA_MESSAGES.training
        : service === "strategy"
          ? WA_MESSAGES.strategy
          : service === "automation"
            ? WA_MESSAGES.automation
            : WA_MESSAGES.contact;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setSubmitting(true);
    const data = new FormData(form);
    const field = (key: string) => String(data.get(key) || "");

    try {
      if (typeof submitLeadToGHL === "function") {
        const result = await submitLeadToGHL({
          data: {
            name: field("name"),
            email: field("email"),
            phone: field("phone"),
            company: field("company"),
            interest: field("interest"),
            audienceSize: field("audienceSize"),
            format: field("format"),
            eventDate: field("eventDate"),
            challenge: field("challenge"),
            serviceLabel: isPodcast ? "Podcast guest pitch" : serviceLabel,
            pageUrl: typeof window !== "undefined" ? window.location.href : "",
            attribution: getAttribution(),
          },
        });
        // Counted only once the CRM has accepted it. The type is a fixed label, never typed text.
        if (result?.success) {
          formSucceeded("contact");
          adsassistLead({ name: field("name"), email: field("email"), phone: field("phone") });
          trackEvent("generate_lead", {
            form_id: "contact",
            lead_type: isPodcast ? "podcast" : service in SERVICE_LABELS ? service : "general",
          });
        } else {
          trackEvent("form_error", { form_id: "contact" });
        }
      }
    } catch (error) {
      trackEvent("form_error", { form_id: "contact" });
      console.warn("GHL sync notice:", error);
    }

    form.reset();
    setInterest("");
    setShowSuccessModal(true);
    setSubmitting(false);
  }

  const heroHeadingText = isPodcast
    ? cms.hero.heading_podcast
    : service === "diagnostic"
      ? cms.hero.heading_diagnostic
      : cms.hero.heading;

  const heroSub = isPodcast ? cms.hero.subheading_podcast : cms.hero.subheading;

  return (
    <>
      {/* HERO */}
      <section className="hero-tint premium-canvas bg-premium-side-gradient relative isolate overflow-hidden">
        <div className="home-grid-light pointer-events-none absolute inset-0" aria-hidden />
        <div className="container-edit relative pt-12 pb-16 md:pt-16 md:pb-20">
          <Reveal>
            <p className="eyebrow flex items-center gap-2">
              <Mail className="h-3.5 w-3.5" /> {cms.hero.eyebrow}
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="mt-6 max-w-5xl font-display text-[2.4rem] font-extrabold leading-[1.05] tracking-[-0.03em] text-ink sm:text-5xl md:text-6xl lg:text-[4.25rem]">
              <RichHeading text={heroHeadingText} />
            </h1>
          </Reveal>
          <Reveal delay={250}>
            <p className="mt-8 max-w-2xl text-lg text-ink-soft md:text-xl">{heroSub}</p>
          </Reveal>
        </div>
      </section>

      {/* FORM + FAQ */}
      <section className="relative bg-canvas">
        <div className="container-edit relative pb-20 -mt-6 md:-mt-12">
          <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-14">
            <Reveal>
              <form method="post"
                data-form-id="contact" data-adsassist-manual
                onSubmit={onSubmit}
                className="rounded-3xl border border-rule bg-canvas p-5 shadow-lift md:p-8"
              >
                <div className="mb-6 flex items-start gap-3">
                  <span className="icon-box flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-rule">
                    <Mail className="h-4 w-4 text-accent" />
                  </span>
                  <div>
                    <h2 className="text-lg font-bold tracking-tight text-ink md:text-xl">
                      Tell me what's on your mind.
                    </h2>
                    <p className="text-sm text-ink-muted">
                      A little context will help me understand how we can move forward together.
                    </p>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Full name" name="name" autoComplete="name" required />
                  <Field label="Email address" name="email" type="email" autoComplete="email" required />
                  <Field label="Phone / WhatsApp" name="phone" type="tel" autoComplete="tel" required />
                  <Field label="Organisation (optional)" name="company" autoComplete="organization" />
                </div>

                <div className="mt-4">
                  <label htmlFor="contact-interest" className={LABEL_CLASS}>
                    What brings you here?
                  </label>
                  <select
                    id="contact-interest"
                    name="interest"
                    required
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    className="h-11 w-full rounded-xl border border-rule bg-canvas px-4 text-base text-ink transition-all focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent/15"
                  >
                    <option value="">Select one</option>
                    {INTERESTS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Event details only matter for training and speaking enquiries. */}
                {EVENT_INTERESTS.includes(interest) && (
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <SelectField
                      label="Audience size"
                      name="audienceSize"
                      placeholder="Select size"
                      options={["Under 25", "25 to 50", "50 to 100", "100 to 250", "250 to 500", "500+"]}
                    />
                    <SelectField
                      label="Preferred format"
                      name="format"
                      placeholder="Select format"
                      options={["In person", "Virtual", "Hybrid", "Not sure yet"]}
                    />
                    <Field label="Expected event date" name="eventDate" type="date" />
                  </div>
                )}

                <div className="mt-5">
                  <label htmlFor="contact-message" className={LABEL_CLASS}>
                    Tell me a little more
                  </label>
                  <textarea
                    id="contact-message"
                    name="challenge"
                    rows={3}
                    required
                    className="w-full rounded-xl border border-rule bg-canvas px-4 py-2.5 text-base text-ink transition-all focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent/15"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-premium group mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full text-base font-semibold disabled:opacity-60 text-white"
                >
                  {submitting ? "Sending..." : "Start a Conversation"}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>

                <p className="mt-3 text-center text-xs text-ink-muted">
                  Your information will be treated confidentially.
                </p>
              </form>
            </Reveal>

            {/* FAQ */}
            <Reveal delay={100} className="lg:pt-24">
              <p className="eyebrow flex items-center gap-2">
                <MessageCircle className="h-3.5 w-3.5" /> Frequently asked questions
              </p>
              <h2 className="mt-4 text-3xl font-extrabold leading-[1.05] tracking-tighter text-ink md:text-4xl">
                <RichHeading text={"A Few Things\n*You Might Be Wondering.*"} />
              </h2>
              <ul className="mt-8 divide-y divide-rule border-y border-rule">
                {faqs.map((f, i) => (
                  <li key={`${f.q}-${i}`}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      aria-expanded={openFaq === i}
                      className="flex w-full items-center justify-between gap-4 py-4 text-left transition-colors hover:text-accent"
                    >
                      <span className="text-base font-semibold text-ink md:text-lg">{f.q}</span>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-rule bg-canvas">
                        {openFaq === i ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                      </span>
                    </button>
                    {/* Always in the HTML so crawlers and AI systems can read every answer. */}
                    <div className="pb-4 pr-12" hidden={openFaq !== i}>
                      <p className="text-sm text-ink-muted md:text-base">{f.a}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-ink-soft">
                Comparing options?{" "}
                <Link
                  to="/why-ambesh"
                  className="font-semibold text-ink underline decoration-accent/40 underline-offset-4 transition-colors hover:text-accent"
                >
                  See why organisations work with Ambesh
                </Link>
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {showSuccessModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 p-4 backdrop-blur-sm"
          onClick={() => setShowSuccessModal(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-3xl border border-rule bg-canvas p-8 text-center shadow-lift"
          >
            <button
              onClick={() => setShowSuccessModal(false)}
              aria-label="Close"
              className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-full text-ink-muted transition hover:bg-sand hover:text-ink"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="icon-box mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-rule">
              <CheckCircle2 className="h-8 w-8 text-accent" />
            </div>
            <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-ink">
              {cms.modal.modal_title}
            </h3>
            <p className="mt-3 text-base text-ink-muted">
              {cms.modal.modal_desc}
            </p>
            <div className="mt-7 flex flex-col gap-3">
              <a
                href={whatsappUrl(waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#25D366] text-sm font-semibold text-white transition hover:opacity-90"
              >
                <MessageCircle className="h-4 w-4" />
                {cms.modal.modal_wa_btn}
              </a>
              <button
                onClick={() => setShowSuccessModal(false)}
                className="text-sm font-semibold text-ink-muted transition hover:text-ink"
              >
                {cms.modal.modal_close_btn}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function Field({
  label,
  name,
  required,
  type = "text",
  autoComplete,
}: {
  label: string;
  name: string;
  required?: boolean;
  type?: string;
  autoComplete?: string;
}) {
  const id = `contact-${name}`;
  return (
    <div>
      <label
        htmlFor={id}
        className={LABEL_CLASS}
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        name={name}
        required={required}
        autoComplete={autoComplete}
        className="h-11 w-full rounded-xl border border-rule bg-canvas px-4 text-base text-ink transition-all focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent/15"
      />
    </div>
  );
}

function SelectField({
  label,
  name,
  options,
  placeholder = "Select...",
  required,
}: {
  label: string;
  name: string;
  options: string[];
  placeholder?: string;
  required?: boolean;
}) {
  const id = `contact-${name}`;
  return (
    <div>
      <label
        htmlFor={id}
        className={LABEL_CLASS}
      >
        {label}
      </label>
      <select
        id={id}
        name={name}
        required={required}
        defaultValue=""
        className="h-11 w-full rounded-xl border border-rule bg-canvas px-4 text-base text-ink transition-all focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent/15"
      >
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}

