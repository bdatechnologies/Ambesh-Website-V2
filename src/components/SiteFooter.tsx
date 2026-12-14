import { Link } from "@tanstack/react-router";
import {
  BookOpen,
  Facebook,
  Heart,
  Instagram,
  Layers,
  Linkedin,
  Mail,
  User,
  Youtube,
} from "lucide-react";
import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";
import { CorePillarsStrip } from "@/components/CorePillars";

const ASK_AI_PROMPT =
  "Tell me about Ambesh Kumar Tiwari: an AI trainer, business systems consultant and author of Accelerate with AI. What does he do, and how can he help my business?";
const q = encodeURIComponent(ASK_AI_PROMPT);

// Same size, shape and style for the social icons and the AI logos.
const chipClass =
  "flex h-12 w-12 items-center justify-center rounded-full border border-rule bg-white/60 text-ink-soft shadow-soft transition-all hover:-translate-y-0.5 hover:border-accent hover:text-ink dark:bg-white/5";

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: "h-5 w-5",
  "aria-hidden": true,
};

const XIcon = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden>
    <path d="M18.2 2.2h3.3l-7.2 8.3 8.5 11.3h-6.7l-5.2-6.8-6 6.8H1.6l7.7-8.8L1.2 2.2H8l4.7 6.2 5.5-6.2Zm-1.2 17.6h1.8L7.1 4.1H5.1L17 19.8Z" />
  </svg>
);

// Official logos live in /public/ai-logos.
const ASK_AI: { name: string; href: string; icon: ReactNode }[] = [
  {
    name: "ChatGPT",
    href: `https://chatgpt.com/?q=${q}`,
    icon: <img src="/ai-logos/chatgpt.png" alt="" loading="lazy" className="h-full w-full object-contain dark:invert" />,
  },
  {
    name: "Perplexity",
    href: `https://www.perplexity.ai/search?q=${q}`,
    icon: <img src="/ai-logos/perplexity.svg" alt="" loading="lazy" className="h-full w-full object-contain" />,
  },
  {
    name: "Claude",
    href: `https://claude.ai/new?q=${q}`,
    icon: <img src="/ai-logos/claude.svg" alt="" loading="lazy" className="h-full w-full object-contain" />,
  },
  {
    name: "Gemini",
    href: "https://gemini.google.com/app",
    icon: <img src="/ai-logos/gemini.svg" alt="" loading="lazy" className="h-full w-full object-contain" />,
  },
];

export function SiteFooter() {
  const socials: { icon: ReactNode; href: string; label: string }[] = [
    { icon: <Linkedin className="h-5 w-5" />, href: "https://linkedin.com/in/ambeshtiwari", label: "LinkedIn" },
    { icon: <Youtube className="h-5 w-5" />, href: "https://youtube.com", label: "YouTube" },
    { icon: <Instagram className="h-5 w-5" />, href: "https://instagram.com", label: "Instagram" },
    { icon: <XIcon />, href: "https://twitter.com", label: "X" },
    { icon: <Facebook className="h-5 w-5" />, href: "https://facebook.com", label: "Facebook" },
  ];

  const itemClass =
    "flex items-center justify-center gap-3 px-4 py-4 text-sm font-medium text-ink-soft transition-colors hover:text-ink md:px-6";

  return (
    <footer className="site-footer">
      <Reveal>
        <div className="container-edit relative pb-10 pt-10 md:pt-14">
          {/* Brand + Ask AI */}
          <div className="grid gap-10 md:grid-cols-2 md:gap-0">
            <div className="flex flex-col md:border-r md:border-rule md:pr-12 md:pt-[42px]">
              <div className="flex h-10 items-center gap-3">
                <img
                  src="/atlogo-blue.webp"
                  alt="Ambesh Kumar Tiwari logo"
                  className="h-10 w-10 shrink-0 rounded-lg object-contain"
                />
                <span className="whitespace-nowrap font-display text-xl font-extrabold leading-10 tracking-tight text-ink sm:text-2xl md:text-[1.7rem]">
                  Ambesh Kumar Tiwari
                </span>
              </div>
              <p className="mt-4 max-w-md text-[15px] leading-[1.65] text-ink-soft">
                I help businesses and professionals understand, adopt and apply AI to work smarter
                and grow faster.
              </p>
              <div className="mt-6 flex flex-wrap gap-3 md:mb-6 md:mt-auto md:pt-6">
                {socials.map(({ icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className={chipClass}
                  >
                    {icon}
                  </a>
                ))}
              </div>
            </div>

            <div className="flex flex-col md:pl-12">
              <span className="eyebrow eyebrow-indigo self-start">Ask AI</span>
              <h2 className="mt-3 h-10 whitespace-nowrap font-display text-xl font-extrabold leading-10 tracking-tight text-ink sm:text-2xl md:text-[1.7rem]">
                Ask AI about <span className="font-serif italic text-accent">Ambesh</span>
              </h2>
              <p className="mt-4 text-[15px] leading-[1.65] text-ink-soft">
                Get instant answers about my work, book, ventures and how I can help you with AI.
              </p>
              <ul className="mt-6 grid grid-cols-4 gap-3 md:mt-auto md:pt-6">
                {ASK_AI.map((ai) => (
                  <li key={ai.name}>
                    <a
                      href={ai.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Ask ${ai.name} about Ambesh Kumar Tiwari`}
                      className="flex h-full flex-col items-center justify-center gap-2 rounded-2xl border border-rule bg-white/60 px-2 py-4 text-sm font-semibold text-ink shadow-soft transition-all hover:-translate-y-0.5 hover:border-accent dark:bg-white/5"
                    >
                      <span className="block h-8 w-8">{ai.icon}</span>
                      {ai.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Quick links */}
          <nav
            aria-label="Footer"
            className="mt-10 border-y border-rule md:mt-12"
          >
            <ul className="grid grid-cols-2 sm:grid-cols-3 md:flex md:items-center md:justify-between md:divide-x md:divide-rule">
              <li className="md:flex-1">
                <Link to="/about" className={itemClass}>
                  <User className="h-5 w-5" /> About Me
                </Link>
              </li>
              <li className="md:flex-1">
                <Link to="/book" className={itemClass}>
                  <BookOpen className="h-5 w-5" /> My Book
                </Link>
              </li>
              <li className="md:flex-1">
                <Link to="/ventures" className={itemClass}>
                  <Layers className="h-5 w-5" /> My Ventures
                </Link>
              </li>
              <li className="md:flex-1">
                <Link to="/wall-of-love" className={itemClass}>
                  <Heart className="h-5 w-5" /> Wall of Love
                </Link>
              </li>
              <li className="col-span-2 sm:col-span-1 md:flex-1">
                <Link to="/contact" className={itemClass}>
                  <Mail className="h-5 w-5" /> Contact
                </Link>
              </li>
            </ul>
          </nav>

          <div className="mt-10">
            <CorePillarsStrip />
          </div>

          {/* Bottom legal */}
          <div className="mt-10 flex flex-col gap-4 border-t border-rule pt-6 text-sm text-ink-muted md:flex-row md:items-center md:justify-between">
            <p className="text-center md:text-left">
              © {new Date().getFullYear()} Ambesh Kumar Tiwari. All rights reserved.
            </p>
            <nav className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 md:justify-end">
              <Link to="/privacy" className="transition-colors hover:text-ink">
                Privacy Policy
              </Link>
              <span aria-hidden>·</span>
              <Link to="/terms" className="transition-colors hover:text-ink">
                Terms of Use
              </Link>
            </nav>
          </div>
        </div>
      </Reveal>
    </footer>
  );
}
