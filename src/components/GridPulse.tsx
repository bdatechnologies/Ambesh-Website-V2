/** Deterministic pseudo-random so the server and the browser render the same cells. */
function seeded(i: number, salt: number) {
  const x = Math.sin((i + 1) * 12.9898 * salt) * 43758.5453;
  return x - Math.floor(x);
}

const CELLS = Array.from({ length: 16 }, (_, i) => ({
  col: Math.floor(seeded(i, 1.3) * 28),
  row: Math.floor(seeded(i, 2.1) * 16),
  delay: seeded(i, 3.7) * 8,
  duration: 4 + seeded(i, 4.9) * 4,
}));

/**
 * A few squares of the background grid softly light up and fade out, one after another.
 * Sits on top of GridVignetteBackground (same cell size, same origin).
 */
export function GridPulse({ size = 48 }: { size?: number }) {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      style={{
        WebkitMaskImage: "radial-gradient(ellipse 80% 60% at 50% 50%, black 40%, transparent 100%)",
        maskImage: "radial-gradient(ellipse 80% 60% at 50% 50%, black 40%, transparent 100%)",
      }}
      aria-hidden
    >
      {CELLS.map((c, i) => (
        <span
          key={i}
          className="grid-pulse-cell absolute rounded-[2px]"
          style={{
            left: c.col * size,
            top: c.row * size,
            width: size,
            height: size,
            animationDelay: `${c.delay}s`,
            animationDuration: `${c.duration}s`,
          }}
        />
      ))}
    </div>
  );
}
