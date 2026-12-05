import { existsSync } from "node:fs";
import path from "node:path";
import { projects } from "@/lib/data";
import { Section, SectionHeading } from "@/components/section";
import { ProjectsGrid } from "@/components/projects-grid";
import { ProjectCard } from "@/components/project-card";
import type { ProjectMediaFile } from "@/components/project-media";

/** Checked in this order: a video/GIF wins over a still image. */
const MEDIA_TYPES: [ext: string, type: ProjectMediaFile["type"]][] = [
  ["mp4", "video"],
  ["webm", "video"],
  ["gif", "gif"],
  ["webp", "image"],
  ["png", "image"],
  ["jpg", "image"],
  ["jpeg", "image"],
];

/**
 * Looks for /public/projects/<slug>.<ext> at build time, so cards only render an
 * <Image>/<video> when the file really exists. Otherwise they show a placeholder.
 */
function findMedia(slug: string): ProjectMediaFile | null {
  const dir = path.join(process.cwd(), "public", "projects");
  for (const [ext, type] of MEDIA_TYPES) {
    if (existsSync(path.join(dir, `${slug}.${ext}`))) {
      return { type, src: `/projects/${slug}.${ext}` };
    }
  }
  return null;
}

export function Projects() {
  // Cards are rendered here on the server; the client grid only filters and animates them.
  const items = projects.map((p) => ({
    slug: p.slug,
    categories: p.categories,
    card: <ProjectCard project={p} media={findMedia(p.slug)} />,
  }));

  return (
    <Section id="projects">
      <SectionHeading id="projects" index="03" eyebrow="Projects" title="Selected work" />
      <ProjectsGrid items={items} />
    </Section>
  );
}
