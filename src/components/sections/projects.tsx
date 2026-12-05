import { projects } from "@/lib/data";
import { findProjectMedia } from "@/lib/find-project-media";
import { Section, SectionHeading } from "@/components/section";
import { ProjectsGrid } from "@/components/projects-grid";
import { ProjectCard } from "@/components/project-card";

export function Projects() {
  // Cards are rendered here on the server; the client grid only filters and animates them.
  const items = projects.map((p) => ({
    slug: p.slug,
    categories: p.categories,
    card: <ProjectCard project={p} media={findProjectMedia(p.slug)} />,
  }));

  return (
    <Section id="projects">
      <SectionHeading id="projects" index="03" eyebrow="Projects" title="Things I've built" />
      <ProjectsGrid items={items} />
    </Section>
  );
}
