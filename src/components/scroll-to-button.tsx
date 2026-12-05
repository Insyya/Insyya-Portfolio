"use client";

import { useScrollTo } from "@/lib/use-scroll-to";
import { Button } from "@/components/ui/button";

/** A button that smoothly scrolls to a section on the home page. */
export function ScrollToButton({
  target,
  ...props
}: { target: string } & Omit<React.ComponentProps<typeof Button>, "onClick">) {
  const scrollTo = useScrollTo();
  return <Button {...props} onClick={() => scrollTo(target)} />;
}
