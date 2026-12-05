"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useMotionValueEvent, useScroll, useSpring } from "motion/react";
import * as m from "motion/react-m";
import Image from "next/image";
import { Download, Menu } from "lucide-react";
import { links, navLinks, site } from "@/lib/data";
import { cn } from "@/lib/utils";
import { useScrollTo } from "@/lib/use-scroll-to";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

// Loaded on first tap, which keeps Radix Dialog out of the initial bundle.
const MobileMenu = dynamic(() => import("@/components/mobile-menu"), { ssr: false });

function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    // Active = the last nav section whose top has passed the middle of the screen. Worked
    // out from positions (not just which section crossed the middle), so it stays right
    // after a jump and while unlisted blocks (e.g. the availability banner) are in view.
    const update = () => {
      const middle = window.innerHeight * 0.5;
      let current: string | null = null;
      for (const el of els) if (el.getBoundingClientRect().top <= middle) current = el.id;
      setActive(current);
    };
    const observer = new IntersectionObserver(update, {
      rootMargin: "-45% 0px -50% 0px",
      threshold: [0, 1],
    });
    els.forEach((el) => observer.observe(el));
    update();
    return () => observer.disconnect();
  }, [ids]);
  return active;
}

const ids = navLinks.map((l) => l.id);

export function Navbar({ hasCv = false }: { hasCv?: boolean }) {
  const scrollTo = useScrollTo();
  const active = useActiveSection(ids);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [menuLoaded, setMenuLoaded] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 32, restDelta: 0.001 });

  // The header stays fixed at the top; it only gains a background once scrolled.
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 12));

  // Arriving with a hash (e.g. "All projects" on a project page → /#projects): scroll
  // there once the page has settled, since off-screen sections only have estimated
  // heights until rendered (content-visibility), which makes the browser's jump inexact.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id || !document.getElementById(id)) return;
    const timer = window.setTimeout(() => scrollTo(id), 150);
    return () => window.clearTimeout(timer);
  }, [scrollTo]);

  const pending = useRef<string | null>(null);

  const go = (id: string) => {
    if (open) {
      // Scroll once the sheet has finished closing (scroll lock released).
      pending.current = id === "home" ? "top" : id;
      setOpen(false);
    } else {
      scrollTo(id === "home" ? "top" : id);
    }
  };

  return (
    <>
      <a
        href="#main"
        className="bg-primary text-primary-foreground sr-only z-[60] rounded-full px-4 py-2 text-sm focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Skip to content
      </a>

      {/* Load-in is CSS (.hero-in) so the bar is visible before hydration. */}
      <header className="hero-in fixed inset-x-0 top-0 z-50">
        <div className="relative">
          {/* Background + thin blur fade in with opacity once the page is scrolled. */}
          <div
            aria-hidden="true"
            className={cn(
              "border-border/70 bg-background shadow-soft absolute inset-0 border-b transition-opacity duration-500 ease-[var(--ease-smooth)]",
              scrolled ? "opacity-100" : "opacity-0",
            )}
          />
          <nav
            aria-label="Primary"
            className="relative mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:px-8"
          >
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                go("top");
              }}
              className="group flex h-11 items-center gap-2.5 rounded-full"
            >
              <Image
                src="/avatar.png"
                alt={`${site.name} avatar`}
                width={32}
                height={32}
                priority
                className="rounded-full transition-transform duration-300 ease-[var(--ease-smooth)] group-hover:-rotate-6"
              />
              <span className="text-sm font-semibold tracking-tight">
                {site.name}
                <span className="sr-only"> (back to top)</span>
              </span>
            </a>

            <ul className="hidden items-center lg:flex">
              {navLinks.map((link) => {
                const isActive = active === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        go(link.id);
                      }}
                      aria-current={isActive ? "location" : undefined}
                      className={cn(
                        "group relative inline-flex h-11 items-center rounded-full px-3.5 text-sm transition-colors duration-300",
                        isActive
                          ? "text-foreground"
                          : "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {link.label}
                      <span
                        aria-hidden="true"
                        className={cn(
                          "bg-primary absolute inset-x-3.5 bottom-2 h-px origin-left transition-transform duration-500 ease-[var(--ease-smooth)]",
                          isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                        )}
                      />
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-1">
              {hasCv && (
                <Button
                  size="sm"
                  variant="outline"
                  asChild
                  className="mr-1 hidden px-4 sm:inline-flex"
                >
                  <a href={links.cv} download aria-label="Download CV (PDF)">
                    <Download aria-hidden="true" />
                    CV
                  </a>
                </Button>
              )}
              <ThemeToggle />
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                ref={menuButtonRef}
                aria-label="Open menu"
                aria-haspopup="dialog"
                aria-expanded={open}
                onClick={() => {
                  setMenuLoaded(true);
                  setOpen(true);
                }}
              >
                <Menu aria-hidden="true" />
              </Button>
              {menuLoaded && (
                <MobileMenu
                  open={open}
                  onOpenChange={setOpen}
                  active={active}
                  onNavigate={go}
                  keepFocus={() => pending.current !== null}
                  returnFocusTo={menuButtonRef}
                  hasCv={hasCv}
                  onExitComplete={() => {
                    if (pending.current) {
                      scrollTo(pending.current);
                      pending.current = null;
                    }
                  }}
                />
              )}
            </div>
          </nav>
        </div>
        {/* Reading progress */}
        <m.div
          aria-hidden="true"
          className="bg-primary/60 absolute inset-x-0 bottom-0 h-px origin-left"
          style={{ scaleX: progress }}
        />
      </header>
    </>
  );
}
