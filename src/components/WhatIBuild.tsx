"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";

export function WhatIBuild() {
  return (
    <section id="about" className="container-custom section-py w-full" aria-labelledby="about-heading">
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <h2 id="about-heading" className="section-subheading mb-6">About Me</h2>
        <div className="space-y-4 leading-relaxed text-muted-foreground">
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div id="what-i-build" className="mt-10 border-t border-border pt-8">
          <h3 className="text-xl font-semibold tracking-tight">What I Build</h3>
          <dl className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {profile.domains.map((domain, index) => (
              <motion.div
                key={domain.title}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: 0.1 + index * 0.08 }}
              >
                <dt className="font-semibold">{domain.title}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">{domain.description}</dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </motion.div>
    </section>
  );
}
