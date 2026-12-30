import { openCookieSettings } from "@/lib/consent";
import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, Twitter, Youtube } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { Reveal } from "@/components/Reveal";

const ASK_AI_PROMPT = [
  "Who is Ambesh Kumar Tiwari (ambesh.com)?",
  "Research his professional background, institutional engagements, AI expertise, achievements and training experience. Explain what differentiates him from other AI educators and consultants, why should I consider hiring him, and how can he help my organisation succeed with AI, and how he can help my business adopt and implement AI.",
  "Use ambesh.com, bdatechnologies.com and credible independent sources to provide an evidence-based assessment.",
].join("\n\n");
const q = encodeURIComponent(ASK_AI_PROMPT);

// Official logos live in /public/ai-logos.
// Gemini's web app ignores a prompt in its link, so its button copies the prompt
// to the clipboard instead and tells the visitor to paste it.
const ASK_AI: { name: string; href: string; icon: ReactNode; copyPrompt?: boolean }[] = [
  {
    name: "ChatGPT",
    href: `https://chatgpt.com/?q=${q}`,
    icon: <img src="/ai-logos/chatgpt.png" alt="" loading="lazy" className="h-full w-full object-contain dark:invert" />,
  },
  {
    name: "Perplexity",
    href: `https://www.perplexity.ai/search?q=${q}`,
    icon: (
      <span className="flex h-full w-full items-center justify-center rounded-full bg-black p-[3px]">
        <img src="/ai-logos/perplexity.svg" alt="" loading="lazy" className="h-full w-full object-contain brightness-0 invert" />
      </span>
    ),
  },
  {
    name: "Claude",
    href: `https://claude.ai/new?q=${q}`,
    icon: <img src="/ai-logos/claude.svg" alt="" loading="lazy" className="h-full w-full object-contain" />,
  },
  {
    name: "Gemini",
    href: "https://gemini.google.com/app",
    copyPrompt: true,
    icon: <img src="/logos/ai/gemini.svg" alt="" loading="lazy" className="h-full w-full object-contain" />,
  },
];

const PILLARS = [
  { letter: "A", title: "AI" },
  { letter: "M", title: "Marketing" },
  { letter: "B", title: "Branding" },
  { letter: "E", title: "Entrepreneurship" },
  { letter: "S", title: "Systems" },
  { letter: "H", title: "Human Potential" },
];

const SOCIALS: { icon: ReactNode; href: string; label: string }[] = [
  { icon: <Linkedin className="h-[18px] w-[18px]" strokeWidth={1.6} />, href: "https://www.linkedin.com/in/ambeshtiwari", label: "LinkedIn" },
  { icon: <Youtube className="h-[18px] w-[18px]" strokeWidth={1.6} />, href: "https://www.youtube.com/@ambeshtiwari", label: "YouTube" },
  { icon: <Instagram className="h-[18px] w-[18px]" strokeWidth={1.6} />, href: "https://www.instagram.com/iambeshtiwari", label: "Instagram" },
  { icon: <Twitter className="h-[18px] w-[18px]" strokeWidth={1.6} />, href: "https://x.com/iambeshtiwari", label: "X (Twitter)" },
  { icon: <Facebook className="h-[18px] w-[18px]" strokeWidth={1.6} />, href: "https://www.facebook.com/ambeshtiwariofficial", label: "Facebook" },
];

export function SiteFooter() {
  const [copiedFor, setCopiedFor] = useState<string | null>(null);
  useEffect(() => {
    if (!copiedFor) return;
    const t = setTimeout(() => setCopiedFor(null), 6000);
    return () => clearTimeout(t);
  }, [copiedFor]);

  return (
    <footer className="site-footer relative border-t border-rule">
      {/* Fine accent hairline along the top edge */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent"
      />
      <Reveal>
        <div className="container-edit pb-10 pt-14 md:pt-20">
          <div className="relative">

            {/* Brand + Ask AI corner */}
            <div className="relative flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="font-display text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
                  Ambesh Kumar Tiwari
                </p>
                <p className="mt-3 font-serif text-lg italic text-ink-soft md:text-xl">
                  Helping businesses scale in the age of AI.
                </p>
                <ul className="mt-6 flex items-center gap-2">
                  {SOCIALS.map(({ icon, href, label }) => (
                    <li key={label}>
                      <a
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={label}
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-rule text-ink-soft transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent"
                      >
                        {icon}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col items-start md:items-center">
                <p className="font-mono text-[0.65rem] font-bold uppercase tracking-[0.22em] text-ink-muted">
                  Ask AI about me
                </p>
                <ul className="mt-3 inline-flex items-center gap-1 rounded-full border border-rule bg-white/70 p-1 dark:bg-white/5">
                  {ASK_AI.map((ai) => (
                    <li key={ai.name}>
                      <a
                        href={ai.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Ask ${ai.name} about Ambesh Kumar Tiwari`}
                        title={ai.copyPrompt ? `Ask ${ai.name} (prompt is copied for you to paste)` : `Ask ${ai.name}`}
                        onClick={() => {
                          if (!ai.copyPrompt) return;
                          navigator.clipboard?.writeText(ASK_AI_PROMPT).then(
                            () => setCopiedFor(ai.name),
                            () => setCopiedFor(null),
                          );
                        }}
                        className="flex h-9 w-9 items-center justify-center rounded-full transition-all hover:bg-ink/5 hover:scale-110"
                      >
                        <span className="block h-5 w-5">{ai.icon}</span>
                      </a>
                    </li>
                  ))}
                </ul>
                <p
                  role="status"
                  aria-live="polite"
                  className={`mt-2 max-w-[16rem] text-xs text-ink-muted transition-opacity md:text-center ${copiedFor ? "opacity-100" : "opacity-0"}`}
                >
                  {copiedFor ? `Prompt copied. Paste it into ${copiedFor} (Ctrl+V or ⌘V).` : "\u00a0"}
                </p>
              </div>
            </div>

            {/* Core pillars */}
            <ul
              aria-label="Core pillars"
              className="relative mt-10 grid grid-cols-3 gap-y-8 border-y border-rule py-10 md:mt-12 md:grid-cols-6"
            >
              {PILLARS.map((p) => (
                <li key={p.letter} className="flex min-w-0 flex-col items-center px-1 text-center sm:px-2">
                  <span className="text-gradient-brand font-serif text-5xl font-semibold italic leading-none" aria-hidden>
                    {p.letter}
                  </span>
                  <span className="mt-3 font-mono text-[0.55rem] font-bold uppercase tracking-[0.08em] text-ink-muted sm:text-[0.62rem] sm:tracking-[0.18em]">
                    {p.title}
                  </span>
                </li>
              ))}
            </ul>

            {/* Bottom legal */}
            <div className="relative mt-6 flex flex-col items-center gap-3 text-sm text-ink-muted sm:flex-row sm:justify-between">
              <p>© {new Date().getFullYear()} Ambesh Kumar Tiwari</p>
              <p>
                <Link to="/profile" className="transition-colors hover:text-ink">
                  Profile
                </Link>
                <span aria-hidden> · </span>
                <Link to="/privacy" className="transition-colors hover:text-ink">
                  Privacy
                </Link>
                <span aria-hidden> · </span>
                <Link to="/terms" className="transition-colors hover:text-ink">
                  Terms
                </Link>
                <span aria-hidden> · </span>
                <button type="button" onClick={openCookieSettings} className="transition-colors hover:text-ink">
                  Cookie settings
                </button>
              </p>
            </div>
          </div>
        </div>
      </Reveal>
    </footer>
  );
}
