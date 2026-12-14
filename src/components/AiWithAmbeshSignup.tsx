import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { GridVignetteBackground } from "@/components/ui/vignette-grid-background";
import { GridPulse } from "@/components/GridPulse";
import { RichHeading } from "@/components/RichHeading";
import { submitLeadToGHL } from "@/lib/ghl";
import { TestimonialCard } from "@/components/TestimonialCard";
import { TESTIMONIALS } from "@/lib/testimonials";

const SIGNUP_TESTIMONIAL = TESTIMONIALS.find((t) => t.id === "atul-gupta");

const ORGANISATIONS = [
  { name: "TATA Digital", logo: undefined as string | undefined },
  { name: "Landmark Group", logo: "/logos/landmark-group.png" },
  { name: "ICAI", logo: "/logos/icai.png" },
  { name: "Ministry of Finance, Tanzania", logo: "/logos/tanzania-mof.png" },
];

type Status = "idle" | "submitting" | "success" | "error";

export function AiWithAmbeshSignup() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    if (!name || !email) return;

    setStatus("submitting");
    try {
      const result = await submitLeadToGHL({
        data: {
          name,
          email,
          serviceLabel: "AI with Ambesh newsletter",
          pageUrl: typeof window !== "undefined" ? window.location.href : "",
        },
      });
      if (result && result.success) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section
      id="ai-with-ambesh"
      className="relative overflow-hidden border-b border-white/10 bg-[var(--ink)] pb-16 pt-16 md:pt-24 lg:pb-32 dark:bg-[#0c1b30]"
    >
      {/* Box-grid background with softly pulsing squares (dark tokens so the lines show on navy) */}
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
      <div className="container-edit relative z-10">
        <Reveal>
          <div className="relative rounded-[28px] border border-accent/25 bg-white p-6 shadow-soft dark:bg-[var(--card,#111827)] md:p-12">
            <p className="eyebrow eyebrow-indigo">AI with Ambesh</p>
            <h2 className="mt-4 font-display text-[1.75rem] font-extrabold leading-[1.15] tracking-[-0.03em] text-ink sm:text-3xl lg:whitespace-nowrap lg:text-[clamp(1.6rem,2.6vw,2.15rem)]">
              <RichHeading text="Join 10,000+ professionals who have learned to *put AI to work.*" />
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-[1.65] text-ink-soft md:text-lg">
              Get access to my AI insights, practical frameworks, recommended tools and automation
              strategies that help you stay ahead in the age of AI.
            </p>

            <div className="mt-10">
              <ul className="flex flex-wrap items-center gap-x-10 gap-y-5">
                {ORGANISATIONS.map((org) => (
                  <li key={org.name} className="flex items-center">
                    {org.logo ? (
                      <img
                        src={org.logo}
                        alt={org.name}
                        loading="lazy"
                        className="h-8 w-auto max-w-[9rem] object-contain md:h-10"
                      />
                    ) : (
                      <span className="font-display text-xl font-extrabold tracking-tight text-ink">
                        {org.name}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10 lg:max-w-[calc(100%_-_24.5rem)]">
              {status === "success" ? (
                <p
                  role="status"
                  className="flex items-center gap-2 text-base font-semibold text-ink"
                >
                  <CheckCircle2 className="h-5 w-5 text-accent" aria-hidden />
                  You're in. Check your inbox for what's next.
                </p>
              ) : (
                <form onSubmit={onSubmit}>
                  <div className="grid gap-6 md:grid-cols-2 md:gap-10">
                    <label className="block">
                      <span className="text-sm font-semibold text-ink">Full name</span>
                      <input
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="Your name"
                        className="mt-2 block w-full border-0 border-b border-rule bg-transparent px-0 py-2 text-base text-ink outline-none transition-colors placeholder:text-ink-muted focus:border-accent focus:ring-0"
                      />
                    </label>
                    <label className="block">
                      <span className="text-sm font-semibold text-ink">Email address</span>
                      <input
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="Your email"
                        className="mt-2 block w-full border-0 border-b border-rule bg-transparent px-0 py-2 text-base text-ink outline-none transition-colors placeholder:text-ink-muted focus:border-accent focus:ring-0"
                      />
                    </label>
                  </div>

                  <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="btn-premium group inline-flex h-14 w-full items-center justify-center gap-2 rounded-full px-8 text-base font-semibold transition-all duration-300 disabled:opacity-70 sm:w-auto"
                    >
                      <span className="relative z-10 flex items-center gap-2">
                        {status === "submitting" ? "Sending…" : "Get exclusive access"}
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </button>
                    <p className="text-sm text-ink-muted">
                      Free to join. Unsubscribe anytime.
                    </p>
                  </div>

                  {status === "error" && (
                    <p role="alert" className="mt-4 text-sm font-medium text-red-600">
                      Something went wrong. Please try again in a moment.
                    </p>
                  )}
                </form>
              )}
            </div>

            {SIGNUP_TESTIMONIAL && (
              <div className="mt-10 lg:absolute lg:-bottom-14 lg:right-10 lg:mt-0 lg:w-[22rem]">
                <TestimonialCard t={{ ...SIGNUP_TESTIMONIAL, category: undefined }} variant="feature" dense />
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
