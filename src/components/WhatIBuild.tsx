import { profile } from "@/data/profile";

export function WhatIBuild() {
  return (
    <section id="about" className="container-custom section-py w-full" aria-labelledby="about-heading">
      <h2 id="about-heading" className="section-subheading mb-6">About Me</h2>
      <div className="space-y-4 leading-relaxed text-muted-foreground">
        {profile.about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <div id="what-i-build" className="mt-10 border-t border-border pt-8">
        <h3 className="text-xl font-semibold tracking-tight">What I Build</h3>
        <dl className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2">
          {profile.domains.map((domain) => (
            <div key={domain.title}>
              <dt className="font-semibold">{domain.title}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">{domain.description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
