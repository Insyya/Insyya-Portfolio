"use client";

import { ArrowUp } from "lucide-react";
import { footer, site } from "@/lib/data";
import { useScrollTo } from "@/lib/use-scroll-to";
import { SocialLinks } from "@/components/social-links";
import { Button } from "@/components/ui/button";

export function Footer() {
  const scrollTo = useScrollTo();

  return (
    <footer className="border-border bg-background border-t">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-6 px-5 py-10 sm:px-8 md:flex-row">
        <div className="flex items-center gap-3">
          <span className="bg-primary text-primary-foreground grid size-8 place-items-center rounded-lg font-mono text-xs font-semibold">
            {site.initials}
          </span>
          <p className="text-muted-foreground text-center text-sm md:text-left">{footer.text}</p>
        </div>

        <div className="flex items-center gap-4">
          <SocialLinks />
          <span aria-hidden="true" className="bg-border h-6 w-px" />
          <Button
            variant="outline"
            size="icon"
            onClick={() => scrollTo("top")}
            aria-label="Back to top"
            className="group"
          >
            <ArrowUp
              aria-hidden="true"
              className="transition-transform duration-300 ease-[var(--ease-smooth)] group-hover:-translate-y-0.5"
            />
          </Button>
        </div>
      </div>
    </footer>
  );
}
