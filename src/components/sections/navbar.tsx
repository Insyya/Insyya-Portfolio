"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useMotionValueEvent, useScroll, useSpring } from "motion/react";
import * as m from "motion/react-m";
import Image from "next/image";
import { Menu } from "lucide-react";
import { navLinks, site } from "@/lib/data";
import { cn, EASE } from "@/lib/utils";
import { useScrollTo } from "@/lib/use-scroll-to";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

// Loaded on first tap, which keeps Radix Dialog out of the initial bundle.
const MobileMenu = dynamic(() => import("@/components/mobile-menu"), { ssr: false });

function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    els.forEach((el) => observer.observe(el!));
    return () => observer.disconnect();
  }, [ids]);
  return active;
}

const ids = navLinks.map((l) => l.id);

export function Navbar() {
  const scrollTo = useScrollTo();
  const active = useActiveSection(ids);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [menuLoaded, setMenuLoaded] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 32, restDelta: 0.001 });

  // Keep the navbar visible while a nav click is scrolling the page.
  const keepVisibleUntil = useRef(0);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 12);
    if (Date.now() < keepVisibleUntil.current || y < 480) return setHidden(false);
    // Hide on scroll down, reveal on scroll up.
    if (y > prev + 2) setHidden(true);
    else if (y < prev - 2) setHidden(false);
  });

  const pending = useRef<string | null>(null);

  const go = (id: string) => {
    keepVisibleUntil.current = Date.now() + 1800;
    setHidden(false);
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
      <m.header
        initial={false}
        animate={{ y: hidden ? "-100%" : 0 }}
        transition={{ duration: 0.45, ease: EASE }}
        className="hero-in fixed inset-x-0 top-0 z-50"
      >
        <div className="relative">
          {/* Background + thin blur fade in with opacity once the page is scrolled. */}
          <div
            aria-hidden="true"
            className={cn(
              "border-border/70 bg-background/75 shadow-soft absolute inset-0 border-b backdrop-blur-md transition-opacity duration-500 ease-[var(--ease-smooth)]",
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
      </m.header>
    </>
  );
}
