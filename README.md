# Solomon Ilemona Samuel — Portfolio

Personal portfolio website built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Deployment**: Vercel

## Project Structure

```
├── src/
│   ├── app/
│   │   ├── page.tsx                 # Home page (all sections)
│   │   ├── layout.tsx               # Root layout with providers
│   │   ├── globals.css              # Global styles + CSS variables
│   │   ├── projects/
│   │   │   ├── page.tsx             # All projects listing
│   │   │   └── [slug]/page.tsx      # Individual project case study
│   │   ├── sitemap.ts               # Auto-generated sitemap
│   │   └── robots.ts                # Robots.txt
│   ├── components/
│   │   ├── Navigation.tsx           # Fixed top nav
│   │   ├── Hero.tsx                 # Hero section with profile photo
│   │   ├── ProofStrip.tsx           # Stats strip (computed from data)
│   │   ├── WhatIBuild.tsx           # Domain cards
│   │   ├── Projects.tsx             # Projects grid by domain
│   │   ├── ProjectCard.tsx          # Individual project card
│   │   ├── Experience.tsx           # Timeline experience
│   │   ├── Skills.tsx               # Grouped skills
│   │   ├── CTA.tsx                  # Contact CTA
│   │   ├── Footer.tsx               # Footer with social links
│   │   └── WhatsAppLink.tsx         # WhatsApp contact link
│   └── data/
│       ├── profile.ts               # Identity, about, links, domains
│       ├── projects.ts              # All projects + helpers
│       ├── experience.ts            # Work experience
│       ├── skills.ts                # Grouped skills
│       └── types.ts                 # TypeScript interfaces
├── public/                          # Static assets (images, favicon, manifest)
├── docs/
│   └── DESIGN_TOKENS.md             # Design tokens from reference site
└── package.json
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm or pnpm

### Installation

```bash
# Clone and install dependencies
cd ilemona
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build

```bash
npm run build
npm run start
```

### Lint

```bash
npm run lint
```

## Deployment (Vercel)

1. Push to GitHub
2. Import project in Vercel
3. Deploy

Vercel will automatically detect Next.js and configure the build.

## Customization

### Content

All content lives in `/src/data/`:

- `profile.ts` — Identity, about paragraphs, domains, social links
- `projects.ts` — Project list with case studies
- `experience.ts` — Work history
- `skills.ts` — Grouped skill tags

Edit these files to update the site without touching components.

### Design Tokens

Design tokens (colors, fonts, spacing) captured from the reference site are in `docs/DESIGN_TOKENS.md`. CSS variables in `globals.css` control theming.

### Adding Projects

Add a new entry to `projects.ts` following the existing schema. The project will automatically appear in:
- Home page projects grid (grouped by domain)
- `/projects` listing page
- Its own case study page at `/projects/[slug]`

## Contact

The floating WhatsApp button and the contact section use the links in `src/data/profile.ts`.

## Performance Targets

- Lighthouse: Performance, Accessibility, SEO all 90+
- Responsive at 360px, 768px, 1280px+
- Optimized images with `next/image`
- Static generation where possible

## License

MIT — feel free to use as a template for your own portfolio.