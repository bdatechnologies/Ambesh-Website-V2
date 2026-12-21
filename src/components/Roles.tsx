import { Reveal } from "@/components/Reveal";
import { RichHeading } from "@/components/RichHeading";
import { ImageIcon } from "lucide-react";

const r = {
  eyebrow: "Three roles. One purpose.",
  heading: "Entrepreneur. Builder.\n*Educator.*",
};

const CARDS = [
  {
    label: "01",
    image: "/ambesh-kumar-tiwari-with-bda-technologies-team.webp",
    alt: "Ambesh Kumar Tiwari with his BDA Technologies team at a team celebration",
    position: "object-center",
    title: "Entrepreneur.",
    body: "Since founding BDA Technologies in 2017, I've felt the excitement of building, the pain of failure and the satisfaction of creating something of value.",
  },
  {
    label: "02",
    // Add a photo of you building (a product demo, your desk, a launch) and set its path here.
    image: undefined as string | undefined,
    alt: "Ambesh building an AI product",
    position: "object-center",
    title: "Builder.",
    body: "I've built things since childhood, from broken toys to technology products. Today, AI lets me bring ideas to life that once seemed out of reach.",
  },
  {
    label: "03",
    image: "/training/ai-training-landmark-group-dubai.webp",
    alt: "Ambesh with the Landmark Group team after an AI workshop in Dubai",
    position: "object-center",
    title: "Educator.",
    body: "Through my book, workshops and educational initiatives, I want to give people the knowledge and confidence to achieve what once felt out of reach.",
  },
];

/** "Entrepreneur. Builder. Educator." */
export function Roles() {
  return (
    <section id="roles" className="relative bg-canvas py-14 md:py-16">
      <div className="container-edit relative">
        <Reveal>
            <p className="eyebrow eyebrow-cyan flex items-center gap-2">{r.eyebrow}</p>
            <h2 className="mt-4 font-serif text-3xl font-semibold leading-[1.1] tracking-tight text-ink md:text-5xl">
              <RichHeading text={r.heading} />
            </h2>
        </Reveal>
        <div className="mt-12 grid gap-6 md:mt-14 md:grid-cols-3">
          {CARDS.map((c) => (
            <Reveal key={c.title} delay={100}>
              <div className="custom-theme-card group flex h-full flex-col overflow-hidden rounded-3xl">
                <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden">
                  {c.image ? (
                    <img
                      src={c.image}
                      alt={c.alt}
                      loading="lazy"
                      className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 ${c.position}`}
                    />
                  ) : (
                    <div
                      className="flex h-full w-full flex-col items-center justify-center bg-[#e3e7ef] text-[#4a5568]"
                      role="img"
                      aria-label={c.alt}
                    >
                      <ImageIcon className="h-9 w-9 opacity-70" aria-hidden />
                      <p className="mt-3 text-sm font-medium">Your building photograph</p>
                      <p className="mt-1 text-xs opacity-80">Product demo, workspace or launch</p>
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-8">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <h3 className="text-2xl font-extrabold leading-tight tracking-tight text-ink">
                      {c.title}
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-ink-muted">{c.label}</span>
                </div>
                <p className="mt-5 text-base leading-relaxed text-ink-soft">{c.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={150}>
          <p className="mx-auto mt-14 text-center font-serif text-xl font-medium italic leading-snug tracking-tight text-ink sm:text-2xl md:mt-16 md:text-3xl lg:text-[2rem]">
            I build to explore what&rsquo;s possible.
            <br />
            <span className="text-gradient-brand animate-gradient lg:whitespace-nowrap">
              I teach to make those possibilities accessible to others.
            </span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
