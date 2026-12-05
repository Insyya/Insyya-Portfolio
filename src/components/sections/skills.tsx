import type { IconType } from "react-icons";
import {
  SiBootstrap,
  SiDjango,
  SiDocker,
  SiEslint,
  SiFirebase,
  SiFlask,
  SiGithubactions,
  SiGooglecalendar,
  SiGooglegemini,
  SiGooglemaps,
  SiJavascript,
  SiJsonwebtokens,
  SiMapbox,
  SiMongodb,
  SiMui,
  SiNextdotjs,
  SiOnnx,
  SiPostgresql,
  SiPytest,
  SiPython,
  SiPytorch,
  SiReact,
  SiReactquery,
  SiRedux,
  SiRender,
  SiStreamlit,
  SiStripe,
  SiTailwindcss,
  SiThreedotjs,
  SiTypescript,
  SiUltralytics,
  SiVercel,
  SiVite,
  SiVitest,
} from "react-icons/si";
import {
  Blocks,
  Bot,
  BrainCircuit,
  Cable,
  Code2,
  Database,
  Dna,
  FileSignature,
  Landmark,
  Layers,
  Mail,
  MessageSquareText,
  Network,
  Plug,
  Radio,
  Rocket,
  Server,
  Sparkles,
  TestTubeDiagonal,
  Workflow,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { skillGroups } from "@/lib/data";
import { Section, SectionHeading } from "@/components/section";
import { Stagger, StaggerItem } from "@/components/motion/reveal";

/** Brand logos (Simple Icons) where they exist, Lucide for concepts. */
const skillIcons: Record<string, IconType | LucideIcon> = {
  // Frontend
  "React 19": SiReact,
  "Next.js": SiNextdotjs,
  TypeScript: SiTypescript,
  JavaScript: SiJavascript,
  "Redux Toolkit": SiRedux,
  "React Query": SiReactquery,
  Vite: SiVite,
  "Tailwind CSS": SiTailwindcss,
  "Material UI": SiMui,
  Bootstrap: SiBootstrap,
  "Three.js": SiThreedotjs,
  // Backend & data
  Python: SiPython,
  Django: SiDjango,
  "Django REST Framework": SiDjango,
  Flask: SiFlask,
  "REST APIs": Cable,
  "JWT Auth": SiJsonwebtokens,
  SignalR: Radio,
  SQL: Database,
  "PostgreSQL (Neon)": SiPostgresql,
  "MongoDB Atlas": SiMongodb,
  Firebase: SiFirebase,
  // AI & ML
  "LLM Integration": BrainCircuit,
  "LLM Agents": Bot,
  "Google Gemini API": SiGooglegemini,
  "Prompt Engineering": MessageSquareText,
  PyTorch: SiPytorch,
  CNNs: Network,
  "Neural Architecture Search": Blocks,
  "Genetic Algorithms": Dna,
  "YOLO Object Detection": SiUltralytics,
  ONNX: SiOnnx,
  Streamlit: SiStreamlit,
  "Model Deployment": Rocket,
  // Testing & DevOps
  "pytest-django": SiPytest,
  Vitest: SiVitest,
  Playwright: TestTubeDiagonal,
  ESLint: SiEslint,
  Docker: SiDocker,
  "GitHub Actions": SiGithubactions,
  "CI/CD": Workflow,
  Vercel: SiVercel,
  Render: SiRender,
  // Integrations
  Stripe: SiStripe,
  ACH: Landmark,
  DocuSign: FileSignature,
  "Google Calendar": SiGooglecalendar,
  Outlook: Mail,
  "Google Maps": SiGooglemaps,
  Mapbox: SiMapbox,
};

const groupIcons: Record<string, LucideIcon> = {
  Frontend: Code2,
  "Backend & Data": Server,
  "AI & ML": Sparkles,
  "Testing & DevOps": Wrench,
  Integrations: Plug,
};

export function Skills() {
  return (
    <Section id="skills" tone="surface">
      <SectionHeading id="skills" index="04" eyebrow="Skills" title="Tools I work with" />

      <Stagger className="grid gap-6 md:grid-cols-2" stagger={0.1}>
        {skillGroups.map((group, i) => {
          const GroupIcon = groupIcons[group.title] ?? Layers;
          return (
            <StaggerItem
              key={group.title}
              // An odd last card spans both columns instead of sitting alone.
              className={
                i === skillGroups.length - 1 && i % 2 === 0 ? "h-full md:col-span-2" : "h-full"
              }
            >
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
