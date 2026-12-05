"use client";

import { useEffect, useState } from "react";
import { ReactLenis } from "lenis/react";

/**
 * Lenis inertia scrolling.
 *
 * Lenis drives the *native* window scroll position (it doesn't fake scrolling with
 * transforms), so Framer Motion's `whileInView` (IntersectionObserver) and
 * `useScroll` (scroll events) see real scroll positions and fire correctly while
 * Lenis is active. No extra syncing is needed.
 *
 * For users who prefer reduced motion, wheel smoothing is turned off.
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <ReactLenis root options={{ lerp: 0.1, smoothWheel: !reduced }}>
      {children}
    </ReactLenis>
  );
}
