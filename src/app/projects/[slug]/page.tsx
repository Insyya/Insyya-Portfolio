import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Info } from "lucide-react";
import { links, projects, site, whatsappUrl } from "@/lib/data";
import { cvExists, findProjectMedia } from "@/lib/find-project-media";
import { PageHeader } from "@/components/page-header";
import { ProjectMedia } from "@/components/project-media";
import {
  KindLabel,
  ProjectActionButton,
  ProjectBadges,
  TagList,
  visibleActions,
} from "@/components/project-parts";
import { Footer } from "@/components/sections/footer";
import { WhatsAppChat } from "@/components/whatsapp-chat";

type Props = { params: Promise<{ slug: string }> };

// Every project page is generated at build time; unknown slugs return 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  const description =
    project.description ?? `${project.subtitle}. ${project.highlights.join(". ")}.`;
  return {
    title: project.name,
    description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { title: `${project.name} | ${site.name}`, description, type: "article" },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const actions = visibleActions(project.actions);
  const points = project.details ?? project.highlights;

  return (
    <>
      <PageHeader hasCv={cvExists(links.cv)} />

      <main id="main" tabIndex={-1} className="outline-none">
        <article className="mx-auto w-full max-w-4xl px-5 pt-28 pb-16 sm:px-8 md:pt-32 md:pb-24">
          <Link
            href="/#projects"
            className="text-muted-foreground hover:text-foreground group inline-flex min-h-11 items-center gap-2 text-sm transition-colors duration-300"
          >
            <ArrowLeft
              aria-hidden="true"
              className="size-4 transition-transform duration-300 ease-[var(--ease-smooth)] group-hover:-translate-x-0.5"
            />
            All projects
          </Link>

          {/* Title block */}
          <header className="hero-in mt-6">
            <div className="flex flex-wrap items-center gap-3">
              <KindLabel kind={project.kind} />
              <ProjectBadges badges={project.badges} />
            </div>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-4xl md:text-5xl md:leading-[1.1]">
              {project.name}
            </h1>
            <p className="text-foreground/75 mt-4 text-lg leading-relaxed">{project.subtitle}</p>
            {project.meta && <p className="text-muted-foreground mt-2 text-sm">{project.meta}</p>}
            {actions.length > 0 && (
              <div className="mt-7 flex flex-wrap gap-2">
                {actions.map((action) => (
                  <ProjectActionButton
                    key={action.label}
                    action={action}
                    projectName={project.name}
                  />
                ))}
              </div>
            )}
          </header>

          <div className="hero-in mt-10" style={{ "--d": "0.1s" } as React.CSSProperties}>
            <ProjectMedia
              name={project.name}
              media={findProjectMedia(project.slug)}
              sizes="(min-width: 896px) 832px, 100vw"
              priority
            />
          </div>

          {/* Overview */}
          {project.description && (
            <section aria-labelledby="overview" className="mt-14">
              <h2 id="overview" className="text-xl font-semibold tracking-tight">
                Overview
              </h2>
              <p className="text-muted-foreground mt-4 text-base leading-relaxed md:text-lg">
                {project.description}
              </p>
            </section>
          )}

          {/* What I did */}
          <section aria-labelledby="highlights" className="mt-14">
            <h2 id="highlights" className="text-xl font-semibold tracking-tight">
              {project.kind === "Industry" ? "What I did" : "What I built"}
            </h2>
            <ul className="mt-5 space-y-3.5">
              {points.map((point) => (
                <li
                  key={point}
                  className="text-muted-foreground flex gap-3 text-base leading-relaxed"
                >
                  <span
                    aria-hidden="true"
                    className="bg-primary/60 mt-2.5 size-1.5 shrink-0 rounded-full"
                  />
                  {point}
                </li>
              ))}
            </ul>
          </section>

          {project.note && (
            <p className="bg-secondary text-muted-foreground mt-10 flex gap-2.5 rounded-xl px-4 py-3.5 text-sm leading-relaxed">
              <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              {project.note}
            </p>
          )}

          {/* Stack */}
          <section aria-labelledby="stack" className="mt-14">
            <h2 id="stack" className="text-xl font-semibold tracking-tight">
              Tech stack
            </h2>
            <div className="mt-5">
              <TagList tags={project.tags} />
            </div>
          </section>

          {/* Previous / next project */}
          <nav
            aria-label="More projects"
            className="border-border mt-16 grid gap-4 border-t pt-10 sm:grid-cols-2"
          >
            <Link
              href={`/projects/${prev.slug}`}
              className="lift-sm border-border bg-card shadow-soft group rounded-2xl border p-5"
            >
              <span className="text-muted-foreground flex items-center gap-1.5 text-xs">
                <ArrowLeft aria-hidden="true" className="size-3.5" />
                Previous project
              </span>
              <span className="group-hover:text-primary mt-2 block font-semibold tracking-tight transition-colors duration-300">
                {prev.name}
              </span>
            </Link>
            <Link
              href={`/projects/${next.slug}`}
              className="lift-sm border-border bg-card shadow-soft group rounded-2xl border p-5 sm:text-right"
            >
              <span className="text-muted-foreground flex items-center gap-1.5 text-xs sm:justify-end">
                Next project
                <ArrowRight aria-hidden="true" className="size-3.5" />
              </span>
              <span className="group-hover:text-primary mt-2 block font-semibold tracking-tight transition-colors duration-300">
                {next.name}
              </span>
            </Link>
          </nav>
        </article>
      </main>

      <Footer />
      {whatsappUrl && <WhatsAppChat />}
    </>
  );
}
