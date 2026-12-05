"use client";

import { useEffect } from "react";
import { useLenis } from "lenis/react";

/**
 * Pauses Lenis while a dialog or sheet is open. Otherwise Lenis would keep moving the
 * page behind the overlay, because it scrolls the window programmatically.
 */
export function useLenisLock(locked: boolean) {
  const lenis = useLenis();
  useEffect(() => {
    if (!lenis || !locked) return;
    lenis.stop();
    return () => lenis.start();
  }, [lenis, locked]);
}
