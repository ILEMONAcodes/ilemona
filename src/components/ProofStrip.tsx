"use client";

import { motion } from "framer-motion";
import { projects, getLiveProjects, getAllStacks } from "@/data/projects";

export function ProofStrip() {
  const stats = [
    { value: projects.length, label: "Projects" },
    { value: getLiveProjects().length, label: "Live projects" },
    { value: getAllStacks().length, label: "Technologies" },
  ];

  return (
    <section className="container-custom w-full" aria-label="Portfolio statistics">
      <dl className="grid grid-cols-3 gap-3 border-y border-border py-5 md:gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            className="flex flex-col-reverse items-start gap-1"
            initial={{ y: 8 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <dt className="text-sm text-muted-foreground">
              {stat.label}
            </dt>
            <dd className="text-xl font-bold tabular-nums md:text-2xl">{stat.value}</dd>
          </motion.div>
        ))}
      </dl>
    </section>
  );
}
