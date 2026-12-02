export interface Project {
  name: string;
  slug: string;
  description: string;
  domain: string;
  status: "Live" | "In Progress" | "Archived";
  stack: string[];
  liveUrl: string;
  repoUrl: string;
  coverImage: string;
  caseStudy: {
    problem: string;
    solution: string;
    outcome: string;
  };
}

export interface Experience {
  dateRange: string;
  role: string;
  company: string;
  notes: string;
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface Profile {
  name: string;
  handle: string;
  headline: string;
  tagline: string;
  location: string;
  photo: string;
  illustratedPhoto: string;
  about: string[];
  domains: {
    title: string;
    description: string;
  }[];
  links: {
    github: string;
    twitter: string;
    linkedin: string;
    instagram: string;
    email: string;
    whatsapp: string;
    resume: string;
  };
}
