import { ArrowRight, Download, Mail } from "lucide-react";
import { links, openToWork } from "@/lib/data";
import { cvExists } from "@/lib/find-project-media";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { ScrollToButton } from "@/components/scroll-to-button";

/** Availability banner between Projects and Skills (not linked in the navbar). */
export function OpenToWork() {
  const hasCv = cvExists(links.cv);

  return (
    <section aria-labelledby="open-to-work-title" className="relative pb-16 md:pb-24">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="border-border bg-card shadow-soft relative overflow-hidden rounded-3xl border px-6 py-10 sm:px-10 md:py-14">
            {/* Soft indigo glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklch,var(--primary)_14%,transparent),transparent)]"
            />
            <p className="text-primary relative flex items-center gap-2.5 text-sm font-medium">
              <span className="relative flex size-2" aria-hidden="true">
                <span className="absolute inline-flex size-full rounded-full bg-emerald-400/60 motion-safe:animate-ping motion-safe:[animation-duration:2.4s]" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              Available
            </p>
            <h2
              id="open-to-work-title"
              className="relative mt-4 max-w-2xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
            >
              {openToWork.heading}
            </h2>
            <p className="text-muted-foreground relative mt-4 max-w-xl text-base leading-relaxed md:text-lg">
              {openToWork.text}
            </p>
            <div className="relative mt-8 flex flex-wrap items-center gap-3">
              <ScrollToButton target="contact" size="lg" className="group">
                Contact me
                <ArrowRight
                  aria-hidden="true"
                  className="transition-transform duration-300 ease-[var(--ease-smooth)] group-hover:translate-x-0.5"
                />
              </ScrollToButton>
              {hasCv && (
                <Button size="lg" variant="outline" asChild>
                  <a href={links.cv} download>
                    <Download aria-hidden="true" />
                    Download CV
                  </a>
                </Button>
              )}
              <Button size="lg" variant="ghost" asChild>
                <a href={`mailto:${links.email}`}>
                  <Mail aria-hidden="true" />
                  {links.email}
                </a>
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
