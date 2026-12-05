"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export type ProjectMediaFile = { type: "image" | "gif" | "video"; src: string };

const zoom =
  "transition-transform duration-500 ease-[var(--ease-smooth)] group-hover:scale-[1.03] motion-reduce:group-hover:scale-100";

/** Muted, looping clip that only plays while on screen (and never for reduced motion). */
function AutoplayVideo({
  src,
  label,
  onError,
}: {
  src: string;
  label: string;
  onError: () => void;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={label}
      onError={onError}
      className={cn("absolute inset-0 size-full object-cover", zoom)}
    />
  );
}

/**
 * 16:9 media area for a project card: an image (next/image), a GIF or a short MP4.
 * Shows a clean placeholder until a file exists in /public/projects (or if it fails).
 */
export function ProjectMedia({
  name,
  media,
  sizes = "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw",
  priority = false,
  children,
}: {
  name: string;
  media: ProjectMediaFile | null;
  sizes?: string;
  /** Load immediately (use for the main image above the fold). */
  priority?: boolean;
  children?: React.ReactNode;
}) {
  const [failed, setFailed] = useState(false);
  const show = media && !failed;

  return (
    <div className="border-border bg-surface relative aspect-video overflow-hidden rounded-xl border">
      {show && media.type === "video" ? (
        <AutoplayVideo src={media.src} label={`${name} demo`} onError={() => setFailed(true)} />
      ) : show ? (
        <Image
          src={media.src}
          alt={`Screenshot of ${name}`}
          fill
          sizes={sizes}
          priority={priority}
          unoptimized={media.type === "gif"}
          onError={() => setFailed(true)}
          className={cn("object-cover object-top", zoom)}
        />
      ) : (
        <div
          aria-hidden="true"
          className={cn(
            "from-secondary via-surface to-muted absolute inset-0 grid place-items-center bg-gradient-to-br px-6",
            zoom,
          )}
        >
          <span className="text-foreground/55 text-center text-lg font-semibold tracking-tight text-balance">
            {name}
          </span>
        </div>
      )}
      {children}
    </div>
  );
}
