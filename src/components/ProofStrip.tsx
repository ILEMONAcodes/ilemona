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
      <motion.dl
        className="grid grid-cols-3 gap-3 border-y border-border py-5 md:gap-6"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            className="flex flex-col-reverse items-start gap-1"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
          >
            <dt className="text-sm text-muted-foreground">
              {stat.label}
            </dt>
            <dd className="text-xl font-bold tabular-nums md:text-2xl">{stat.value}</dd>
          </motion.div>
        ))}
      </motion.dl>
    </section>
  );
}
