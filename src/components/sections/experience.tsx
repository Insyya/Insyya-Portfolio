import { ArrowUpRight, Briefcase, MapPin } from "lucide-react";
import { duskDigital, experience, links } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Section, SectionHeading } from "@/components/section";
import { Reveal } from "@/components/motion/reveal";
import { TimelineTrack } from "@/components/timeline-track";
import { Button } from "@/components/ui/button";

export function Experience() {
  return (
    <Section id="experience" tone="surface">
      <SectionHeading id="experience" index="02" eyebrow="Experience" title="Where I've worked" />

      <TimelineTrack>
        <ol className="relative space-y-10 md:space-y-14">
          {experience.map((job) => (
            <li
              key={`${job.company}-${job.role}`}
              className="relative pl-8 md:grid md:grid-cols-[11rem_1fr] md:pl-0"
            >
              <Reveal y={20} className="mb-2 md:mb-0 md:pt-0.5 md:pr-10 md:text-right">
                <p className="text-muted-foreground font-mono text-xs tracking-wide uppercase">
                  {job.period}
                </p>
              </Reveal>

              {/* Dot */}
              <span
                aria-hidden="true"
                className={cn(
                  "bg-background absolute top-1.5 left-0 size-[11px] rounded-full border-2 md:left-[11rem]",
                  job.status === "Current"
                    ? "border-primary ring-primary/15 ring-4"
                    : "border-primary/50",
                )}
              />

              <Reveal delay={0.08} className="md:pl-10">
                {job.compact ? (
                  // Compact single-line entry
                  <p className="text-muted-foreground text-sm leading-relaxed md:text-[15px]">
                    <span className="text-foreground font-semibold">{job.role}</span>
                    {" — "}
                    {job.company} · {job.period} · {job.compact}
                  </p>
                ) : (
                  <div className="lift border-border bg-card shadow-soft rounded-2xl border p-6 md:p-7">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="text-lg font-semibold tracking-tight">{job.role}</h3>
                        <p className="text-muted-foreground mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                          <span className="text-foreground/80 inline-flex items-center gap-1.5 font-medium">
                            <Briefcase className="size-3.5" aria-hidden="true" />
                            {job.company}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="size-3.5" aria-hidden="true" />
                            {job.location}
                          </span>
                        </p>
                      </div>
                      {job.status && (
                        <span
                          className={cn(
                            "rounded-full px-2.5 py-0.5 text-xs font-medium",
                            job.status === "Current"
                              ? "bg-accent text-accent-foreground"
                              : "bg-secondary text-secondary-foreground",
                          )}
                        >
                          {job.status}
                        </span>
                      )}
                    </div>
                    <ul className="mt-5 space-y-2.5">
                      {job.points.map((point) => (
                        <li
                          key={point}
                          className="text-muted-foreground flex gap-3 text-sm leading-relaxed md:text-[15px]"
                        >
                          <span
                            aria-hidden="true"
                            className="bg-primary/60 mt-2.5 size-1 shrink-0 rounded-full"
                          />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </Reveal>
            </li>
          ))}
        </ol>
      </TimelineTrack>

      {/* Independent practice */}
      <Reveal className="mt-14 md:mt-20">
        <div className="lift border-border bg-card shadow-soft rounded-2xl border p-6 md:p-8">
          <p className="text-primary font-mono text-sm font-medium">{duskDigital.name}</p>
          <p className="text-muted-foreground mt-1 text-xs">{duskDigital.domain}</p>
          <p className="text-foreground mt-4 max-w-2xl text-base leading-relaxed md:text-lg">
            {duskDigital.text}
          </p>
          <Button variant="outline" asChild className="group mt-6">
            <a href={links.duskDigital} target="_blank" rel="noopener noreferrer">
              Visit {duskDigital.domain}
              <ArrowUpRight
                aria-hidden="true"
                className="transition-transform duration-300 ease-[var(--ease-smooth)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </Button>
        </div>
      </Reveal>
    </Section>
  );
}
