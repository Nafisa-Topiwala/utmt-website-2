"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Adds `.is-visible` to every `[data-reveal]` element as it enters the viewport.
 * Re-initialises on every Next.js client-side route change (`usePathname`) and
 * watches DOM mutations so navigated-back sections never remain stuck at opacity: 0.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.classList.add("js");

    const revealVisibleNow = (els: HTMLElement[]) => {
      const vh = window.innerHeight || 900;
      for (const el of els) {
        if (el.classList.contains("is-visible")) continue;
        const rect = el.getBoundingClientRect();
        // Reveal elements already inside or above the current viewport
        if (rect.top < vh * 0.98 && (rect.height > 0 || rect.width > 0)) {
          el.classList.add("is-visible");
        }
      }
    };

    const allPending = () =>
      Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-visible)"));

    if (!("IntersectionObserver" in window)) {
      allPending().forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    const observePending = () => {
      const pending = allPending();
      revealVisibleNow(pending);
      for (const el of pending) {
        if (!el.classList.contains("is-visible")) {
          observer.observe(el);
        }
      }
    };

    // Run immediately and after the next paint so newly mounted route trees are captured
    observePending();
    const raf = requestAnimationFrame(observePending);

    // Watch for any late-mounted elements (e.g. Suspense / streaming)
    const mutationObserver = new MutationObserver(() => {
      if (document.querySelector("[data-reveal]:not(.is-visible)")) {
        observePending();
      }
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    // Scroll/resize/load fallback in case an element enters or shifts without firing IO
    const onScrollOrResize = () => {
      const pending = allPending();
      if (pending.length) revealVisibleNow(pending);
    };
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
    window.addEventListener("load", observePending);

    // Safety net: ensure no visible/scrolled-past element remains permanently hidden
    const safetyTimer = window.setTimeout(() => {
      const pending = allPending();
      if (pending.length) revealVisibleNow(pending);
    }, 1500);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(safetyTimer);
      observer.disconnect();
      mutationObserver.disconnect();
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      window.removeEventListener("load", observePending);
    };
  }, [pathname]);

  return null;
}
