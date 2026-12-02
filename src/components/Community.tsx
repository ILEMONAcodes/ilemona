"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { profile } from "@/data/profile";

export function Community() {
  const sectionRef = useRef<HTMLElement>(null);
  const { introduction, videos } = profile.community;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const video = entry.target;
        if (!(video instanceof HTMLVideoElement)) continue;

        if (entry.isIntersecting && entry.intersectionRatio >= 0.25) {
          void video.play().catch(() => {
            // The native controls are available when autoplay is blocked.
          });
        } else {
          video.pause();
        }
      }
    }, { threshold: 0.25 });

    section.querySelectorAll("video").forEach((video) => observer.observe(video));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="community" className="container-custom w-full scroll-mt-24 pb-14 md:pb-24" aria-labelledby="community-heading">
      <motion.div
        className="border-t border-border pt-9 md:pt-12"
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <h2 id="community-heading" className="section-subheading mb-4">Community Building</h2>
        <p className="max-w-[62ch] leading-relaxed text-muted-foreground">{introduction}</p>
        <div className="mt-7 grid items-start gap-5 sm:grid-cols-2">
          {videos.map((video, index) => (
            <motion.div
              key={video.mediaPath}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="min-w-0 rounded-2xl border border-border bg-card p-4"
            >
              <h3 className="mb-3 text-base font-semibold">{video.title}</h3>
              <video
                aria-label={video.title}
                poster={`${video.mediaPath}.jpg`}
                width={video.width}
                height={video.height}
                controls
                muted
                loop
                playsInline
                preload="none"
                className="block max-h-[440px] w-full rounded-xl bg-background object-contain"
              >
                <source src={`${video.mediaPath}.webm`} type="video/webm" />
                <source src={`${video.mediaPath}.mp4`} type="video/mp4" />
              </video>
              <a
                href={video.original}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
              >
                Watch on {video.platform}
              </a>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
