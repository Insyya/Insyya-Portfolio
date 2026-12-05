"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { Info, X } from "lucide-react";
import { projects } from "@/lib/data";
import { EASE } from "@/lib/utils";
import { useLenisLock } from "@/lib/use-lenis-lock";
import { Button } from "@/components/ui/button";
import {
  KindLabel,
  ProjectActionButton,
  ProjectBadges,
  TagList,
  visibleActions,
} from "@/components/project-parts";

/** Full project details ("Read more"). Loaded on demand by the projects grid. */
export default function ProjectDetails({
  slug,
  open,
  onOpenChange,
  returnFocusTo,
}: {
  returnFocusTo: React.RefObject<HTMLElement | null>;
  slug: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  useLenisLock(open);
  const project = projects.find((p) => p.slug === slug);
  if (!project) return null;
  const actions = visibleActions(project.actions);

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <m.div
                className="bg-foreground/15 fixed inset-0 z-50 backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: EASE }}
              />
            </Dialog.Overlay>
            <div className="pointer-events-none fixed inset-0 z-50 grid place-items-center p-4">
              <Dialog.Content
                asChild
                forceMount
                aria-describedby={undefined}
                onCloseAutoFocus={(e) => {
                  e.preventDefault();
                  returnFocusTo.current?.focus();
                }}
              >
                <m.div
                  data-lenis-prevent
                  className="border-border bg-popover shadow-lift pointer-events-auto max-h-[85svh] w-full max-w-2xl overflow-y-auto overscroll-contain rounded-2xl border p-6 sm:p-8"
                  initial={{ opacity: 0, y: 24, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 12, scale: 0.98 }}
                  transition={{ duration: 0.35, ease: EASE }}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <KindLabel kind={project.kind} />
                        <ProjectBadges badges={project.badges} />
                      </div>
                      <Dialog.Title className="mt-3 text-xl font-semibold tracking-tight text-balance sm:text-2xl">
                        {project.name}
                      </Dialog.Title>
                      <p className="text-foreground/75 mt-1 text-sm">{project.subtitle}</p>
                      {project.meta && (
                        <p className="text-muted-foreground mt-1 text-xs">{project.meta}</p>
                      )}
                    </div>
                    <Dialog.Close asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label="Close details"
                        className="-mt-1 -mr-2"
                      >
                        <X aria-hidden="true" />
                      </Button>
                    </Dialog.Close>
                  </div>

                  {project.description && (
                    <p className="text-muted-foreground mt-6 text-sm leading-relaxed sm:text-[15px]">
                      {project.description}
                    </p>
                  )}

                  {project.details && (
                    <ul className="mt-6 space-y-2.5">
                      {project.details.map((point) => (
                        <li
                          key={point}
                          className="text-muted-foreground flex gap-3 text-sm leading-relaxed sm:text-[15px]"
                        >
                          <span
                            aria-hidden="true"
                            className="bg-primary/60 mt-2.5 size-1 shrink-0 rounded-full"
                          />
                          {point}
                        </li>
                      ))}
                    </ul>
                  )}

                  {project.note && (
                    <p className="bg-secondary text-muted-foreground mt-6 flex gap-2 rounded-lg px-3 py-2.5 text-xs leading-relaxed">
                      <Info className="mt-px size-3.5 shrink-0" aria-hidden="true" />
                      {project.note}
                    </p>
                  )}

                  <div className="mt-6">
                    <TagList tags={project.tags} />
                  </div>

                  {actions.length > 0 && (
                    <div className="mt-8 flex flex-wrap gap-2">
                      {actions.map((action) => (
                        <ProjectActionButton
                          key={action.label}
                          action={action}
                          projectName={project.name}
                        />
                      ))}
                    </div>
                  )}
                </m.div>
              </Dialog.Content>
            </div>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
