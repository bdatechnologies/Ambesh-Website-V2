/**
 * Premium 3D mockup of the book: a standing paperback with spine and page edge, and a
 * Kindle showing the same cover. Pure CSS 3D, no extra images beyond the cover itself.
 */
const COVER = "/accelerate-with-ai-book-cover.jpg";

export function BookMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[38rem]" style={{ perspective: "1600px" }}>
      {/* soft stage glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[80%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-3xl"
        style={{ background: "radial-gradient(closest-side, var(--accent-soft), transparent)" }}
        aria-hidden
      />

      <div className="relative aspect-[1/1.12] w-full">
        {/* Paperback */}
        <div
          className="absolute left-[4%] top-[0%] w-[64%] animate-[book-float_7s_ease-in-out_infinite]"
          style={{
            aspectRatio: "1600 / 2500",
            transformStyle: "preserve-3d",
            transform: "rotateY(-24deg) rotateX(4deg)",
          }}
        >
          {/* back cover thickness */}
          <div
            className="absolute inset-0 rounded-[3px] bg-[#0a1424]"
            style={{ transform: "translateZ(-26px)", boxShadow: "0 40px 60px -20px rgba(8,18,40,0.55)" }}
          />
          {/* page block (right edge) */}
          <div
            className="absolute right-0 top-[1%] h-[98%] w-[26px] origin-right"
            style={{
              transform: "rotateY(90deg) translateZ(0px)",
              background:
                "repeating-linear-gradient(90deg,#f4f1ea 0 2px,#e2ddd0 2px 3px)",
              boxShadow: "inset 0 0 8px rgba(0,0,0,0.25)",
            }}
          />
          {/* spine (left edge) */}
          <div
            className="absolute left-0 top-0 h-full w-[26px] origin-left"
            style={{
              transform: "rotateY(-90deg)",
              background: "linear-gradient(90deg,#050b16,#0e2547 55%,#060d1b)",
            }}
          />
          {/* front cover */}
          <img
            src={COVER}
            alt="Accelerate with AI paperback cover"
            className="absolute inset-0 h-full w-full rounded-[3px] object-fill"
            style={{ transform: "translateZ(0px)", boxShadow: "inset 6px 0 10px -4px rgba(255,255,255,0.18)" }}
          />
          {/* cover sheen */}
          <div
            className="pointer-events-none absolute inset-0 rounded-[3px]"
            style={{
              background:
                "linear-gradient(115deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 38%, rgba(0,0,0,0.12) 100%)",
            }}
          />
        </div>

        {/* Kindle */}
        <div
          className="absolute bottom-[4%] right-[0%] w-[34%] animate-[book-float_7s_ease-in-out_infinite]"
          style={{
            animationDelay: "-3s",
            aspectRatio: "0.74",
            transformStyle: "preserve-3d",
            transform: "rotateY(-18deg) rotateX(3deg)",
          }}
        >
          <div
            className="absolute inset-0 rounded-[14px] bg-[#16181d]"
            style={{
              boxShadow:
                "0 30px 50px -18px rgba(8,18,40,0.55), inset 0 0 0 1.5px rgba(255,255,255,0.08)",
            }}
          >
            <div className="absolute inset-[5%] overflow-hidden rounded-[6px] bg-[#e9e7e1]">
              <img
                src={COVER}
                alt="Accelerate with AI Kindle edition"
                className="h-full w-full object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(120deg, rgba(255,255,255,0.18), rgba(255,255,255,0) 45%)",
                }}
              />
            </div>
          </div>
        </div>

        {/* labels */}
        <p className="absolute bottom-[-2%] left-[10%] font-mono text-[0.65rem] font-bold uppercase tracking-[0.2em] text-ink-muted">
          Paperback
        </p>
        <p className="absolute bottom-[-2%] right-[10%] font-mono text-[0.65rem] font-bold uppercase tracking-[0.2em] text-ink-muted">
          Kindle
        </p>
      </div>
    </div>
  );
}
