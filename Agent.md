PORTFOLIO.md: Build Brief for My AI Agent

Read this whole file before writing any code. It is the source of truth for the portfolio. Visual design comes from Reference A. Content structure comes from Reference B. My personal details live in the My Details section. Fill them in as we go.

1. Goal

Build my personal portfolio website.

Look and feel (UI/UX): match https://robinsonhonour.me/
Content structure and section order: follow https://itachir3birth.xyz/
Content itself: 100% mine. Never reuse text, images, project names, or bios from either reference.

Copy the design language and layout patterns, not the person.

2. Reference A: UI (robinsonhonour.me)

If you have browsing or screenshot tools, open the site and inspect it directly (colors, fonts, spacing, animations). Match what you see over what is written here. Use the observed patterns below as the baseline.

Layout patterns observed
Top nav: minimal text links (Home, social/GitHub, Resume, Blog). No heavy navbar chrome.
Hero: circular profile photo, very large headline in the form "Hey, I'm [Name]." with the name emphasized, a role line beneath ("Software Engineer"), then a short two-line tagline.
About: short paragraphs on the left or top, plus two image tiles with small handle captions (e.g. @handle).
Projects ("Here's What I've Been Up To"): a grid of cards. Each card has a title, a one-line description, and a "View Project" link. A "View All" link goes to a full projects page. Each project has its own detail page (/projects/[slug]).
Work Experience: a clean list. Each row shows the date range, then "Role at Company".
Decorative doodle/illustration between the experience and contact sections.
CTA block ("How Can I Help?"): a bold headline, a short invitation, and a "Send Message" button.
Footer: roman-numeral year (e.g. © MMXXVI), name, rights line, and a row of social icons (X, Instagram, GitHub, email).
Tech and behavior
Next.js (App Router) + TypeScript + Tailwind CSS.
Use next/image for all images.
Smooth scroll, subtle fade/slide-in on scroll (Framer Motion), tasteful hover states on cards.
Fully responsive (mobile first), light and dark friendly, accessible (semantic HTML, alt text, focus states, good contrast).
SEO: per-page metadata, Open Graph image (1200x630), Twitter card, canonical URL.
Not specified here (get from the live site)

Exact colors, fonts, spacing scale, and animation timing. Inspect the site and record what you find in docs/DESIGN_TOKENS.md before building components.

3. Reference B: Content Structure (itachir3birth.xyz)

Note: the page body of this site is client-rendered, so only its metadata could be read automatically. The structure below is based on that metadata and is the intended shape. If you can open the live site, verify against it and adjust the section order to match, then tell me what you changed.

