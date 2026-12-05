import Image from "next/image";
import {
  BrainCircuit,
  Gauge,
  LayoutGrid,
  RadioTower,
  ShieldCheck,
  TestTubeDiagonal,
  type LucideIcon,
} from "lucide-react";
import { about, howIWork, site, type HowIWorkIcon } from "@/lib/data";
import { Section, SectionHeading } from "@/components/section";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";

const howIWorkIcons: Record<HowIWorkIcon, LucideIcon> = {
  components: LayoutGrid,
  testing: TestTubeDiagonal,
  performance: Gauge,
  realtime: RadioTower,
  security: ShieldCheck,
  ai: BrainCircuit,
};

export function About() {
  return (
    <Section id="about">
      <SectionHeading
        id="about"
        index="01"
        eyebrow="About"
        title="Frontend craft, full-stack development and applied AI"
      />

      <div className="mb-10 flex justify-center">
        <Image
          src="/avatar.png"
          alt={`${site.name} avatar`}
          width={200}
          height={200}
          className="shadow-soft border-border/60 rounded-full border"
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

      {/* How I work */}
      <div className="mt-16 md:mt-24">
        <Reveal>
          <h3 id="how-i-work" className="text-2xl font-semibold tracking-tight md:text-3xl">
            How I work
          </h3>
          <p className="text-muted-foreground mt-3 max-w-2xl text-base leading-relaxed">
            The practices I bring to every project, from production SaaS to AI prototypes.
          </p>
        </Reveal>
        <Stagger as="ul" className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {howIWork.map((item) => {
            const Icon = howIWorkIcons[item.icon];
            return (
              <StaggerItem
                key={item.title}
                as="li"
                className="lift border-border bg-card shadow-soft rounded-2xl border p-6"
              >
                <span className="bg-accent text-accent-foreground grid size-10 place-items-center rounded-xl">
                  <Icon className="size-[18px]" aria-hidden="true" />
                </span>
                <p className="text-foreground mt-5 font-semibold tracking-tight">{item.title}</p>
                <p className="text-muted-foreground mt-2 text-sm leading-relaxed">{item.text}</p>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </Section>
  );
}
