import { cn } from "@/lib/utils";
import { Reveal, TextReveal } from "@/components/motion/reveal";

export function Section({
  id,
  children,
  className,
  tone = "default",
}: {
  id: string;
  children: React.ReactNode;
  className?: string;
  tone?: "default" | "surface";
}) {
  return (
    <section
      id={id}
      tabIndex={-1}
      aria-labelledby={`${id}-title`}
      className={cn(
        "relative py-16 outline-none md:py-24",
        // Skip style/layout/paint for off-screen sections until they approach the viewport.
        "[contain-intrinsic-size:auto_1200px] [content-visibility:auto]",
        tone === "surface" && "bg-surface",
        className,
      )}
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">{children}</div>
    </section>
  );
}

export function SectionHeading({
  id,
  index,
  eyebrow,
  title,
  description,
  className,
}: {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <header className={cn("mb-12 max-w-2xl md:mb-16", className)}>
      <Reveal y={20}>
        <p className="text-primary mb-4 flex items-center gap-3 font-mono text-xs tracking-widest uppercase">
          <span>{index}</span>
          <span aria-hidden="true" className="bg-primary/40 h-px w-8" />
          <span>{eyebrow}</span>
        </p>
      </Reveal>
      <TextReveal
        id={`${id}-title`}
        text={title}
        className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl md:text-[2.75rem] md:leading-[1.1]"
      />
      {description && (
        <Reveal delay={0.15} y={20}>
          <p className="text-muted-foreground mt-5 text-base leading-relaxed md:text-lg">
            {description}
          </p>
        </Reveal>
      )}
    </header>
  );
}

export function SubHeading({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <Reveal y={20} className="mb-8 flex items-center gap-4">
      <h3 id={id} className="text-lg font-semibold tracking-tight md:text-xl">
        {children}
      </h3>
      <span aria-hidden="true" className="bg-border h-px flex-1" />
    </Reveal>
  );
}
