import {
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Clock,
  GraduationCap,
  Sparkles,
  User,
} from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { hasLink, type Project, type ProjectAction } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

/* Small building blocks shared by the project card and the details dialog. */

const kindIcons = { Industry: Briefcase, "Course Project": GraduationCap, Personal: User } as const;

export function KindLabel({ kind }: { kind: Project["kind"] }) {
  const Icon = kindIcons[kind];
  return (
    <p className="text-primary inline-flex items-center gap-1.5 text-xs font-medium tracking-wide uppercase">
      <Icon className="size-3.5" aria-hidden="true" />
      {kind}
    </p>
  );
}

export function ProjectBadges({ badges }: { badges: Project["badges"] }) {
  return (
    <>
      {badges.map((badge) =>
        badge === "Featured" ? (
          <Badge key={badge} className="border-primary/15 bg-card/95">
            <Sparkles aria-hidden="true" />
            Featured
          </Badge>
        ) : (
          <Badge key={badge} variant="progress">
            <Clock aria-hidden="true" />
            In Progress
          </Badge>
        ),
      )}
    </>
  );
}

const actionIcons = { external: ArrowUpRight, github: FaGithub, notebook: BookOpen } as const;

/** Actions with a placeholder link are hidden, except ones with a "Coming Soon" fallback. */
export function visibleActions(actions: ProjectAction[]) {
  return actions.filter((a) => hasLink(a.href) || a.fallbackLabel);
}

export function ProjectActionButton({
  action,
  projectName,
}: {
  action: ProjectAction;
  projectName: string;
}) {
  if (!hasLink(action.href)) {
    return (
      <Button size="sm" variant="outline" disabled>
        <Clock aria-hidden="true" />
        {action.fallbackLabel}
      </Button>
    );
  }

  const Icon = actionIcons[action.icon];
  const isExternal = action.icon === "external";
  return (
    <Button
      size="sm"
      variant={action.icon === "github" ? "outline" : "default"}
      asChild
      className="group/btn"
    >
      <a
        href={action.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${action.label}: ${projectName} (opens in a new tab)`}
      >
        {!isExternal && <Icon aria-hidden="true" />}
        {action.label}
        {isExternal && (
          <Icon
            aria-hidden="true"
            className="transition-transform duration-300 ease-[var(--ease-smooth)] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
          />
        )}
      </a>
    </Button>
  );
}

export function TagList({ tags, max }: { tags: string[]; max?: number }) {
  const shown = max ? tags.slice(0, max) : tags;
  const rest = tags.length - shown.length;
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
      {shown.map((tag) => (
        <li key={tag}>
          <Badge variant="secondary">{tag}</Badge>
        </li>
      ))}
      {rest > 0 && (
        <li>
          <Badge variant="outline">+{rest} more</Badge>
        </li>
      )}
    </ul>
  );
}
