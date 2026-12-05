"use client";

import { useRef } from "react";
import { useReducedMotion, useScroll } from "motion/react";
import * as m from "motion/react-m";

/**
 * Wraps the (server-rendered) experience list and draws the timeline line as you
 * scroll, animating only `transform: scaleY`. Static and fully drawn for reduced motion.
 */
export function TimelineTrack({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });

  return (
    <div ref={ref} className="relative ml-2 md:ml-0">
      <span
        aria-hidden="true"
        className="bg-border absolute top-2 bottom-2 left-[5px] w-px md:left-[calc(11rem+5px)]"
      />
      <m.span
        aria-hidden="true"
        style={{ scaleY: reduce ? 1 : scrollYProgress }}
        className="from-primary/70 to-primary/20 absolute top-2 bottom-2 left-[5px] w-px origin-top bg-gradient-to-b md:left-[calc(11rem+5px)]"
      />
      {children}
    </div>
  );
}
