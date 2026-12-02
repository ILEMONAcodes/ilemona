import { Metadata } from "next";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { projects, getProjectsByDomain } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";
import Link from "next/link";

export const metadata: Metadata = {
  title: "All Projects | Solomon Ilemona Samuel",
  description: "Browse all projects by Solomon Ilemona Samuel — backend systems, full-stack applications, AI/ML tools, and Web3 projects.",
};

export default function ProjectsPage() {
  const groupedProjects = getProjectsByDomain();
  const domains = Object.keys(groupedProjects);

  return (
    <>
      <Navigation />
      <main className="min-h-screen">
        <section className="hero-pt mx-auto max-w-[53rem] px-6 pb-16" aria-labelledby="all-projects-heading">
          <div>
            <div className="mb-12">
              <h1 id="all-projects-heading" className="hero-name">
                All Projects
              </h1>
              <p className="text-muted-foreground">
                {projects.length} projects across {domains.length} domains.
              </p>
            </div>

            <nav className="mb-12 flex flex-wrap gap-2" aria-label="Project domains">
              {domains.map((domain, index) => (
                <Link
                  key={domain}
                  href={`#domain-${index + 1}`}
                  className="px-4 py-2 text-sm font-medium border border-border text-foreground/70 rounded-full hover:bg-muted transition-colors"
                >
                  {domain}
                </Link>
              ))}
            </nav>

            {domains.map((domain, domainIndex) => (
              <div key={domain} id={`domain-${domainIndex + 1}`} className="mb-16 scroll-mt-28">
                <h2 className="text-2xl font-semibold text-foreground mb-6 pb-2 border-b border-border">
                  {domain}
                </h2>
                <div className="grid sm:grid-cols-2 gap-6">
                  {groupedProjects[domain].map((project, projectIndex) => (
                    <ProjectCard key={project.slug} project={project} index={projectIndex} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
