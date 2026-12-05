"use client";

import { ThemeProvider } from "next-themes";
import { LazyMotion, MotionConfig } from "motion/react";
import { SmoothScroll } from "./smooth-scroll";
import { EASE } from "@/lib/utils";

// Motion features load asynchronously (separate chunk) to keep the first load light.
const loadFeatures = () => import("@/lib/motion-features").then((mod) => mod.default);

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      enableSystem={false}
      disableTransitionOnChange
    >
      <LazyMotion features={loadFeatures} strict>
        {/* reducedMotion="user": for prefers-reduced-motion users, transforms are
            skipped and only opacity fades remain. */}
        <MotionConfig reducedMotion="user" transition={{ duration: 0.5, ease: EASE }}>
          <SmoothScroll>{children}</SmoothScroll>
        </MotionConfig>
      </LazyMotion>
    </ThemeProvider>
  );
}
