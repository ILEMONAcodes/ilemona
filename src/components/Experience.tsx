"use client";

import { motion } from "framer-motion";
import { experience } from "@/data/experience";

export function Experience() {
  return (
    <section id="experience" className="container-custom section-py w-full" aria-labelledby="experience-heading">
      <motion.div
        className="w-full border-t border-border pt-9 md:pt-12"
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <h2 id="experience-heading" className="section-subheading mb-[40px]">
          Work Experience
        </h2>
        <div className="flex w-full flex-col divide-y divide-border">
          {experience.map((exp, index) => (
            <motion.div
              key={`${exp.company}-${exp.role}`}
              className="experience-row py-4"
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="experience-date">
                {exp.dateRange}
              </div>
              <div className="experience-role-company">
                <div className="text-[16px] text-foreground font-medium">
                  {exp.role} <span className="text-muted-foreground">at</span>
                </div>
                <div className="experience-badge">
                  <span>{exp.company}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
