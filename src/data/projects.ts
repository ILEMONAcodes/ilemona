import type { Project } from "./types";

export const projects: Project[] = [
  {
    name: "ThinkBee",
    slug: "thinkbee",
    description: "AI-assisted tool for beekeepers and farmers to manage hives, track health, and optimize honey production.",
    domain: "AI/ML & Applied AI",
    status: "Live",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "FastAPI", "PostgreSQL", "Supabase", "Vercel"],
    liveUrl: "https://mythinkbee.com",
    repoUrl: "https://github.com/ILEMONAcodes/ThinkBee",
    coverImage: "/project-covers/thinkbee.webp",
    caseStudy: {
      problem: "Beekeepers and farmers struggle to track hive health, manage inspections, and optimize honey production without specialized tools.",
      solution: "A full-stack web application with AI-assisted hive monitoring, inspection tracking, health analytics, and production forecasting — built with Next.js, FastAPI, and deployed on Vercel.",
      outcome: "Live platform helping beekeepers manage their operations more efficiently with data-driven insights."
    }
  },
  {
    name: "Macaney Solutions",
    slug: "macaney",
    description: "Website and web applications for a beekeeping business, from scoping to deployment on Vercel.",
    domain: "Full-Stack Web Applications",
    status: "Live",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    liveUrl: "https://macaney.com",
    repoUrl: "https://github.com/ILEMONAcodes/macaney",
    coverImage: "/project-covers/macaney.webp",
    caseStudy: {
      problem: "Beekeeping business needed a professional web presence and custom applications to manage their operations.",
      solution: "Designed and developed a complete web platform including marketing site, customer portal, and internal tools — all deployed on Vercel with modern Next.js architecture.",
      outcome: "Production-ready web platform serving the beekeeping business with scalable architecture."
    }
  },
  {
    name: "Kof’a",
    slug: "kofa",
    description: "Kof’a is a managed property marketplace for Nigeria. Landlords submit properties, staff verify and publish them, and tenants and buyers can search, enquire and book inspections.",
    domain: "Full-Stack Web Applications",
    status: "Live",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    liveUrl: "https://frontend-lemon-psi-84.vercel.app",
    repoUrl: "https://github.com/ILEMONAcodes/kofa",
    coverImage: "/project-covers/kofa.webp",
    caseStudy: {
      problem: "Landlords need a way to submit properties, while tenants and buyers need a way to find verified listings and arrange inspections.",
      solution: "Built a managed marketplace where staff review and publish property submissions. Tenants and buyers can search listings, send enquiries, and book inspections.",
      outcome: "A single platform for property submission, verification, discovery, and inspection booking in Nigeria."
    }
  },
  {
    name: "WhatsApp AI Employee (BizAgent)",
    slug: "whatsapp-ai-employee",
    description: "WhatsApp AI employee for small businesses handling customer enquiries, bookings, and follow-ups autonomously via FastAPI backend and React dashboard.",
    domain: "AI/ML & Applied AI",
    status: "In Progress",
    stack: ["Python", "FastAPI", "React", "TypeScript", "WhatsApp Business API", "LLM", "PostgreSQL"],
    liveUrl: "TODO",
    repoUrl: "https://github.com/ILEMONAcodes/ThinkBee",
    coverImage: "/whatsapp-ai-employee.svg",
    caseStudy: {
      problem: "Small businesses struggle to handle customer enquiries, bookings, and follow-ups 24/7 without dedicated staff.",
      solution: "An autonomous WhatsApp AI employee that handles conversations end-to-end — built with FastAPI backend, React dashboard for monitoring, and LLM-powered conversation management.",
      outcome: "AI system reducing human workload for routine conversations while maintaining quality customer interactions."
    }
  },
  {
    name: "FAVED Pest Detection",
    slug: "faved-pest-detection",
    description: "AI-powered crop health assistant for smallholder farmers: detects diseases and pests in maize and cocoa from a single photo using YOLO11, then gives treatment and prevention advice in English, Yoruba, Igbo, and Hausa.",
    domain: "AI/ML & Applied AI",
    status: "Live",
    stack: ["Python", "YOLO11", "FastAPI", "Next.js", "React", "TypeScript", "Computer Vision", "Vercel"],
    liveUrl: "https://faved-pest-detection.vercel.app",
    repoUrl: "https://github.com/ILEMONAcodes/FAVED-pest-detection",
    coverImage: "/project-covers/faved-pest-detection.webp",
    caseStudy: {
      problem: "Smallholder farmers in Nigeria lack access to timely, accurate crop disease diagnosis and treatment advice in local languages.",
      solution: "A mobile-first web app using YOLO11 for real-time pest/disease detection from photos, with multilingual treatment recommendations (English, Yoruba, Igbo, Hausa) — deployed on Vercel.",
      outcome: "Live tool empowering farmers with instant, accessible crop health diagnostics in their native languages."
    }
  },
  {
    name: "Deoluxe",
    slug: "deoluxe",
    description: "Full-stack web application for a luxury/service business.",
    domain: "Full-Stack Web Applications",
    status: "Live",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    liveUrl: "https://deoluxe.vercel.app",
    repoUrl: "https://github.com/ILEMONAcodes/Deoluxe",
    coverImage: "/project-covers/deoluxe.webp",
    caseStudy: {
      problem: "Service business needed a modern web platform to showcase offerings and manage customer interactions.",
      solution: "Built a complete full-stack application with Next.js, featuring responsive design, contact forms, and service showcase — deployed on Vercel.",
      outcome: "Production web application serving the business with clean architecture and modern UX."
    }
  },
  {
    name: "RedFlames",
    slug: "redflames",
    description: "Web application with modern frontend and backend architecture.",
    domain: "Full-Stack Web Applications",
    status: "Live",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    liveUrl: "https://redflames.vercel.app",
    repoUrl: "https://github.com/ILEMONAcodes/redflames",
    coverImage: "/project-covers/redflames.webp",
    caseStudy: {
      problem: "Need for a performant, well-architected web application with clean codebase and modern practices.",
      solution: "Developed a full-stack application following best practices for Next.js, TypeScript, and component architecture — optimized for performance and maintainability.",
      outcome: "Live application demonstrating modern full-stack development patterns."
    }
  },
  {
    name: "Aria",
    slug: "aria-voice-assistant",
    description: "Voice assistant using speech input, LLM, and backend services to automate everyday office tasks.",
    domain: "AI/ML & Applied AI",
    status: "In Progress",
    stack: ["Python", "LLM", "Speech-to-Text", "FastAPI", "Backend Services"],
    liveUrl: "TODO",
    repoUrl: "TODO",
    coverImage: "/aria-voice-assistant.svg",
    caseStudy: {
      problem: "Office workers spend significant time on repetitive administrative tasks that could be automated.",
      solution: "A voice-first assistant that accepts speech input, processes requests through an LLM with backend service integrations, and executes multi-step office automation workflows.",
      outcome: "Reduces manual effort on routine tasks like scheduling, document processing, and information retrieval."
    }
  },
  {
    name: "COAXIS",
    slug: "coaxis-saas",
    description: "Full-stack SaaS platform for task assignment, tracking, in-app chat, and work follow-ups.",
    domain: "Full-Stack Web Applications",
    status: "Live",
    stack: ["FastAPI", "PostgreSQL", "Supabase", "Next.js", "React", "TypeScript"],
    liveUrl: "TODO",
    repoUrl: "TODO",
    coverImage: "/coaxis-saas.svg",
    caseStudy: {
      problem: "Teams need a unified platform for task management, real-time communication, and accountability tracking.",
      solution: "A SaaS platform with task assignment and tracking, in-app chat for collaboration, work follow-up system, and role-based access control — all built with a modern full-stack architecture.",
      outcome: "Deployed platform enabling teams to manage work end-to-end with integrated communication."
    }
  },
  {
    name: "Deemachiz Store",
    slug: "deemachiz",
    description: "Modern e-commerce web application engineered with Next.js, React, and Tailwind CSS. Features dynamic auth management, responsive cart workflows, and seamless backend API integration.",
    domain: "Full-Stack Web Applications",
    status: "Live",
    stack: ["Next.js", "React", "Tailwind CSS"],
    liveUrl: "https://deemachiz-frontend.vercel.app/",
    repoUrl: "https://github.com/ILEMONAcodes/deemachiz_frontend",
    coverImage: "/project-covers/deemachiz.webp",
    caseStudy: {
      problem: "A bedding store needed a responsive storefront connected to its backend.",
      solution: "Built the storefront with Next.js, React, and Tailwind CSS, with authentication, cart workflows, and backend API integration.",
      outcome: "A live storefront for browsing bedding products and managing a shopping cart."
    }
  },
  {
    name: "Kayceelaw Properties",
    slug: "klp",
    description: "A full-stack real estate engine built with Next.js, TypeScript, and Tailwind CSS. It features property listing showcases, dynamic search filters, interactive inspection booking, and an agent workflow pipeline.",
    domain: "Full-Stack Web Applications",
    status: "Live",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://klp-xi.vercel.app/",
    repoUrl: "https://github.com/ILEMONAcodes/klp",
    coverImage: "/project-covers/klp.webp",
    caseStudy: {
      problem: "Property seekers needed to browse listings and book inspections, and agents needed a workflow for managing enquiries.",
      solution: "Built property showcases, search filters, inspection booking, and an agent workflow with Next.js, TypeScript, and Tailwind CSS.",
      outcome: "A live platform bringing property discovery, inspection scheduling, and agent workflows together."
    }
  },
  {
    name: "Riparo Real Estate & Construction",
    slug: "riparo",
    description: "Riparo Real Estate & Construction is a digital platform delivering verified, high-yield land and luxury property investments across Nigeria. Built with Next.js, React, and Tailwind CSS, it connects buyers with premium portfolios while featuring a built-in Admin Portal for full management of listings, agent approvals, and client leads.",
    domain: "Full-Stack Web Applications",
    status: "Live",
    stack: ["Next.js", "React", "Tailwind CSS"],
    liveUrl: "https://riparo.vercel.app/",
    repoUrl: "https://github.com/ILEMONAcodes/riparo",
    coverImage: "/project-covers/riparo.webp",
    caseStudy: {
      problem: "Riparo needed a public investment portfolio and a staff portal for managing listings, agents, and client enquiries.",
      solution: "Built a property showcase with Next.js, React, and Tailwind CSS, plus an admin portal for listings, agent approvals, and client leads.",
      outcome: "A live platform where buyers can explore Nigerian developments and staff can manage listings and leads."
    }
  }
];

export function getProjectsByDomain() {
  const grouped: Record<string, Project[]> = {};
  for (const project of projects) {
    if (!grouped[project.domain]) grouped[project.domain] = [];
    grouped[project.domain].push(project);
  }
  return grouped;
}

export function getLiveProjects() {
  return projects.filter(p => p.status === "Live");
}

export function getInProgressProjects() {
  return projects.filter(p => p.status === "In Progress");
}

export function getProjectBySlug(slug: string) {
  return projects.find(p => p.slug === slug);
}

export function getAllStacks() {
  const stacks = new Set<string>();
  for (const project of projects) {
    for (const tech of project.stack) stacks.add(tech);
  }
  return Array.from(stacks).sort();
}
