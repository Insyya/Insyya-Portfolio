import { about, site } from "@/lib/data";
import Image from "next/image";
import { Section, SectionHeading } from "@/components/section";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";

export function About() {
  return (
    <Section id="about">
      <SectionHeading
        id="about"
        index="01"
        eyebrow="About"
        title="Frontend craft, full-stack development and applied AI"
      />

      <div className="flex justify-center mb-10">
        <Image
          src="/avatar.png"
          alt={`${site.name} avatar`}
          width={200}
          height={200}
          className="rounded-full shadow-soft border border-border/60"
        />
      </div>

      <div className="grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
        <div className="text-muted-foreground space-y-5 text-base leading-relaxed md:text-lg">
          {about.bio.map((paragraph, i) => (
            <Reveal key={i} delay={i * 0.08} as="p">
              {paragraph}
            </Reveal>
          ))}
        </div>

        <Stagger as="ul" className="grid grid-cols-2 gap-4 self-start">
          {about.stats.map((stat) => (
            <StaggerItem
              key={stat.label}
              as="li"
              className="lift group border-border bg-card shadow-soft rounded-2xl border p-5 md:p-6"
            >
              <p className="text-foreground group-hover:text-primary text-2xl font-semibold tracking-tight transition-colors duration-300 md:text-3xl">
                {stat.value}
              </p>
              <p className="text-muted-foreground mt-1.5 text-sm">{stat.label}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </Section>
  );
}
