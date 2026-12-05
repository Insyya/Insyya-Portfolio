"use client";

import { Fragment, useRef } from "react";
import Image from "next/image";
import { useReducedMotion, useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { ArrowDown, ArrowRight, Download } from "lucide-react";
import { hero, links, site } from "@/lib/data";
import { useScrollTo } from "@/lib/use-scroll-to";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { SocialLinks } from "@/components/social-links";

/**
 * The load sequence uses CSS keyframes (`.hero-in` / `.hero-mask` in globals.css) so it
 * starts on first paint instead of waiting for hydration, which keeps LCP fast.
 */
const delay = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

export function Hero({ hasCv }: { hasCv: boolean }) {
  const scrollTo = useScrollTo();
  const root = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  // Section transition: content drifts up and fades slightly as you scroll away.
  // Lenis moves the native scroll position, so Motion's useScroll tracks it directly.
  const { scrollYProgress } = useScroll({ target: root, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-8%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.35]);
  const glowY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  const words = hero.headline.split(" ");

  return (
    <section
      id="home"
      ref={root}
      aria-labelledby="home-title"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-24 pb-16 md:pb-24"
    >
      {/* Background: faint grid + soft light gradient, all within the white tone */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black_30%,transparent_100%)]" />
        <m.div style={reduce ? undefined : { y: glowY }} className="absolute inset-0">
          <div className="absolute top-[-10%] left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklch,var(--primary)_10%,transparent),transparent)]" />
          <div className="absolute top-[35%] right-[-10%] h-[380px] w-[480px] rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklch,var(--primary)_6%,transparent),transparent)]" />
        </m.div>
        <div className="to-background absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent" />
      </div>

      <m.div
        style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}
        className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-14"
      >
        <div className="min-w-0">
          <h1 id="home-title" className="max-w-4xl">
            <span
              style={delay(0.1)}
              className="hero-in text-foreground mb-4 block text-lg font-semibold tracking-tight sm:text-xl"
            >
              {hero.name}
            </span>
            <span className="sr-only">: {hero.headline}</span>
            {/* Word-by-word masked reveal (visual only; text above is for screen readers) */}
            <span
              aria-hidden="true"
              className="text-foreground block text-4xl leading-[1.1] font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl"
            >
              {words.map((word, i) => (
                // The space sits *between* the word boxes; inside an inline-block it would collapse.
                <Fragment key={`${word}-${i}`}>
                  <span className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-bottom">
                    <span
                      className={cn(
                        "hero-mask inline-block",
                        // The one highlighted word, in the accent colour.
                        word.replace(/[^\p{L}\p{N}]/gu, "") === hero.highlight && "text-primary",
                      )}
                      style={delay(0.18 + i * 0.04)}
                    >
                      {word}
                    </span>
                  </span>
                  {i < words.length - 1 && " "}
                </Fragment>
              ))}
            </span>
          </h1>

          <p
            style={delay(0.55)}
            className="hero-in text-muted-foreground mt-6 max-w-2xl text-base leading-relaxed sm:text-lg"
          >
            {hero.subheading}
          </p>

          <div style={delay(0.62)} className="hero-in mt-10 flex flex-wrap items-center gap-3">
            <Button size="lg" onClick={() => scrollTo("projects")} className="group">
              View Projects
              <ArrowRight
                aria-hidden="true"
                className="transition-transform duration-300 ease-[var(--ease-smooth)] group-hover:translate-x-0.5"
              />
            </Button>
            {hasCv && (
              <Button size="lg" variant="outline" asChild>
                <a href={links.cv} download>
                  <Download aria-hidden="true" />
                  Download CV
                </a>
              </Button>
            )}
            <Button size="lg" variant="ghost" onClick={() => scrollTo("contact")}>
              Contact Me
            </Button>
          </div>

          <p
            style={delay(0.68)}
            className="hero-in text-muted-foreground mt-6 flex items-start gap-2.5 text-sm"
          >
            <span className="relative mt-1.5 flex size-2 shrink-0" aria-hidden="true">
              <span className="absolute inline-flex size-full rounded-full bg-emerald-400/60 motion-safe:animate-ping motion-safe:[animation-duration:2.4s]" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            {hero.currently}
          </p>

          <div style={delay(0.74)} className="hero-in mt-8">
            <SocialLinks />
          </div>
        </div>

        {/* Portrait: small circle above the text on mobile, large beside it on desktop */}
        <div
          style={delay(0.3)}
          className="hero-in relative order-first justify-self-start lg:order-none lg:justify-self-end"
        >
          <div
            aria-hidden="true"
            className="from-primary/25 via-primary/5 absolute -inset-3 rounded-full bg-gradient-to-br to-transparent blur-2xl lg:-inset-6"
          />
          <div className="border-border bg-card shadow-soft relative rounded-full border p-1.5 lg:p-2">
            <Image
              src="/avatar.png"
              alt={`Portrait of ${site.name}`}
              width={420}
              height={420}
              priority
              sizes="(min-width: 1280px) 380px, (min-width: 1024px) 320px, 112px"
              className="size-28 rounded-full object-cover sm:size-32 lg:size-80 xl:size-[380px]"
            />
          </div>
        </div>
      </m.div>

      <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 md:block">
        <button
          type="button"
          onClick={() => scrollTo("about")}
          style={delay(0.9)}
          className="hero-in text-muted-foreground hover:text-foreground flex min-h-11 flex-col items-center gap-2 rounded-full p-2 text-xs transition-colors duration-300"
          aria-label="Scroll to About section"
        >
          <span aria-hidden="true" className="font-mono tracking-widest uppercase">
            Scroll
          </span>
          <ArrowDown
            className="size-4 motion-safe:animate-[nudge_2.4s_var(--ease-smooth)_infinite]"
            aria-hidden="true"
          />
        </button>
      </div>
    </section>
  );
}
