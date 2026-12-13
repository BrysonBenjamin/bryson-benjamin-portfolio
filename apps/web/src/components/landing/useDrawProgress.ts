import { useEffect, useRef, useState } from "react";

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Returns 0..1 for how far a line should be drawn through an element, driven by scroll.
 * The line reaches a point once that point passes `anchor` (a fraction of the viewport height).
 * The value eases toward its target so a hero that is already on screen draws itself on load.
 * With reduced motion (or no browser), it is always 1: everything is drawn.
 */
export function useDrawProgress<T extends HTMLElement>(anchor = 0.82) {
  const ref = useRef<T>(null);
  const [progress, setProgress] = useState(() => (prefersReducedMotion() ? 1 : 0));

  useEffect(() => {
    const element = ref.current;
    if (!element || prefersReducedMotion() || typeof window.requestAnimationFrame !== "function") {
      setProgress(1);
      return;
    }
    let current = 0;
    let target = 0;
    let frame = 0;

    const measure = () => {
      const rect = element.getBoundingClientRect();
      const height = Math.max(rect.height, 1);
      // Never un-draw: once a visitor has seen a stop, it stays drawn when they scroll back up.
      target = Math.max(target, Math.min(1, Math.max(0, (window.innerHeight * anchor - rect.top) / height)));
      if (!frame) frame = window.requestAnimationFrame(step);
    };
    const step = () => {
      frame = 0;
      const delta = target - current;
      current = Math.abs(delta) < 0.002 ? target : current + delta * 0.12;
      setProgress(current);
      if (current !== target) frame = window.requestAnimationFrame(step);
    };

    measure();
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [anchor]);

  return [ref, progress] as const;
}

/** True once the element has scrolled into view (always true with reduced motion). */
export function useInView<T extends HTMLElement>(threshold = 0.3) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(() => prefersReducedMotion());

  useEffect(() => {
    const element = ref.current;
    if (!element || prefersReducedMotion() || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        setInView(true);
        observer.disconnect();
      }
    }, { threshold });
    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, inView] as const;
}
