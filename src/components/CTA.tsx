"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import { WhatsAppLink } from "./WhatsAppLink";

export function CTA() {
  return (
    <section id="contact" className="cta-section" aria-labelledby="cta-heading">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/doodle.svg')" }} />
      </div>
      <div className="relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.h2
            id="cta-heading"
            className="cta-heading"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Let&apos;s work together
          </motion.h2>
          <motion.p
            className="cta-subtext"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Have a project in mind? Tell me what you&apos;re building.
          </motion.p>
          <motion.div
            className="flex w-full flex-wrap items-center justify-center gap-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <WhatsAppLink />
            <a
              href={`mailto:${profile.links.email}`}
              className="inline-flex rounded-xl border border-border px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
            >
              Send Email
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
