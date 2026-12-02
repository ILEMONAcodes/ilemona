"use client";

import Link from "next/link";
import { profile } from "@/data/profile";

export function Navigation() {
  const navLinks = [
    { href: profile.links.twitter, label: "Twitter", icon: "twitter", external: true },
    { href: profile.links.github, label: "Github", icon: "github", external: true },
    { href: profile.links.resume, label: "Download résumé (PDF)", icon: "resume", download: "Solomon_Ilemona_Samuel_Resume.pdf" },
  ];

  return (
    <nav className="nav-glass" aria-label="Main navigation">
      <div className="nav-glass-wrapper">
        <div className="nav-glass-effect" />
        <div className="nav-glass-tint" />
        <div className="nav-glass-shine" />
        <div className="nav-glass-text">
          <div className="flex items-center">
            <Link
              href="/"
              className="nav-link group"
              aria-label="Home"
            >
              <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 22V12h6v10" />
              </svg>
              <span className="nav-tooltip">Home</span>
            </Link>
            <div className="h-5 w-[1px] bg-zinc-200 md:mx-2 dark:bg-zinc-800" />
          </div>
          <div className="flex items-center">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                download={link.download}
                className="nav-link group"
                aria-label={link.label}
              >
                {link.icon === "twitter" && (
                  <svg stroke="currentColor" fill="currentColor" strokeWidth={0} viewBox="0 0 16 16" height="17" width="17">
                    <path d="M12.6.75h2.454l-5.36 6.142L16 15.25h-4.937l-3.867-5.07-4.425 5.07H.316l5.733-6.57L0 .75h5.063l3.495 4.633L12.601.75Zm-.86 13.028h1.36L4.323 2.145H2.865z" />
                  </svg>
                )}
                {link.icon === "github" && (
                  <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 22v-4a4.8 4.8 0 00-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 004 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                    <path d="M9 18c-4.51 2-5-2-7-2" />
                  </svg>
                )}
                {link.icon === "resume" && (
                  <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V7Z" />
                    <path d="M14 2v4a2 2 0 002 2h4" />
                    <path d="M10 9H8" />
                    <path d="M16 13H8" />
                    <path d="M16 17H8" />
                  </svg>
                )}
                <span className="nav-tooltip">{link.label}</span>
              </a>
            ))}
            <div className="h-5 w-[1px] bg-zinc-200 md:mx-2 dark:bg-zinc-800" />
          </div>
          <Link href="/projects" className="btn-primary ml-1">Projects</Link>
        </div>
      </div>
    </nav>
  );
}
