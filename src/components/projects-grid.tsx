"use client";

import { useState } from "react";
import { AnimatePresence, type Variants } from "motion/react";
import * as m from "motion/react-m";
import { projectFilters, type ProjectCategory } from "@/lib/data";
import { cn, EASE } from "@/lib/utils";

type Filter = (typeof projectFilters)[number];

export type GridItem = {
  slug: string;
  categories: ProjectCategory[];
  /** The server-rendered card. */
  card: React.ReactNode;
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  // Cards in the same row stagger by 0.08s.
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE, delay: (i % 3) * 0.08 },
  }),
  exit: { opacity: 0, scale: 0.96, transition: { duration: 0.3, ease: EASE } },
};

/**
 * Filter tabs + animated grid. Cards fade/slide in on scroll (staggered), and animate
 * in and out with AnimatePresence + layout when the filter changes.
 */
export function ProjectsGrid({ items }: { items: GridItem[] }) {
  const [filter, setFilter] = useState<Filter>("All");

  const visible = filter === "All" ? items : items.filter((p) => p.categories.includes(filter));

  return (
    <>
      {/* Filter tabs with an animated active pill */}
      <div
        role="group"
        aria-label="Filter projects"
        className="border-border bg-card shadow-soft mb-10 inline-flex max-w-full flex-wrap gap-1 rounded-full border p-1"
      >
        {projectFilters.map((f) => {
          const active = filter === f;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f)}
              className={cn(
                "relative h-11 rounded-full px-4 text-sm font-medium transition-colors duration-300 sm:px-5",
                active ? "text-accent-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {active && (
                <m.span
                  layoutId="project-filter-pill"
                  aria-hidden="true"
                  className="bg-accent absolute inset-0 rounded-full"
                  transition={{ duration: 0.4, ease: EASE }}
                />
              )}
              <span className="relative">{f}</span>
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "project" : "projects"}
      </p>

      <ul className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((item, i) => (
            <m.li
              key={item.slug}
              layout="position"
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="show"
              exit="exit"
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ layout: { duration: 0.45, ease: EASE } }}
              className="h-full"
            >
              {item.card}
            </m.li>
          ))}
        </AnimatePresence>
      </ul>
    </>
  );
}
