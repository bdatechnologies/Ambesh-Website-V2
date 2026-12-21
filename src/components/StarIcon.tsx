/**
 * Rating star drawn from one shared <symbol>, so pages with many reviews do not
 * repeat the full star path in the HTML (each star was ~650 bytes). Looks the
 * same as lucide-react's Star: same path, 24px viewBox, 2px round stroke, and
 * fill/colour come from the className exactly as before.
 */

export const STAR_SYMBOL_ID = "ak-star";

const STAR_PATH =
  "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z";

/** Render once per page (in the root layout). */
export function StarSymbol() {
  return (
    <svg aria-hidden width="0" height="0" style={{ position: "absolute" }} focusable="false">
      <symbol id={STAR_SYMBOL_ID} viewBox="0 0 24 24">
        <path d={STAR_PATH} />
      </symbol>
    </svg>
  );
}

export function StarIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
      focusable="false"
    >
      <use href={`#${STAR_SYMBOL_ID}`} />
    </svg>
  );
}

/**
 * A row of rating stars as ONE small SVG that reuses the shared symbol, instead
 * of one SVG per star. `filled` stars take `filledClass`; the rest `emptyClass`.
 * `heightClass` sets the star size (e.g. "h-4"); stars are spaced like `gap-0.5`.
 */
export function StarRow({
  total = 5,
  filled = total,
  heightClass,
  filledClass,
  emptyClass = "",
  className = "",
  label,
}: {
  total?: number;
  filled?: number;
  heightClass: string;
  filledClass: string;
  emptyClass?: string;
  className?: string;
  label: string;
}) {
  const step = 27; // 24px star + ~2px gap, in viewBox units
  const viewWidth = step * (total - 1) + 24;
  return (
    <svg
      viewBox={`0 0 ${viewWidth} 24`}
      // SVGs don't size their width from the viewBox reliably, so set the
      // aspect ratio explicitly; the height class then fixes the width.
      style={{ aspectRatio: `${viewWidth} / 24` }}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`${heightClass} w-auto ${className}`}
      role="img"
      aria-label={label}
    >
      {/* Filled colour is set once on the group; only empty stars override it. */}
      <g className={filledClass}>
        {Array.from({ length: total }, (_, i) => (
          <use
            key={i}
            href={`#${STAR_SYMBOL_ID}`}
            x={i * step}
            width={24}
            height={24}
            className={i < filled ? undefined : emptyClass}
          />
        ))}
      </g>
    </svg>
  );
}
