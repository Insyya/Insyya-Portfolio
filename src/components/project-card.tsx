import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import type { Project } from "@/lib/data";
import { ProjectMedia, type ProjectMediaFile } from "@/components/project-media";
import { Button } from "@/components/ui/button";
import {
  KindLabel,
  ProjectActionButton,
  ProjectBadges,
  TagList,
  visibleActions,
} from "@/components/project-parts";

/**
 * Project card. A server component: its HTML is rendered at build time and handed to
 * the (client) grid as ready-made children, so the browser doesn't re-render it.
 * "Read more" opens the project's own page (/projects/<slug>).
 */
export function ProjectCard({
  project,
  media,
}: {
  project: Project;
  media: ProjectMediaFile | null;
}) {
  const actions = visibleActions(project.actions);

  return (
    <article className="lift group border-border bg-card shadow-soft flex h-full flex-col rounded-2xl border p-3">
      <ProjectMedia name={project.name} media={media}>
        {project.badges.length > 0 && (
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
            <ProjectBadges badges={project.badges} />
          </div>
        )}
      </ProjectMedia>

      <div className="flex flex-1 flex-col px-3 pt-5 pb-3">
        <KindLabel kind={project.kind} />
        <h3 className="mt-2.5 text-lg leading-snug font-semibold tracking-tight text-balance">
          <Link
            href={`/projects/${project.slug}`}
            className="hover:text-primary transition-colors duration-300"
          >
            {project.name}
          </Link>
        </h3>
        <p className="text-foreground/75 mt-1 text-sm">{project.subtitle}</p>
        {project.meta && <p className="text-muted-foreground mt-1 text-xs">{project.meta}</p>}

        {/* At most 3 short bullets; full details live on the project page. */}
        <ul className="mt-4 space-y-2">
          {project.highlights.slice(0, 3).map((point) => (
            <li key={point} className="text-muted-foreground flex gap-2.5 text-sm leading-relaxed">
              <span
                aria-hidden="true"
                className="bg-primary/60 mt-2 size-1 shrink-0 rounded-full"
              />
              {point}
            </li>
          ))}
        </ul>

        {project.note && (
          <p className="bg-secondary text-muted-foreground mt-4 flex gap-2 rounded-lg px-3 py-2.5 text-xs leading-relaxed">
            <Info className="mt-px size-3.5 shrink-0" aria-hidden="true" />
            {project.note}
          </p>
        )}

        <div className="mt-5">
          <TagList tags={project.tags} max={5} />
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
          {actions.map((action) => (
            <ProjectActionButton key={action.label} action={action} projectName={project.name} />
          ))}
          <Button size="sm" variant="ghost" asChild className="group/more">
            <Link href={`/projects/${project.slug}`} aria-label={`Read more about ${project.name}`}>
              Read more
              <ArrowRight
                aria-hidden="true"
                className="transition-transform duration-300 ease-[var(--ease-smooth)] group-hover/more:translate-x-0.5"
              />
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
