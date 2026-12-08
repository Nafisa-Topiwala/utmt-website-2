"use client";

import { useEffect, useRef, type ReactNode } from "react";

type ScrollDepthProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Publishes the element's position in the viewport as `--depth`
 * (-1 = below centre, 0 = centred, 1 = above centre) for CSS-driven parallax.
 * Children decide how far to move; several layers can read the same value and
 * therefore stay perfectly in step. Inert when the user prefers reduced motion.
 */
export function ScrollDepth({ children, className }: ScrollDepthProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.bottom < 0 || rect.top > vh) return;
      const distance = vh / 2 - (rect.top + rect.height / 2);
      const range = vh / 2 + rect.height / 2;
      const depth = Math.max(-1, Math.min(1, distance / range));
      el.style.setProperty("--depth", depth.toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
