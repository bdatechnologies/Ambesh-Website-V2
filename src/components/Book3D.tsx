import { useState } from "react";

interface Book3DProps {
  progress: number;
  isMobile?: boolean;
}

export function Book3D({ progress, isMobile = false }: Book3DProps) {
  const [toggled, setToggled] = useState(false);

  // Smooth easing curve (same step as CorePillars)
  const eased = progress * progress * (3 - 2 * progress);

  // On mobile, animation is driven by touch toggling; on desktop, it's scroll-bound
  const activeEased = isMobile ? (toggled ? 1 : 0) : eased;
  const rotateY = activeEased * -142;

  // Compute dynamic shadow settings based on cover open progression
  const shadowBlur = 20 + activeEased * 15;
  const shadowOpacity = 0.25 - activeEased * 0.08;
  const shadowSpread = 2 + activeEased * 6;

  // Transition style for mobile click to avoid layout thrashing, none for scroll-based desktop mapping
  const transitionStyle = isMobile
    ? "transform 0.6s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.6s cubic-bezier(0.25, 1, 0.5, 1)"
    : "none";

  return (
    <div
      className="relative mx-auto w-full max-w-[280px] aspect-2/3 cursor-pointer select-none"
      onClick={() => isMobile && setToggled(!toggled)}
    >
      {/* Original offset background block from static kindle cover layout */}
      <div
        className="absolute -bottom-3 -right-3 -z-10 h-full w-full rounded-r-md rounded-l bg-accent-soft"
        aria-hidden
      />

      {/* Book perspective container */}
      <div className="book-container !w-full !h-full" style={{ perspective: "1200px" }}>
        {/* Book wrapper — pause float while cover swings open */}
        <div
          className={`book-wrapper w-full h-full${activeEased > 0.05 ? " is-open" : ""}`}
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Back Cover with dynamic shadow */}
          <div
            className="book-back-cover"
            style={{
              boxShadow: `${4 + activeEased * 6}px ${6 + activeEased * 8}px ${shadowBlur}px ${shadowSpread}px rgba(0, 0, 0, ${shadowOpacity})`,
              transition: transitionStyle,
            }}
          />

          {/* Page stack (thickness layers) */}
          <div className="book-page-stack" />

          {/* First Page (displayed under the cover leaf) */}
          <div className="book-first-page select-none flex flex-col justify-start overflow-visible">
            <img
              src="/book-pages/accelerate-with-ai-table-of-contents.webp"
              alt="Table of contents of Accelerate with AI"
              className="absolute inset-0 h-full w-full rounded-[inherit] object-cover object-top"
              loading="lazy"
            />

            {/* Elegant gold foil bookmark ribbon hanging out from under page edges */}
            <div
              className="absolute bottom-[-15px] left-[28px] w-2.5 h-6 bg-gradient-to-b from-[#d4af37] to-[#aa8010] rounded-b z-10"
              style={{
                boxShadow: "0 2px 4px rgba(0,0,0,0.18)",
                transform: `rotateZ(${activeEased * -2}deg)`,
                transition: transitionStyle,
              }}
            />

          </div>

          {/* Front Cover (swings open to the left) */}
          <div
            className="book-front-cover"
            style={{
              transform: `rotateY(${rotateY}deg)`,
              transformStyle: "preserve-3d",
              transition: transitionStyle,
            }}
          >
            {/* Front Cover Outer Face */}
            <div className="book-cover-side book-cover-front">
              <img
                src="/accelerate-with-ai-kindle-cover.webp"
                alt="Accelerate with AI - book cover by Ambesh Kumar Tiwari"
                className="h-full w-full object-fill"
                loading="lazy"
                decoding="async"
              />
            </div>

            {/* Front Cover Inner Face */}
            <div className="book-cover-side book-cover-back select-none flex flex-col justify-between">
              <img
                src="/book-pages/accelerate-with-ai-foreword.webp"
                alt="Foreword of Accelerate with AI, with endorsements from industry leaders"
                className="absolute inset-0 h-full w-full rounded-[inherit] object-cover object-top"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Tiny hint helper for touch-to-open on mobile screens */}
      {isMobile && (
        <div className="absolute -bottom-7 left-0 right-0 text-center text-[9px] font-bold tracking-wider text-ink-muted uppercase animate-pulse">
          {toggled ? "Tap to close cover" : "Tap to open cover"}
        </div>
      )}
    </div>
  );
}
