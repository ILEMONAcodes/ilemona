import { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { getProjectBySlug, projects } from "@/data/projects";
import Link from "next/link";
import Image from "next/image";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: `${project.name} | Solomon Ilemona Samuel`,
    description: project.description,
    openGraph: {
      title: project.name,
      description: project.description,
      type: "website",
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const statusColors = {
    Live: "bg-green-500/20 text-green-400 border-green-500/30",
    "In Progress": "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    Archived: "bg-gray-500/20 text-gray-400 border-gray-500/30",
  };

  return (
    <>
      <Navigation />
      <main className="min-h-screen pt-20">
        <article className="px-6 py-16" aria-labelledby="project-title">
          <div className="max-w-7xl mx-auto">
            <Link
              href="/projects"
              className="inline-flex items-center gap-1 text-sm font-medium text-foreground/60 hover:text-foreground transition-colors mb-8"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Projects
            </Link>

            <header className="mb-12">
              <div className="flex items-center gap-3 mb-4">
                <span className={`px-3 py-1 text-sm font-medium rounded-full border ${statusColors[project.status]}`}>
                  {project.status}
                </span>
                <span className="text-sm text-foreground/50">{project.domain}</span>
              </div>
              <h1 id="project-title" className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
                {project.name}
              </h1>
              <p className="text-xl text-foreground/70 max-w-3xl">{project.description}</p>
            </header>

            <div className="grid lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2 space-y-12">
                <section aria-labelledby="cover-heading">
                  <h2 id="cover-heading" className="sr-only">Project Cover</h2>
                  <div className="relative aspect-video overflow-hidden rounded-xl border border-border bg-muted">
                    {project.coverImage !== "TODO" ? (
                      <Image
                        src={project.coverImage}
                        alt={`${project.name} cover image`}
                        fill
                        unoptimized={project.coverImage.startsWith("/")}
                        className="object-cover object-top"
                        priority
                        sizes="(max-width: 1024px) 100vw, 66vw"
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full text-foreground/30">
                        <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                    )}
                  </div>
                </section>

                <section aria-labelledby="problem-heading">
                  <h2 id="problem-heading" className="text-2xl font-semibold text-foreground mb-4">Problem</h2>
                  <p className="text-foreground/70 leading-relaxed">{project.caseStudy.problem}</p>
                </section>

                <section aria-labelledby="solution-heading">
                  <h2 id="solution-heading" className="text-2xl font-semibold text-foreground mb-4">What I Built</h2>
                  <p className="text-foreground/70 leading-relaxed">{project.caseStudy.solution}</p>
                </section>

                <section aria-labelledby="outcome-heading">
                  <h2 id="outcome-heading" className="text-2xl font-semibold text-foreground mb-4">Outcome</h2>
                  <p className="text-foreground/70 leading-relaxed">{project.caseStudy.outcome}</p>
                </section>

                <section aria-labelledby="stack-heading">
                  <h2 id="stack-heading" className="text-2xl font-semibold text-foreground mb-4">Tech Stack</h2>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-sm font-medium bg-muted text-foreground/70 rounded-full border border-border"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </section>
              </div>

              <aside className="space-y-6">
                <div className="border border-border rounded-xl p-6 bg-card sticky top-24">
                  <h3 className="text-lg font-semibold text-foreground mb-4">Links</h3>
                  <div className="space-y-3">
                    {project.liveUrl !== "TODO" && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 px-4 py-3 border border-border rounded-lg hover:border-primary/50 hover:bg-muted transition-colors group"
                      >
                        <svg className="w-5 h-5 text-foreground/50 group-hover:text-primary transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                        <span className="font-medium text-foreground">View Live</span>
                        <svg className="w-4 h-4 text-foreground/40 ml-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </a>
                    )}
                    {project.repoUrl !== "TODO" && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 px-4 py-3 border border-border rounded-lg hover:border-primary/50 hover:bg-muted transition-colors group"
                      >
                        <svg className="w-5 h-5 text-foreground/50 group-hover:text-primary transition-colors" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                        </svg>
                        <span className="font-medium text-foreground">View Code</span>
                        <svg className="w-4 h-4 text-foreground/40 ml-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </a>
                    )}
                    {project.liveUrl === "TODO" && project.repoUrl === "TODO" && (
                      <p className="text-foreground/50 text-sm">Links will be added when the project is public.</p>
                    )}
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
