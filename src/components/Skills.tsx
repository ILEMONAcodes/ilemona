"use client";

import { motion } from "framer-motion";
import { skills } from "@/data/skills";

export function Skills() {
  return (
    <section id="skills" className="container-custom section-py w-full" aria-labelledby="skills-heading">
      <motion.div
        className="mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 id="skills-heading" className="section-subheading">
          Skills &amp; Stack
        </h2>
      </motion.div>

      <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
        {skills.map((category, index) => (
          <motion.div
            key={category.category}
            className="border-t border-border pt-5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <h3 className="text-lg font-semibold text-foreground mb-4">{category.category}</h3>
            <div className="flex flex-wrap gap-2">
              {category.items.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 text-sm font-medium bg-[var(--secondary)] text-[var(--secondary-foreground)] rounded-full border border-[var(--border)]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
