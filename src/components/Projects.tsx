import Link from "next/link";
import { getProjectBySlug } from "@/data/projects";
import type { Project } from "@/data/types";
import { ProjectCard } from "./ProjectCard";
import { PixelWordmark } from "./PixelWordmark";

const featuredSlugs = [
  "redflames",
  "deoluxe",
  "kofa",
  "thinkbee",
  "macaney",
  "faved-pest-detection",
];

export const featuredProjects = featuredSlugs
  .map(getProjectBySlug)
  .filter((project): project is Project => project !== undefined);

export function Projects() {
  return (
    <section id="work" className="section-py mx-auto w-full max-w-[53rem] scroll-mt-24 px-6 pb-0 md:pb-0" aria-labelledby="projects-heading">
      <h2 id="projects-heading" className="section-heading mx-auto mb-9 max-w-[24ch] text-center md:mb-14">
        Here&apos;s what I&apos;ve been working on.
      </h2>
      <div className="grid gap-6 sm:grid-cols-2 md:gap-8">
        {featuredProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} featured />
        ))}
      </div>
      <div className="mt-9 flex justify-center">
        <Link href="/projects" className="btn-primary">View All Projects</Link>
      </div>
      <PixelWordmark />
    </section>
  );
}
