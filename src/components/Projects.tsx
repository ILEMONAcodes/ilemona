"use client";

import Link from "next/link";
import { motion } from "framer-motion";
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
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <h2 id="projects-heading" className="section-heading mx-auto mb-9 max-w-[24ch] text-center md:mb-14">
          Here&apos;s what I&apos;ve been working on.
        </h2>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="grid gap-6 sm:grid-cols-2 md:gap-8">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <ProjectCard project={project} featured />
            </motion.div>
          ))}
        </div>
        <div className="mt-9 flex justify-center">
          <Link href="/projects" className="btn-primary">View All Projects</Link>
        </div>
      </motion.div>
      <PixelWordmark />
    </section>
  );
}