What the metadata tells us
A one-line identity with several disciplines (e.g. "AI engineer, blockchain developer, security researcher").
A punchy personal motto under it ("Building 1% every day" style).
A one-line proof summary with numbers (project count, how many are live; "autonomous agents, on-chain systems, a drone").
Dark theme (#08090a background) with a technical, minimal feel.
Section order to build
Hero: name, multi-discipline title, motto, primary CTAs (View Work, Contact).
Proof strip: 3 to 4 stats (e.g. total projects, live projects, years building, stack count). Numbers must be real and computed from my project data, not invented.
What I Build: the 2 to 4 domains I work in, one short block each.
Projects: grouped by domain, each with a status badge (Live, In Progress, Archived), stack tags, and links (live, repo, case study).
Skills and Stack: grouped by category, no fake percentage bars.
Community Building: tech and Web3 community work with inline videos from X and TikTok. Videos start muted when visible and offer native playback controls.
Experience: timeline (see Reference A format).
Writing / Notes (optional, only if I have content).
Contact: CTA block plus social links.
4. Merging A and B
Use A's visual system (hero treatment, cards, experience rows, doodle, CTA, footer).
Use B's information architecture (identity line, proof strip, domain-grouped projects with status badges).
If the two conflict, A wins on look, B wins on content order.
Drive everything from data files (see section 6) so I can edit content without touching components.
5. My Details (fill in as we go)

Leave unknown fields as TODO. Never invent facts about me. When I give you a detail in chat, write it here and into the data files, then continue building.

Identity
Full name: Solomon Ilemona Samuel
Display name / handle: solomonilemona
Headline role(s): Software Developer, Backend Developer, Full-Stack Developer, AI/ML Engineer, Web3 Developer
Motto / tagline: I build backend systems, full-stack web applications, and applied AI tools. From requirements through deployment.
Location: TODO
Profile photo path: /public/profile.jpg
Illustrated avatar and site icon source: /public/profile-illustration.jpg
About Me

I'm a Software Developer with experience building backend systems, full-stack applications, AI-powered solutions, and Web3 products. I enjoy turning ideas and technical requirements into scalable, functional products, taking projects from system design and architecture through development, testing, and deployment.

My technical experience spans backend engineering, API and database design, payment integrations (including Paystack), computer vision and object detection (YOLO), LLM-powered applications, Retrieval-Augmented Generation (RAG), voice assistants, and blockchain development.

Beyond engineering, I'm actively involved in growing the Web3 ecosystem. I've organized and hosted Web3 community events, supported developer and ecosystem engagement, and helped onboard approximately 1,500 people into Web3 through community initiatives, education, and outreach.

I bring together software engineering, problem-solving, and community building, with a strong interest in developing impactful technology, contributing to innovative engineering teams, and building solutions at the intersection of backend infrastructure, AI, and blockchain.

Domains I work in
1. Backend Development — APIs, relational data models, authentication, payment integrations, background workers
2. Full-Stack Web Applications — Next.js, React, TypeScript, FastAPI, PostgreSQL, Supabase, Tailwind CSS
3. AI/ML & Applied AI — Computer vision (YOLO11), RAG systems, LLM-powered tools, voice assistants, AI-assisted applications
4. Web3 / Blockchain — Technical leadership in blockchain projects, developer workshops, Sui ecosystem
Projects (repeat this block per project)
---
Name: Aria
Slug: aria-voice-assistant
One-line description: Voice assistant using speech input, LLM, and backend services to automate everyday office tasks.
Domain: AI/ML & Applied AI
Status: In Progress
Stack: [Python, LLM, Speech-to-Text, FastAPI, Backend Services]
Live URL: TODO
Repo URL: TODO
Cover image: TODO
Details for the case-study page:
Problem: Office workers spend significant time on repetitive administrative tasks that could be automated.
What I built: A voice-first assistant that accepts speech input, processes requests through an LLM with backend service integrations, and executes multi-step office automation workflows.
Outcome: Reduces manual effort on routine tasks like scheduling, document processing, and information retrieval.
---
Name: Kof’a
Slug: kofa
One-line description: Kof’a is a managed property marketplace for Nigeria. Landlords submit properties, staff verify and publish them, and tenants and buyers can search, enquire and book inspections.
Domain: Full-Stack Web Applications
Status: Live
Stack: [Next.js, React, TypeScript, Tailwind CSS, Vercel]
Live URL: https://frontend-lemon-psi-84.vercel.app
Repo URL: https://github.com/ILEMONAcodes/kofa
Cover image: /public/project-covers/kofa.webp
Details for the case-study page:
Problem: Landlords need a way to submit properties, while tenants and buyers need a way to find verified listings and arrange inspections.
What I built: Built a managed marketplace where staff review and publish property submissions. Tenants and buyers can search listings, send enquiries, and book inspections.
Outcome: A single platform for property submission, verification, discovery, and inspection booking in Nigeria.
---
Name: COAXIS
Slug: coaxis-saas
One-line description: Full-stack SaaS platform for task assignment, tracking, in-app chat, and work follow-ups.
Domain: Full-Stack Web Applications
Status: Live
Stack: [FastAPI, PostgreSQL, Supabase, Next.js, React, TypeScript]
Live URL: TODO
Repo URL: TODO
Cover image: TODO
Details for the case-study page:
Problem: Teams need a unified platform for task management, real-time communication, and accountability tracking.
What I built: A SaaS platform with task assignment and tracking, in-app chat for collaboration, work follow-up system, and role-based access control — all built with a modern full-stack architecture.
Outcome: Deployed platform enabling teams to manage work end-to-end with integrated communication.
---
Name: Deemachiz Store
Slug: deemachiz
One-line description: Modern e-commerce web application engineered with Next.js, React, and Tailwind CSS. Features dynamic auth management, responsive cart workflows, and seamless backend API integration.
Domain: Full-Stack Web Applications
Status: Live
Stack: [Next.js, React, Tailwind CSS]
Live URL: https://deemachiz-frontend.vercel.app/
Repo URL: https://github.com/ILEMONAcodes/deemachiz_frontend
Cover image: /public/project-covers/deemachiz.webp
Details for the case-study page:
Problem: A bedding store needed a responsive storefront connected to its backend.
What I built: Built the storefront with Next.js, React, and Tailwind CSS, with authentication, cart workflows, and backend API integration.
Outcome: A live storefront for browsing bedding products and managing a shopping cart.
---
Name: Kayceelaw Properties
Slug: klp
One-line description: A full-stack real estate engine built with Next.js, TypeScript, and Tailwind CSS. It features property listing showcases, dynamic search filters, interactive inspection booking, and an agent workflow pipeline.
Domain: Full-Stack Web Applications
Status: Live
Stack: [Next.js, TypeScript, Tailwind CSS]
Live URL: https://klp-xi.vercel.app/
Repo URL: https://github.com/ILEMONAcodes/klp
Cover image: /public/project-covers/klp.webp
Details for the case-study page:
Problem: Property seekers needed to browse listings and book inspections, and agents needed a workflow for managing enquiries.
What I built: Built property showcases, search filters, inspection booking, and an agent workflow with Next.js, TypeScript, and Tailwind CSS.
Outcome: A live platform bringing property discovery, inspection scheduling, and agent workflows together.
---
Name: Riparo Real Estate & Construction
Slug: riparo
One-line description: Riparo Real Estate & Construction is a digital platform delivering verified, high-yield land and luxury property investments across Nigeria. Built with Next.js, React, and Tailwind CSS, it connects buyers with premium portfolios while featuring a built-in Admin Portal for full management of listings, agent approvals, and client leads.
Domain: Full-Stack Web Applications
Status: Live
Stack: [Next.js, React, Tailwind CSS]
Live URL: https://riparo.vercel.app/
Repo URL: https://github.com/ILEMONAcodes/riparo
Cover image: /public/project-covers/riparo.webp
Details for the case-study page:
Problem: Riparo needed a public investment portfolio and a staff portal for managing listings, agents, and client enquiries.
What I built: Built a property showcase with Next.js, React, and Tailwind CSS, plus an admin portal for listings, agent approvals, and client leads.
Outcome: A live platform where buyers can explore Nigerian developments and staff can manage listings and leads.
---
Experience
Dates	Role	Company	Notes
2024–2025	Full-Stack Developer	Overscore Labs	Built client websites and web applications across the frontend and backend.
2024–2025	Technical Developer Lead	Sui Kwara	Guided developers through hands-on blockchain projects and supported technical workshops in the Sui ecosystem.
2025	Backend Developer	BizAgent	Built a WhatsApp AI employee for small businesses.
2026	Backend Developer	Counted-Tech	Built APIs and relational data models for employee time tracking, leave management, and project collaboration.
2026	AI/ML Intern	NCAIR	Prepared datasets for machine learning and helped test and document AI solutions.
2026–Present	Software Developer	Macaney Solutions	Lead delivery of websites and web applications for a beekeeping business, from scoping to deployment on Vercel. Building an AI-assisted tool for beekeepers and farmers.
2026–Present	Backend Developer	LuluAi	Building AI-powered backend systems and services.
Skills (grouped)
Backend: Python, FastAPI, PostgreSQL, Supabase, JWT Authentication, REST API Design, Background Workers, Paystack Integration, Webhook Verification, Docker
Frontend: Next.js, React, TypeScript, Tailwind CSS, JavaScript, Chrome Extensions
AI/ML: YOLO11, Computer Vision, RAG (Retrieval-Augmented Generation), LLMs, Speech-to-Text, AI-Assisted Applications, Dataset Preparation, Model Testing & Documentation
Web3/Blockchain: Sui Ecosystem, Blockchain Development, Technical Workshops, Developer Relations
DevOps/Tools: Vercel, Git, CI/CD, Sandbox Testing, Project Leadership, Technical Mentoring
Links
GitHub: TODO
X / Twitter: https://x.com/ilemona_bgi
LinkedIn: https://www.linkedin.com/in/ilemona-samuel-243572223/
Instagram: https://www.instagram.com/ilemona_codes/
Community post on X: https://x.com/ILEMONA_BGI/status/2006035819325259794
Community video on TikTok: https://www.tiktok.com/@ilemona_ai/video/7566327985511468309
Email: solomonilemonasamuel@gmal.com
WhatsApp: https://wa.me/2348145935403
Resume PDF: /public/resume.pdf
6. Project Structure
/app
  page.tsx                 # Home (all sections)
  /projects/page.tsx       # View All
  /projects/[slug]/page.tsx
  /blog                    # optional
/components                # Hero, ProofStrip, ProjectCard, ExperienceRow, CTA, Footer, WhatsAppLink, ...
/data
  profile.ts               # identity, about, links
  projects.ts              # all projects
  experience.ts
  skills.ts
/public                    # images, resume.pdf, og.png
/docs
  DESIGN_TOKENS.md         # colors, fonts, spacing captured from Reference A

Rules:

All copy and links come from /data. No hardcoded personal content in components.
Stats in the proof strip are computed from projects.ts.
7. How to Work With Me
First message: read this file, summarize your plan in under 10 lines, list the TODO details you still need, and ask for them in one batch.
Scaffold first: set up the project, tokens, layout, and empty sections with placeholder data clearly marked TODO.
Fill as we go: when I give new details, update section 5 and /data, then rebuild the affected sections.
Small steps: after each major section, tell me what changed and what is next. Don't rewrite unrelated files.
Ask, don't guess: if a detail about me is missing, leave TODO. Never fabricate projects, employers, numbers, or links.
8. Definition of Done
[ ] UI visibly matches Reference A (layout, spacing, type hierarchy, motion)
[ ] Section order follows Reference B (section 3)
[ ] All content comes from my details, with no leftover placeholder or reference-site text
[ ] Responsive at 360px, 768px, 1280px+
[ ] Lighthouse: Performance, Accessibility, SEO all 90+
[ ] OG image, favicon, metadata, sitemap.xml, robots.txt set
[ ] WhatsApp and email contact links work
[ ] README with run, build, and deploy steps (Vercel)
9. Hard Rules
Do not copy text, images, logos, or project descriptions from either reference site.
Do not add fake testimonials, fake metrics, or fake logos.
Do not add a dependency without saying why.
Keep the code typed, linted, and readable.
10. Contact

Use a floating WhatsApp link on all pages. The homepage contact section links to WhatsApp and email. The portfolio uses a dark theme.
