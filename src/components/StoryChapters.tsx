import { ArrowDown, ImageIcon, Quote } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { RichHeading } from "@/components/RichHeading";
import {
  CHAPTER_AI,
  CHAPTER_CURIOUS_KID,
  CHAPTER_EARLY_YEARS,
  CHAPTER_ENTREPRENEUR,
  STORY_HEADING,
  STORY_IRONICALLY,
  STORY_MISSION,
  STORY_PRODUCTS,
  STORY_PULL_QUOTE,
  type StoryChapter,
  type StoryPhoto,
} from "@/lib/about-chapters";

const TONES: Record<StoryPhoto["tone"], string> = {
  sand: "bg-[#e6e1da] text-[#5c5648]",
  sage: "bg-[#e0e5df] text-[#46503f]",
  slate: "bg-[#e3e7ef] text-[#4a5568]",
  sky: "bg-[#dfe6f2] text-[#475569]",
};

function Photo({ photo, className = "" }: { photo: StoryPhoto; className?: string }) {
  if (photo.image) {
    return (
      <img
        src={photo.image}
        alt={photo.alt}
        loading="lazy"
        className={`w-full rounded-2xl object-cover ${className}`}
      />
    );
  }
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-2xl px-6 text-center ${TONES[photo.tone]} ${className}`}
      role="img"
      aria-label={photo.alt}
    >
      <ImageIcon className="h-10 w-10 opacity-70" aria-hidden />
      <p className="mt-4 text-lg font-medium">{photo.title}</p>
      <p className="mt-1 text-sm opacity-80">{photo.hint}</p>
    </div>
  );
}

/** One early product: the screenshot sits in its own tinted frame so it reads as a card, not part of the page. */
function ProductCard({ photo, index }: { photo: StoryPhoto; index: number }) {
  return (
    <figure className="group flex flex-col rounded-[20px] border border-ink/10 bg-canvas p-2.5 shadow-lift transition-transform duration-300 hover:-translate-y-1 dark:border-white/10">
      <div className="overflow-hidden rounded-[14px] bg-gradient-to-br from-[#e9edf5] to-[#dfe5f0] ring-1 ring-inset ring-ink/5 dark:from-white/5 dark:to-white/[0.02]">
        {photo.image ? (
          <img
            src={photo.image}
            alt={photo.alt}
            loading="lazy"
            className="aspect-[4/3] w-full object-contain p-3 transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <Photo photo={photo} className="aspect-[4/3] rounded-none" />
        )}
      </div>
      <figcaption className="px-2.5 pb-2 pt-4">
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-xs font-bold tracking-[0.18em] text-accent">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-ink">{photo.title}</span>
        </div>
        <p className="mt-1 pl-[2.1rem] text-sm text-ink-muted">{photo.hint}</p>
      </figcaption>
    </figure>
  );
}

function ChapterRow({ chapter }: { chapter: StoryChapter }) {
  return (
    <Reveal>
      <div className="grid items-start gap-8 md:grid-cols-2 md:gap-10">
        <div className={chapter.photoRight ? "md:order-2" : ""}>
          <Photo
            photo={chapter.photo}
            // Real photos keep their own shape so nobody is cropped out;
            // placeholders fill a fixed block.
            className={chapter.photo.image ? "h-auto shadow-lift" : "aspect-[4/3] md:aspect-auto md:min-h-[24rem]"}
          />
        </div>
        <div className={chapter.photoRight ? "md:order-1" : ""}>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-accent">
            {chapter.eyebrow}
          </p>
          <h3 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
            {chapter.title}
          </h3>
          <div className="mt-5 space-y-4 text-base leading-[1.7] text-ink-soft md:text-lg">
            {chapter.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </Reveal>
  );
}

function ChapterDivider() {
  return (
    <div className="relative my-12 md:my-16" aria-hidden>
      <div className="h-px w-full bg-rule" />
      <span className="absolute left-1/2 top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-rule bg-white shadow-soft dark:bg-[var(--card,#111827)]">
        <ArrowDown className="h-4 w-4 text-ink" />
      </span>
    </div>
  );
}

export function StoryChapters() {
  return (
    <div className="container-edit relative">
      <Reveal>
        <div className="text-center">
          <p className="eyebrow eyebrow-cyan inline-flex">My story</p>
          <h2 className="mt-4 font-display text-4xl font-extrabold leading-[1.1] tracking-[-0.03em] text-ink md:text-5xl">
            <RichHeading text={STORY_HEADING} />
          </h2>
        </div>
      </Reveal>

      <div className="mt-12 space-y-14 md:mt-16 md:space-y-16">
        <ChapterRow chapter={CHAPTER_CURIOUS_KID} />
        <ChapterRow chapter={CHAPTER_EARLY_YEARS} />
      </div>

      <ChapterDivider />

      <ChapterRow chapter={CHAPTER_ENTREPRENEUR} />

      <Reveal>
        <div className="my-14 text-center md:my-16">
          <Quote className="mx-auto h-8 w-8 fill-current text-accent" aria-hidden />
          <p className="mx-auto mt-6 max-w-3xl font-display text-3xl font-extrabold italic leading-tight tracking-tight text-ink md:text-5xl">
            {STORY_PULL_QUOTE}
          </p>
        </div>
      </Reveal>

      <Reveal>
        <div className="grid gap-4 md:grid-cols-3 md:gap-5">
          {STORY_PRODUCTS.map((p, i) => (
            <ProductCard key={p.title} photo={p} index={i} />
          ))}
        </div>
        <p className="mt-8 max-w-4xl text-lg leading-[1.7] text-ink-soft md:text-xl">
          {STORY_IRONICALLY}
        </p>
      </Reveal>

      <ChapterDivider />

      <ChapterRow chapter={CHAPTER_AI} />

      <Reveal>
        <div className="mt-12 rounded-3xl bg-[#111a2f] px-6 py-10 text-center text-white md:mt-16 md:px-12 md:py-14">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#8ea2e8]">
            {STORY_MISSION.eyebrow}
          </p>
          <h3 className="mx-auto mt-4 max-w-3xl font-display text-2xl font-extrabold leading-snug tracking-tight !text-white md:text-4xl">
            {STORY_MISSION.heading}
          </h3>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-[1.7] text-white/75 md:text-lg">
            {STORY_MISSION.body}
          </p>
          <p className="mx-auto mt-5 max-w-2xl text-base italic text-white/90 md:text-lg">
            {STORY_MISSION.closing}
          </p>
        </div>
      </Reveal>
    </div>
  );
}
