import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { ProofStrip } from "@/components/ProofStrip";
import { WhatIBuild } from "@/components/WhatIBuild";
import { featuredProjects, Projects } from "@/components/Projects";
import { ProjectGallery } from "@/components/ProjectGallery";
import { Experience } from "@/components/Experience";
import { Skills } from "@/components/Skills";
import { Community } from "@/components/Community";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen flex flex-col relative items-center mx-auto">
        <div className="fixed top-0 bottom-0 w-full pointer-events-none">
          <div className="relative mx-auto max-w-[53rem] h-full">
            <div className="absolute left-0 top-0 h-screen w-[1px] bg-[var(--border-subtle)]" />
            <div className="absolute right-0 top-0 h-screen w-[1px] bg-[var(--border-subtle)]" />
          </div>
        </div>
        <Hero />
        <ProjectGallery projects={featuredProjects} />
        <ProofStrip />
        <WhatIBuild />
        <Projects />
        <Skills />
        <Community />
        <Experience />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
