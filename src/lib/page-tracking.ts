// Per-page tracking: scroll depth, active time, sections seen and form funnel.
// Nothing typed into a form is ever read.

import { pageType, slug, trackEvent } from "./analytics";

const completed = new Set<string>();

/** Call when the server has accepted a form, so it is not reported as abandoned. */
export function formSucceeded(formId: string): void {
  completed.add(formId);
}

const formId = (target: EventTarget | null) =>
  (target as Element | null)?.closest?.("form[data-form-id]")?.getAttribute("data-form-id") ?? "";

/** Sets up tracking for the page now showing. Returns a cleanup for when it is left. */
export function trackPage(pathname: string): () => void {
  if (typeof window === "undefined" || pathname.startsWith("/admin")) return () => {};
  const started = new Set<string>();
  const abandoned = new Set<string>();
  completed.clear();

  if (pageType(pathname) === "work_detail") trackEvent("case_study_view");

  // Scroll depth, counted only once the visitor actually scrolls.
  const depths = [25, 50, 75, 90];
  const onScroll = () => {
    const room = document.documentElement.scrollHeight - window.innerHeight;
    if (room <= 0) return;
    const pct = (window.scrollY / room) * 100;
    while (depths.length && pct >= depths[0]) trackEvent("scroll_depth", { percent: String(depths.shift()) });
  };
  window.addEventListener("scroll", onScroll, { passive: true });

  // Time with the page actually on screen.
  let visible = 0;
  const timer = window.setInterval(() => {
    if (document.visibilityState !== "visible") return;
    visible += 1;
    if (visible === 30 || visible === 60) trackEvent("engaged_visitor", { seconds: String(visible) });
  }, 1000);

  // Sections and forms that come into view. Scanned after the page transition has finished.
  const seen = new Set<Element>();
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting || seen.has(target)) continue;
        seen.add(target);
        observer.unobserve(target);
        const id = target.getAttribute("data-form-id");
        if (id) {
          trackEvent("form_view", { form_id: id });
          continue;
        }
        const name = slug(target.id || target.querySelector("h2")?.textContent || "");
        if (!name) continue;
        trackEvent("section_view", { section_name: name });
        // The hero quotes Ambesh himself, so it is not a testimonial.
        if (target !== document.querySelector("main section") && target.querySelector("blockquote")) trackEvent("testimonial_view", { section_name: name });
      }
    },
    // A section counts once it reaches the middle of the screen, however tall it is.
    { rootMargin: "0px 0px -50% 0px" },
  );
  const scan = window.setTimeout(() => {
    document.querySelectorAll("main section, main form[data-form-id]").forEach((el) => observer.observe(el));
  }, 2000);

  const onFocus = (e: Event) => {
    const id = formId(e.target);
    if (!id || started.has(id)) return;
    started.add(id);
    trackEvent("form_start", { form_id: id });
  };
  // The click, not "submit": an incomplete form never submits but was still attempted.
  const onSubmitClick = (e: Event) => {
    const button = (e.target as Element | null)?.closest?.("button[type=submit], input[type=submit]");
    const id = button ? formId(button) : "";
    if (id) trackEvent("form_submit_attempt", { form_id: id });
  };
  // The browser fires "invalid" once per bad field; report the form once per attempt.
  let lastInvalid = 0;
  const onInvalid = (e: Event) => {
    const id = formId(e.target);
    if (!id || Date.now() - lastInvalid < 500) return;
    lastInvalid = Date.now();
    trackEvent("form_error", { form_id: id });
  };
  const abandon = () => {
    for (const id of started) {
      if (completed.has(id) || abandoned.has(id)) continue;
      abandoned.add(id);
      // Runs after the route has changed, so name the page that was left.
      trackEvent("form_abandon", { form_id: id, page_type: pageType(pathname) });
    }
  };
  document.addEventListener("focusin", onFocus);
  document.addEventListener("click", onSubmitClick, true);
  document.addEventListener("invalid", onInvalid, true);
  window.addEventListener("pagehide", abandon);

  return () => {
    abandon();
    window.clearInterval(timer);
    window.clearTimeout(scan);
    observer.disconnect();
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("pagehide", abandon);
    document.removeEventListener("focusin", onFocus);
    document.removeEventListener("click", onSubmitClick, true);
    document.removeEventListener("invalid", onInvalid, true);
  };
}
