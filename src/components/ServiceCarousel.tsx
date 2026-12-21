import { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

export type ServiceCarouselCard = {
  image: string;
  /** Describes the photo for screen readers and search; falls back to the title. */
  alt?: string;
  /** "contain" shows a wide group photo whole, over a blurred copy of itself, instead of cropping its edges. */
  fit?: "cover" | "contain";
  title: string;
  desc: string;
  href: string;
  badge?: string;
  accent?: string;
  ctaLabel?: string;
};

type ServiceCarouselProps = {
  cards: ServiceCarouselCard[];
  className?: string;
};

const HEX_ROTATE_SPRING = { type: "spring", stiffness: 110, damping: 20, mass: 0.9 } as const;

export function ServiceCarousel({ cards, className = "" }: ServiceCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [rotation, setRotation] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [scale, setScale] = useState(1);
  const [mobileCardW, setMobileCardW] = useState(305);

  const count = cards.length;
  const angleStep = 360 / count;
  const cardW = isMobile ? mobileCardW : 365;
  const cardH = isMobile ? Math.round(mobileCardW * 0.78) : 255;
  // Distance from the hexagon centre to each face; slightly larger than a tight
  // hexagon so there is a small, even gap between every card.
  const radius = (cardW / (2 * Math.tan(Math.PI / count))) * 1.08;
  const containerH = cardH * 1.7;

  const goNext = useCallback(() => {
    setRotation((r) => r + angleStep);
    setActiveIndex((p) => (p + 1) % count);
  }, [angleStep, count]);

  const goPrev = useCallback(() => {
    setRotation((r) => r - angleStep);
    setActiveIndex((p) => (p - 1 + count) % count);
  }, [angleStep, count]);

  const goTo = useCallback(
    (i: number) => {
      if (i === activeIndex) return;
      let delta = i - activeIndex;
      if (delta > count / 2) delta -= count;
      if (delta < -count / 2) delta += count;
      setRotation((r) => r + delta * angleStep);
      setActiveIndex(i);
    },
    [activeIndex, angleStep, count],
  );

  useEffect(() => {
    // Match the same breakpoint as CSS mobile performance block
    const mq = window.matchMedia("(max-width: 1023px)");
    const check = () => setIsMobile(mq.matches);
    check();
    mq.addEventListener("change", check);
    return () => mq.removeEventListener("change", check);
  }, []);

  // Compute scale + responsive card width based on window width
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 1024) {
        // Card fills ~82% of screen width, clamped between 290px and 390px
        const cw = Math.min(390, Math.max(290, Math.round(width * 0.82)));
        setMobileCardW(cw);
        // targetWidth keeps ~10% of left+right cards visible on screen edges
        const targetWidth = cw * 1.12;
        setScale(Math.min(1.0, (width - 12) / targetWidth));
      } else {
        setScale(1);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Auto-rotate to the next card; resets after any manual navigation.
  useEffect(() => {
    const timer = setTimeout(goNext, 5000);
    return () => clearTimeout(timer);
  }, [activeIndex, goNext]);

  const renderCardShell = (card: ServiceCarouselCard, isActive: boolean) => (
    <div className="group relative h-full w-full">
      <div
        className="relative h-full w-full overflow-hidden"
        style={{
          borderRadius: 22,
          backgroundColor: "#0a0a0a",
          boxShadow: isActive
            ? "0 10px 28px rgba(0,0,0,0.45), 0 0 0 1px rgba(255,255,255,0.1)"
            : "0 5px 16px rgba(0,0,0,0.3), 0 0 0 1px rgba(255,255,255,0.06)",
        }}
      >
        {/* Gradient-rotate ring — desktop only (GPU-expensive, skip on mobile) */}
        {!isMobile && (
          <div
            className="card-21-ring pointer-events-none absolute inset-0 z-20 rounded-[22px] opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-hover:[animation-play-state:running]"
            aria-hidden
          />
        )}
        {card.fit === "contain" ? (
          <>
            {/* Blurred, darkened copy fills the frame; the full photo sits on top, uncropped. */}
            <img
              src={card.image}
              alt=""
              aria-hidden
              loading="lazy"
              className="absolute inset-0 h-full w-full scale-125 object-cover blur-2xl brightness-[0.45] saturate-[0.8]"
            />
            <img
              src={card.image}
              alt={card.alt || card.title}
              loading="lazy"
              className="absolute inset-x-0 top-[8%] w-full object-contain"
              style={{
                maskImage: "linear-gradient(to bottom, black 78%, transparent 100%)",
                WebkitMaskImage: "linear-gradient(to bottom, black 78%, transparent 100%)",
              }}
            />
          </>
        ) : (
          /* Full-bleed image — object-cover always fills 100% */
          <img
            src={card.image}
            alt={card.alt || card.title}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}

        {/* Subtle gradient only at very bottom for text legibility */}
        <div
          className="absolute inset-x-0 bottom-0"
          style={{
            height: "55%",
            background:
              "linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.5) 50%, transparent 100%)",
          }}
        />

        {/* Text overlaid at bottom */}
        <div className="absolute inset-x-0 bottom-0 px-4 pb-4">
          <h3
            className="font-display font-extrabold leading-tight tracking-tight text-white"
            style={{ fontSize: isActive ? "1rem" : "0.875rem" }}
          >
            {card.title}
          </h3>
          <p className="mt-1 text-white/70 leading-snug text-[0.72rem]">{card.desc}</p>

          {isActive && !isMobile && (
            <div className="mt-2.5 flex items-center gap-1.5">
              {cards.map((_, idx) => (
                <button
                  key={idx}
                  onClick={(e) => {
                    e.stopPropagation();
                    goTo(idx);
                  }}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`relative h-1 cursor-pointer overflow-hidden rounded-full transition-all duration-300 ${activeIndex === idx ? "carousel-dot-track" : ""
                    }`}
                  style={{
                    width: activeIndex === idx ? 18 : 5,
                    backgroundColor: activeIndex === idx ? undefined : "rgba(255,255,255,0.35)",
                  }}
                >
                  {activeIndex === idx && (
                    <span className="carousel-dot-progress carousel-dot-fill absolute inset-y-0 left-0 rounded-full" />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  // Mobile: scaled 3D stage wrapper
  if (isMobile) {
    return (
      <div
        className={`mt-3 md:mt-6 relative ${className}`}
        style={{
          height: containerH * scale,
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "visible",
          perspective: 1400,
        }}
      >
        <div
          style={{
            transform: `scale(${scale})`,
            transformOrigin: "center center",
            width: "100%",
            maxWidth: cardW * 2.6,
            height: containerH,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <div className="relative w-full h-full">
            <motion.div
              className="absolute"
              style={{
                width: cardW,
                height: cardH,
                left: "50%",
                top: "50%",
                marginLeft: -cardW / 2,
                marginTop: -cardH / 2,
                transformStyle: "preserve-3d",
              }}
              animate={{ rotateY: -rotation }}
              transition={HEX_ROTATE_SPRING}
            >
              {cards.map((card, i) => (
                <div
                  key={i}
                  className="absolute cursor-pointer"
                  style={{
                    inset: 0,
                    transform: `rotateY(${i * angleStep}deg) translateZ(${radius}px)`,
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                  }}
                  onClick={() => goTo(i)}
                >
                  {renderCardShell(card, i === activeIndex)}
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Progress dots — mobile only, below the cards */}
        <div
          className="absolute left-0 right-0 flex items-center justify-center gap-2"
          style={{ bottom: -8 }}
        >
          {cards.map((_, idx) => (
            <button
              key={idx}
              onClick={() => goTo(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`relative h-1.5 cursor-pointer overflow-hidden rounded-full transition-all duration-300 ${activeIndex === idx ? "carousel-dot-track" : ""
                }`}
              style={{
                width: activeIndex === idx ? 24 : 7,
                backgroundColor: activeIndex === idx ? undefined : "rgba(127,127,127,0.35)",
              }}
            >
              {activeIndex === idx && (
                <span className="carousel-dot-progress carousel-dot-fill absolute inset-y-0 left-0 rounded-full" />
              )}
            </button>
          ))}
        </div>
      </div>
    );
  }

  // Desktop: original layout from commit 5747dbd — simple centered div, no scale transform
  return (
    <div className={`mt-7 md:mt-14 ${className}`}>
      {/* Hexagonal 3D stage */}
      <div
        className="relative mx-auto"
        style={{
          width: "100%",
          maxWidth: cardW * 2.6,
          height: containerH,
          perspective: 1400,
        }}
      >
        {/* Rotating hexagon — each card is a face of the hexagon */}
        <motion.div
          className="absolute"
          style={{
            width: cardW,
            height: cardH,
            left: "50%",
            top: "50%",
            marginLeft: -cardW / 2,
            marginTop: -cardH / 2,
            transformStyle: "preserve-3d",
          }}
          animate={{ rotateY: -rotation }}
          transition={HEX_ROTATE_SPRING}
        >
          {cards.map((card, i) => (
            <div
              key={i}
              className="absolute cursor-pointer"
              style={{
                inset: 0,
                transform: `rotateY(${i * angleStep}deg) translateZ(${radius}px)`,
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
              }}
              onClick={() => goTo(i)}
            >
              {renderCardShell(card, i === activeIndex)}
            </div>
          ))}
        </motion.div>

        {/* Left / Right arrows */}
        <>
          <button
            onClick={goPrev}
            aria-label="Previous card"
            className="carousel-arrow absolute z-40 grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-sm transition-all duration-200"
            style={{ left: 0, top: "50%", transform: "translateY(-50%)" }}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            onClick={goNext}
            aria-label="Next card"
            className="carousel-arrow absolute z-40 grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-sm transition-all duration-200"
            style={{ right: 0, top: "50%", transform: "translateY(-50%)" }}
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </>
      </div>
    </div>
  );
}
