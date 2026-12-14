import type { ReactNode } from "react";

interface Props {
  items: ReactNode[];
  className?: string;
  /** width of the edge fade in px; set to 0 to disable */
  fade?: number;
  /** seconds for one full loop */
  speed?: number;
  /** css color used as the base of the left/right edge fade */
  fadeColor?: string;
  /** scroll left-to-right instead of right-to-left */
  reverse?: boolean;
  /** spacing between items (Tailwind gap classes) */
  gapClassName?: string;
  /** classes for the wrapper around each item */
  itemClassName?: string;
}

export function Marquee({
  items,
  className = "",
  fade = 48,
  speed = 50,
  fadeColor = "var(--featured-fade, var(--canvas))",
  reverse = false,
  gapClassName = "gap-12 sm:gap-16",
  itemClassName = "flex shrink-0 items-center",
}: Props) {
  return (
    <div className={`group relative overflow-hidden ${className}`}>
      {fade > 0 && (
        <>
          <div
            className="pointer-events-none absolute inset-y-0 left-0 z-10"
            style={{
              width: fade,
              background: `linear-gradient(to right, ${fadeColor}, transparent)`,
            }}
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 z-10"
            style={{
              width: fade,
              background: `linear-gradient(to left, ${fadeColor}, transparent)`,
            }}
          />
        </>
      )}
      <div
        className={`flex w-max ${gapClassName} whitespace-nowrap will-change-transform group-hover:[animation-play-state:paused]`}
        style={{ animation: `marquee ${speed}s linear infinite${reverse ? " reverse" : ""}` }}
      >
        {[...items, ...items].map((item, i) => (
          <div
            key={i}
            className={itemClassName}
            // The second copy only exists for the seamless loop: hide it from
            // assistive tech and keep its links out of the tab order.
            aria-hidden={i >= items.length || undefined}
            inert={i >= items.length || undefined}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
