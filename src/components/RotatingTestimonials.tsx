import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { TestimonialCard } from "@/components/TestimonialCard";
import type { Testimonial } from "@/lib/testimonials";

const ROWS = 2;
const FLIP_EVERY_MS = 3500;

/** How many columns the grid has at the current width (matches the Tailwind classes below). */
function useColumns() {
  const [cols, setCols] = useState(4);
  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      setCols(w >= 1024 ? 4 : w >= 640 ? 2 : 1);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return cols;
}

/**
 * Shows two rows of testimonials and flips one card at a time, left to right,
 * top to bottom. A card that has just been shown goes to the back of the queue,
 * so every testimonial is shown once before any of them comes round again.
 */
export function RotatingTestimonials({ items }: { items: Testimonial[] }) {
  const cols = useColumns();
  const visible = Math.min(cols * ROWS, items.length);
  const rotating = items.length > visible;

  const [order, setOrder] = useState(() => items.map((t) => t.id));
  const tick = useRef(0);
  const [paused, setPaused] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  // Only flip while the grid is actually on screen.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.1,
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Keep the order in step if testimonials are added or removed.
  useEffect(() => {
    setOrder((prev) => {
      const ids = items.map((t) => t.id);
      const kept = prev.filter((id) => ids.includes(id));
      return [...kept, ...ids.filter((id) => !kept.includes(id))];
    });
  }, [items]);

  useEffect(() => {
    if (!rotating || paused || !inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      const slot = tick.current % visible; // flip the cards one after another
      tick.current += 1;
      setOrder((prev) => {
        const next = [...prev];
        const incoming = next.splice(visible, 1)[0]; // next one waiting in the queue
        const outgoing = next[slot];
        next[slot] = incoming;
        next.push(outgoing); // the card that was just shown goes to the back
        return next;
      });
    }, FLIP_EVERY_MS);
    return () => clearInterval(timer);
  }, [rotating, paused, inView, visible]);

  const byId = new Map(items.map((t) => [t.id, t]));
  const shown = order.slice(0, visible).map((id) => byId.get(id)).filter(Boolean) as Testimonial[];

  return (
    <div
      ref={rootRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      style={{ perspective: 1200 }}
    >
      {shown.map((t, slot) => (
        <div key={slot} className="md:min-h-[21rem]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={t.id}
              initial={{ rotateY: -90, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              exit={{ rotateY: 90, opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="h-full"
            >
              <TestimonialCard t={t} variant="compact" />
            </motion.div>
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
