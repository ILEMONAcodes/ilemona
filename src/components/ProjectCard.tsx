"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import type { Project } from "@/data/types";

interface ProjectCardProps {
  project: Project;
  index?: number;
  featured?: boolean;
}

export function ProjectCard({ project, index = 0, featured = false }: ProjectCardProps) {
  const statusColors = {
    Live: "bg-green-50 text-green-800 border-green-200 dark:bg-[#10271b] dark:text-emerald-300 dark:border-emerald-900",
    "In Progress": "bg-amber-50 text-amber-800 border-amber-200 dark:bg-[#2c2110] dark:text-amber-300 dark:border-amber-900",
    Archived: "bg-gray-100 text-gray-700 border-gray-200 dark:bg-muted dark:text-muted-foreground dark:border-border",
  };

  return (
    <motion.article
      className={`project-card group${featured ? " project-card-featured" : ""}`}
      initial={{ y: 12 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <div className="project-image">
        {project.coverImage !== "TODO" ? (
          <Image
            src={project.coverImage}
            alt=""
            fill
            unoptimized={project.coverImage.startsWith("/")}
            className="object-cover object-top transition-transform duration-700 motion-safe:group-hover:scale-105"
          />
        ) : (
          <div className="flex items-center justify-center h-full w-full text-foreground/30">
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}
        {!featured && (
          <div className="absolute top-3 right-3">
            <span className={`px-2.5 py-1 text-xs font-medium rounded-full border ${statusColors[project.status]}`}>
              {project.status}
            </span>
          </div>
        )}
      </div>

      <div className="project-content">
        <h3 className="project-title">{project.name}</h3>
        <p className="project-description">{project.description}</p>
        {!featured && (
          <div className="mt-4 flex flex-wrap gap-1.5" aria-label="Tech stack">
            {project.stack.slice(0, 5).map((tech) => (
              <span key={tech} className="px-2 py-0.5 text-xs font-medium bg-muted text-foreground/70 rounded">
                {tech}
              </span>
            ))}
            {project.stack.length > 5 && (
              <span className="px-2 py-0.5 text-xs font-medium bg-muted text-foreground/50 rounded">
                +{project.stack.length - 5}
              </span>
            )}
          </div>
        )}
        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-5">
          <Link
            href={`/projects/${project.slug}`}
            className="project-button"
            aria-label={`View Project: ${project.name}`}
          >
            View Project
          </Link>
          {!featured && project.liveUrl !== "TODO" && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-foreground/60 hover:text-foreground transition-colors"
              aria-label={`View ${project.name} live`}
            >
              Live
            </a>
          )}
          {!featured && project.repoUrl !== "TODO" && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-foreground/60 hover:text-foreground transition-colors"
              aria-label={`View ${project.name} repository`}
            >
              Code
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
