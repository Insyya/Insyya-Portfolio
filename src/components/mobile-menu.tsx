"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { Download, X } from "lucide-react";
import { links, navLinks } from "@/lib/data";
import { cn, EASE } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { SocialLinks } from "@/components/social-links";
import { useLenisLock } from "@/lib/use-lenis-lock";

/**
 * Mobile navigation sheet (Radix Dialog for focus trapping + Motion for the
 * transition). Loaded on demand the first time the menu button is tapped.
 */
export default function MobileMenu({
  open,
  onOpenChange,
  active,
  onNavigate,
  onExitComplete,
  keepFocus,
  returnFocusTo,
  hasCv = false,
}: {
  /** Show the "Download CV" button (only when the PDF exists). */
  hasCv?: boolean;
  /** The menu button, which gets focus back when the menu closes. */
  returnFocusTo: React.RefObject<HTMLButtonElement | null>;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  active: string | null;
  onNavigate: (id: string) => void;
  onExitComplete: () => void;
  /** When true, don't return focus to the menu button on close (we're navigating). */
  keepFocus: () => boolean;
}) {
  useLenisLock(open);
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence onExitComplete={onExitComplete}>
        {open && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <m.div
                className="bg-foreground/10 fixed inset-0 z-50 backdrop-blur-sm lg:hidden"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: EASE }}
              />
            </Dialog.Overlay>
            <Dialog.Content
              asChild
              forceMount
              aria-describedby={undefined}
              onCloseAutoFocus={(e) => {
                e.preventDefault();
                // Navigating: focus moves to the target section instead.
                if (!keepFocus()) returnFocusTo.current?.focus();
              }}
            >
              <m.div
                className="border-border bg-popover shadow-lift fixed inset-x-3 top-3 z-50 rounded-2xl border p-5 lg:hidden"
                initial={{ opacity: 0, y: -12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                transition={{ duration: 0.35, ease: EASE }}
              >
                <div className="mb-4 flex items-center justify-between">
                  <Dialog.Title className="text-sm font-semibold">Menu</Dialog.Title>
                  <Dialog.Close asChild>
                    <Button variant="ghost" size="icon" aria-label="Close menu">
                      <X aria-hidden="true" />
                    </Button>
                  </Dialog.Close>
                </div>
                <ul className="flex flex-col">
                  {navLinks.map((link, i) => (
                    <m.li
                      key={link.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, ease: EASE, delay: 0.05 + i * 0.04 }}
                    >
                      <a
                        href={`#${link.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(link.id);
                        }}
                        className={cn(
                          "hover:bg-secondary flex items-center justify-between rounded-xl px-3 py-3 text-base transition-colors duration-300",
                          active === link.id ? "text-primary" : "text-foreground",
                        )}
                      >
                        {link.label}
                        <span className="text-muted-foreground font-mono text-xs">0{i + 1}</span>
                      </a>
                    </m.li>
                  ))}
                </ul>
                <div className="border-border mt-4 flex flex-wrap items-center justify-between gap-3 border-t pt-4">
                  <SocialLinks />
                  {hasCv && (
                    <Button size="sm" asChild>
                      <a href={links.cv} download>
                        <Download aria-hidden="true" />
                        Download CV
                      </a>
                    </Button>
                  )}
                </div>
              </m.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
