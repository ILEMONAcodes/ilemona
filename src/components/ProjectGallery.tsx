"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Project } from "@/data/types";

type GalleryProject = Pick<Project, "slug" | "name" | "coverImage">;

export function ProjectGallery({ projects }: { projects: GalleryProject[] }) {
  const [paused, setPaused] = useState(false);

  return (
    <section className="relative w-full min-w-0 bg-background" aria-label="Live project showcase">
      <div id="project-gallery" className="project-gallery" data-paused={paused}>
        <div className="project-gallery-track">
          {[false, true, true].map((copy, group) => (
            <ul
              key={group}
              className="project-gallery-group"
              aria-hidden={copy || undefined}
              data-copy={copy}
            >
              {projects.map((project) => (
                <li key={project.slug} className="project-gallery-item">
                  <Link
                    href={`/projects/${project.slug}`}
                    aria-label={`View ${project.name}`}
                    tabIndex={copy ? -1 : undefined}
                    className="grid h-full place-items-center rounded-[inherit] p-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] sm:p-8"
                  >
                    <Image
                      src={project.coverImage}
                      alt=""
                      width={1200}
                      height={675}
                      unoptimized
                      loading="eager"
                      className="aspect-video w-full rounded-xl border border-border object-cover shadow-md motion-safe:transition-transform motion-safe:hover:scale-[1.02]"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <div className="container-custom mt-1 flex justify-end motion-reduce:hidden">
        <button
          type="button"
          aria-controls="project-gallery"
          onClick={() => setPaused((value) => !value)}
          className="rounded-md px-2 py-1 text-sm text-muted-foreground hover:text-foreground"
        >
          {paused ? "Resume previews" : "Pause previews"}
        </button>
      </div>
    </section>
  );
}
