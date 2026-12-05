import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";
import { links, site } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

/** Fixed top bar for inner pages (project pages): home link, back link, CV, theme. */
export function PageHeader({ hasCv }: { hasCv: boolean }) {
  return (
    <header className="border-border/70 bg-background shadow-soft fixed inset-x-0 top-0 z-50 border-b">
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-5 sm:px-8"
      >
        <Link
          href="/"
          className="flex min-h-11 items-center gap-2.5 rounded-full pr-2 text-sm font-semibold"
        >
          <Image
            src="/avatar.png"
            alt=""
            width={32}
            height={32}
            className="size-8 rounded-full object-cover"
          />
          {site.name}
        </Link>

        <div className="flex items-center gap-1">
          <Button size="sm" variant="ghost" asChild className="hidden px-3 sm:inline-flex">
            <Link href="/#projects">
              <ArrowLeft aria-hidden="true" />
              All projects
            </Link>
          </Button>
          {hasCv && (
            <Button size="sm" variant="outline" asChild className="mr-1 px-4">
              <a href={links.cv} download aria-label="Download CV (PDF)">
                <Download aria-hidden="true" />
                CV
              </a>
            </Button>
          )}
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
