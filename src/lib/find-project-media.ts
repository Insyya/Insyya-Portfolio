// Server-only helper (uses the file system at build time).
import { existsSync } from "node:fs";
import path from "node:path";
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
 * Looks for /public/projects/<slug>.<ext> at build time, so pages only render an
 * <Image>/<video> when the file really exists. Otherwise they show a placeholder.
 */
export function findProjectMedia(slug: string): ProjectMediaFile | null {
  const dir = path.join(process.cwd(), "public", "projects");
  for (const [ext, type] of MEDIA_TYPES) {
    if (existsSync(path.join(dir, `${slug}.${ext}`))) {
      return { type, src: `/projects/${slug}.${ext}` };
    }
  }
  return null;
}

/** True when the CV PDF exists in /public (download buttons are hidden otherwise). */
export function cvExists(cvPath: string) {
  return existsSync(path.join(process.cwd(), "public", cvPath.replace(/^\//, "")));
}
