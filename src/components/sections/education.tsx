import { Award, CalendarDays, Clock, GraduationCap } from "lucide-react";
import { certifications, education } from "@/lib/data";
import { Section, SectionHeading, SubHeading } from "@/components/section";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";

export function Education() {
  return (
    <Section id="education">
      <SectionHeading
        id="education"
        index="05"
        eyebrow="Education"
        title="Education & certifications"
      />

      <Stagger as="ul" className="grid gap-6 md:grid-cols-2" stagger={0.1}>
        {education.map((item) => (
          <StaggerItem as="li" key={item.degree} className="h-full">
            <div className="lift group border-border bg-card shadow-soft flex h-full gap-5 rounded-2xl border p-6 md:p-7">
              <span className="bg-accent text-accent-foreground grid size-11 shrink-0 place-items-center rounded-xl">
                <GraduationCap className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-lg font-semibold tracking-tight">{item.degree}</h3>
                <p className="text-foreground/75 mt-1 text-sm">{item.school}</p>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="text-muted-foreground inline-flex items-center gap-1.5 text-xs">
                    <CalendarDays className="size-3.5" aria-hidden="true" />
                    {item.period}
                  </span>
                  {item.detail && <Badge>{item.detail}</Badge>}
                </div>
              </div>
            </div>
          </StaggerItem>
        ))}
      </Stagger>

      <div className="mt-20">
        <SubHeading>Certifications</SubHeading>
        <Stagger as="ul" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" stagger={0.07}>
          {certifications.map((cert) => (
            <StaggerItem as="li" key={cert.name} className="h-full">
              <div className="lift group border-border bg-card shadow-soft flex h-full flex-col rounded-2xl border p-5">
                <div className="flex items-start justify-between gap-3">
                  <span className="bg-secondary text-muted-foreground group-hover:bg-accent group-hover:text-accent-foreground grid size-9 place-items-center rounded-lg transition-colors duration-300">
                    <Award className="size-4" aria-hidden="true" />
                  </span>
                  {cert.inProgress && (
                    <Badge variant="progress">
                      <Clock aria-hidden="true" />
                      In Progress
                    </Badge>
                  )}
                </div>
                <h4 className="mt-4 text-sm leading-snug font-semibold">{cert.name}</h4>
                <p className="text-muted-foreground mt-auto pt-3 text-xs">
                  {cert.issuer}
                  {cert.date && <> · {cert.date}</>}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </Section>
  );
}
