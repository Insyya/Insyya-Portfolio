import type { IconType } from "react-icons";
import {
  SiBootstrap,
  SiCss,
  SiEslint,
  SiFirebase,
  SiFlask,
  SiGit,
  SiGithubactions,
  SiGooglegemini,
  SiJavascript,
  SiMongodb,
  SiMui,
  SiNextdotjs,
  SiNodedotjs,
  SiOnnx,
  SiPostgresql,
  SiPython,
  SiPytorch,
  SiReact,
  SiStreamlit,
  SiTailwindcss,
  SiTypescript,
  SiUltralytics,
  SiVercel,
  SiVite,
  SiVitest,
} from "react-icons/si";
import {
  Bot,
  BrainCircuit,
  Code2,
  Database,
  Dna,
  Layers,
  MessageSquareText,
  Network,
  ScanEye,
  Server,
  Sparkles,
  TestTubeDiagonal,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { skillGroups } from "@/lib/data";
import { Section, SectionHeading } from "@/components/section";
import { Stagger, StaggerItem } from "@/components/motion/reveal";

/** Brand logos (Simple Icons) where they exist, Lucide for concepts. */
const skillIcons: Record<string, IconType | LucideIcon> = {
  React: SiReact,
  "Next.js": SiNextdotjs,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  "Tailwind CSS": SiTailwindcss,
  "Material UI": SiMui,
  Bootstrap: SiBootstrap,
  CSS: SiCss,
  "Node.js": SiNodedotjs,
  Python: SiPython,
  Flask: SiFlask,
  SQL: Database,
  PostgreSQL: SiPostgresql,
  MongoDB: SiMongodb,
  Firebase: SiFirebase,
  LLMs: BrainCircuit,
  "AI Agents": Bot,
  "Google Gemini API": SiGooglegemini,
  "Prompt Engineering": MessageSquareText,
  "Computer Vision": ScanEye,
  "YOLO (Ultralytics)": SiUltralytics,
  PyTorch: SiPytorch,
  CNNs: Network,
  "Genetic Algorithms": Dna,
  ONNX: SiOnnx,
  Streamlit: SiStreamlit,
  "CI/CD": SiGithubactions,
  Vite: SiVite,
  Vitest: SiVitest,
  Playwright: TestTubeDiagonal,
  ESLint: SiEslint,
  Git: SiGit,
  Vercel: SiVercel,
};

const groupIcons: Record<string, LucideIcon> = {
  Frontend: Code2,
  "Backend & Data": Server,
  "AI & ML": Sparkles,
  "Tooling & Quality": Wrench,
};

export function Skills() {
  return (
    <Section id="skills" tone="surface">
      <SectionHeading id="skills" index="04" eyebrow="Skills" title="Tools I work with" />

      <Stagger className="grid gap-6 md:grid-cols-2" stagger={0.1}>
        {skillGroups.map((group) => {
          const GroupIcon = groupIcons[group.title] ?? Layers;
          return (
            <StaggerItem key={group.title} className="h-full">
              <div className="border-border bg-card shadow-soft h-full rounded-2xl border p-6 md:p-7">
                <h3 className="flex items-center gap-3 text-base font-semibold tracking-tight">
                  <span className="bg-accent text-accent-foreground grid size-9 place-items-center rounded-xl">
                    <GroupIcon className="size-4" aria-hidden="true" />
                  </span>
                  {group.title}
                </h3>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {group.skills.map((skill) => {
                    const Icon = skillIcons[skill] ?? Layers;
                    return (
                      <li
                        key={skill}
                        className="lift-sm group border-border bg-background text-foreground/85 hover:bg-accent hover:text-accent-foreground inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm"
                      >
                        <Icon
                          className="text-muted-foreground group-hover:text-primary size-3.5 transition-colors duration-300"
                          aria-hidden="true"
                        />
                        {skill}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </StaggerItem>
          );
        })}
      </Stagger>
    </Section>
  );
}
