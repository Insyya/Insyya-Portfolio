"use client";

import { useCallback } from "react";
import { useLenis } from "lenis/react";

// Lenis already honours `scroll-padding-top` (5rem, see globals.css) for the navbar.
const NAV_OFFSET = -80;
const MEASURE_CLASS = "cv-measure";

/**
 * Sections use `content-visibility: auto` (fast initial load), so sections that have
 * never been on screen only have an estimated height. Before a programmatic scroll we
 * render them all (see `.cv-measure` in globals.css) so the target position is exact;
 * `contain-intrinsic-size: auto` then remembers the real sizes after we switch back.
 */
function renderAllSections() {
  const html = document.documentElement;
  html.classList.add(MEASURE_CLASS);
  let timer = 0;
  const release = () => {
    window.clearTimeout(timer);
    html.classList.remove(MEASURE_CLASS);
  };
  // Safety net in case a scroll is interrupted and never "completes".
  timer = window.setTimeout(release, 2500);
  return release;
}

/** Smoothly scrolls to a section id (or "top"), using Lenis when it is active. */
export function useScrollTo() {
  const lenis = useLenis();

  return useCallback(
    (id: string) => {
      const target = id === "top" ? null : document.getElementById(id);
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const release = renderAllSections();

      // Wait one frame so the newly rendered sections have their real sizes.
      requestAnimationFrame(() => {
        if (lenis && !reduce) {
          // Page height just changed: refresh Lenis' cached scroll limit first.
          lenis.resize();
          lenis.scrollTo(target ?? 0, {
            offset: 0,
            duration: 1.1,
            easing: (t: number) => 1 - Math.pow(1 - t, 4), // easeOutQuart
            onComplete: release,
          });
        } else {
          const top = target ? target.getBoundingClientRect().top + window.scrollY + NAV_OFFSET : 0;
          window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
          window.setTimeout(release, reduce ? 50 : 1200);
        }

        // Move keyboard focus to the section for screen reader / keyboard users.
        if (target) target.focus({ preventScroll: true });
      });

      const hash = target ? `#${id}` : window.location.pathname;
      window.history.replaceState(null, "", hash);
    },
    [lenis],
  );
}
