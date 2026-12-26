export const CONTACT_EMAIL = "bandgarsanskar19@gmail.com";

export interface NavLink {
  id: string;
  label: string;
}

export const NAV_LINKS: NavLink[] = [
  { id: "about", label: "About" },
  { id: "skills", label: "Stack" },
  { id: "projects", label: "Work" },
  { id: "process", label: "Process" },
  { id: "socials", label: "Profiles" },
  { id: "contact", label: "Contact" },
];

export interface SkillNode {
  id: string;
  name: string;
  category: "ai" | "fullstack" | "cloud";
  years: string;
  pct: number;
  desc: string;
  highlight?: boolean;
}

export const SKILL_NODES: SkillNode[] = [
  {
    id: "nextjs",
    name: "Next.js 15",
    category: "fullstack",
    years: "4+ Years",
    pct: 96,
    desc: "App Router, Server Actions, SSR streaming, and edge-cached full-stack architecture.",
  },
  {
    id: "react",
    name: "React 19",
    category: "fullstack",
    years: "4+ Years",
    pct: 96,
    desc: "Concurrent rendering, custom hooks, and modular zero-border component systems.",
  },
  {
    id: "typescript",
    name: "TypeScript",
    category: "fullstack",
    years: "3+ Years",
    pct: 94,
    desc: "Strict end-to-end type safety across API contracts, UI state, and database schemas.",
  },
  {
    id: "python-rag",
    name: "Python & RAG",
    category: "ai",
    years: "2+ Years",
    pct: 92,
    desc: "Semantic document indexing, vector retrieval pipelines, and FastAPI inference services.",
    highlight: true,
  },
  {
    id: "ai-agents",
    name: "AI Agents",
    category: "ai",
    years: "2+ Years",
    pct: 92,
    desc: "Autonomous multi-step tool-calling workflows using Gemini, OpenAI, and LangChain.",
  },
  {
    id: "langchain",
    name: "LangChain",
    category: "ai",
    years: "2+ Years",
    pct: 89,
    desc: "Structured prompt orchestration, memory state, and deterministic tool routing.",
  },
  {
    id: "nodejs",
    name: "Node.js",
    category: "fullstack",
    years: "3+ Years",
    pct: 91,
    desc: "High-throughput REST APIs, webhook workers, and real-time event streams.",
  },
  {
    id: "postgres",
    name: "PostgreSQL & SQL",
    category: "fullstack",
    years: "3+ Years",
    pct: 90,
    desc: "Relational schema design, indexing, query tuning, and Prisma ORM migrations.",
  },
  {
    id: "mongodb",
    name: "MongoDB",
    category: "fullstack",
    years: "3+ Years",
    pct: 88,
    desc: "Document modeling, aggregation pipelines, and production CyberX client databases.",
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    category: "cloud",
    years: "4+ Years",
    pct: 96,
    desc: "Token-driven editorial design systems, responsive grids, and tonal surface craft.",
    highlight: true,
  },
  {
    id: "lenis",
    name: "Lenis & Motion",
    category: "cloud",
    years: "2+ Years",
    pct: 94,
    desc: "Inertia smooth scrolling, SVG stroke-draw paths, and Web Animations API choreography.",
  },
  {
    id: "docker",
    name: "Docker & CI/CD",
    category: "cloud",
    years: "2+ Years",
    pct: 88,
    desc: "Containerized builds, GitHub Actions automation, and zero-downtime Vercel releases.",
  },
];

export const CORE_PILLARS = [
  { label: "Next.js / React / TypeScript", pct: 96 },
  { label: "Python / LangChain / RAG Agents", pct: 92 },
  { label: "Node.js / PostgreSQL / MongoDB", pct: 90 },
];

export interface ProjectItem {
  id: string;
  name: string;
  title: string;
  eyebrow: string;
  category: "ai" | "web";
  description: string;
  tags: string[];
  image?: string;
  imageAlt?: string;
  metricValue?: string;
  metricLabel?: string;
  iconType?: "medical" | "deploy";
  caseStudy: {
    eyebrow: string;
    title: string;
    desc: string;
    metrics: { label: string; val: string }[];
  };
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "neurodesk",
    name: "NeuroDesk AI",
    title: "NeuroDesk AI — Autonomous Workspace",
    eyebrow: "Flagship AI Build · 2025",
    category: "ai",
    description:
      "Multi-agent desktop & web orchestrator combining semantic document indexing, real-time tool execution, and workflow automation.",
    tags: ["Next.js", "Python RAG"],
    image: "/hero-workstation.png",
    imageAlt: "NeuroDesk AI workspace preview",
    caseStudy: {
      eyebrow: "Flagship AI System · 2025",
      title: "NeuroDesk AI",
      desc: "Autonomous AI workspace uniting semantic document indexing, tool-calling agents, and real-time Next.js streaming UI.",
      metrics: [
        { label: "Latency", val: "< 420ms" },
        { label: "Stack", val: "Next.js + Python" },
      ],
    },
  },
  {
    id: "cyberx",
    name: "CyberX Client Systems",
    title: "CyberX Client Systems",
    eyebrow: "Enterprise Delivery · 2024",
    category: "web",
    description:
      "Engineered RESTful APIs, SQL/MongoDB query optimizations, and modular Next.js dashboards during 10-month production tenure.",
    tags: ["Next.js", "SQL & MongoDB"],
    image: "/site-2.png",
    imageAlt: "CyberX Client Systems engineering dashboard",
    caseStudy: {
      eyebrow: "Enterprise Internship",
      title: "CyberX Client Systems",
      desc: "Production REST APIs, database query optimization across SQL & MongoDB, and modular Next.js client dashboards.",
      metrics: [
        { label: "Tenure", val: "10 Months" },
        { label: "Stack", val: "Next.js + SQL" },
      ],
    },
  },
  {
    id: "smilencare",
    name: "Smile N Care Clinic",
    title: "Smile N Care Clinic",
    eyebrow: "Healthcare Platform",
    category: "web",
    description:
      "Full-stack patient booking, treatment catalog, and SEO-optimized clinical portal built for rapid appointment conversion.",
    tags: ["React", "Node.js"],
    metricValue: "98",
    metricLabel: "Lighthouse Performance",
    iconType: "medical",
    caseStudy: {
      eyebrow: "Healthcare Platform",
      title: "Smile N Care Clinic",
      desc: "End-to-end clinical web application with treatment discovery, patient appointment booking, and responsive mobile flows.",
      metrics: [
        { label: "Performance", val: "98 Lighthouse" },
        { label: "Stack", val: "React + Node.js" },
      ],
    },
  },
  {
    id: "aryan",
    name: "Aryan Dental Clinic",
    title: "Aryan Dental Clinic",
    eyebrow: "Clinical Web Build",
    category: "web",
    description:
      "Modern responsive patient experience with interactive service guides, automated CI/CD deployments, and mobile-first speed.",
    tags: ["Tailwind CSS", "GitHub Actions"],
    metricValue: "CI/CD",
    metricLabel: "Zero-Downtime Releases",
    iconType: "deploy",
    caseStudy: {
      eyebrow: "Clinical Web Build",
      title: "Aryan Dental Clinic",
      desc: "Fast, mobile-first dental clinic portal with automated CI/CD deployments and clean service architecture.",
      metrics: [
        { label: "Deploy", val: "Automated CI/CD" },
        { label: "Stack", val: "Tailwind + React" },
      ],
    },
  },
];

export const PROCESS_STEPS = [
  {
    num: "01.",
    title: "Discovery & Scope",
    desc: "Map user journeys, bottlenecks, and measurable KPIs before writing a single line.",
  },
  {
    num: "02.",
    title: "Architecture",
    desc: "Design data schemas, AI tool contracts, and modular UI tokens.",
  },
  {
    num: "03.",
    title: "Kinetic Build",
    desc: "Rapid weekly sprints shipping accessible, animated, responsive interfaces.",
  },
  {
    num: "04.",
    title: "Ship & Telemetry",
    desc: "Zero-downtime CI/CD, Core Web Vitals tuning, and continuous iteration.",
  },
];

export interface ServiceItem {
  id: string;
  icon: "web" | "ai" | "motion";
  title: string;
  desc: string;
  sprintMeta: string;
  productMeta: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "web",
    icon: "web",
    title: "Full-Stack Web Apps",
    desc: "End-to-end Next.js, Node.js, and database platforms engineered for speed and conversion.",
    sprintMeta: "Ideal for MVP Launch · 2–4 Weeks",
    productMeta: "Full SaaS Architecture · 6–10 Weeks",
  },
  {
    id: "ai",
    icon: "ai",
    title: "AI & RAG Automation",
    desc: "Custom internal copilots, document Q&A systems, and automated business workflows.",
    sprintMeta: "Ideal for Ops Efficiency · 2–3 Weeks",
    productMeta: "Enterprise Multi-Agent · 4–8 Weeks",
  },
  {
    id: "motion",
    icon: "motion",
    title: "Interactive UI Overhaul",
    desc: "Transform static sites into kinetic, Lenis-powered brand experiences with crisp typography.",
    sprintMeta: "Ideal for Rebrands · 1–2 Weeks",
    productMeta: "Complete Design System · 3–5 Weeks",
  },
];

export const EXPERIENCE = [
  {
    period: "2024 – 2026",
    periodAccent: true,
    title: "B.E. in Information Technology",
    org: "Savitribai Phule Pune University (SPPU)",
    desc: "Deepening foundations in algorithms, distributed databases, network protocols, and applied AI systems.",
    status: "In Progress",
    statusSuccess: true,
  },
  {
    period: "Aug 2023 – May 2024",
    periodAccent: false,
    title: "Full Stack Intern",
    org: "CyberX Info Consultants",
    desc: "Built production Next.js & Tailwind CSS modules, designed RESTful APIs, and tuned SQL/MongoDB query performance.",
    status: "10 Months · Production",
    statusSuccess: false,
  },
  {
    period: "Jun 2021 – Aug 2023",
    periodAccent: false,
    title: "Independent Freelancer",
    org: "Healthcare & Business Clients",
    desc: "Delivered React & Node.js web platforms for Smile N Care and Aryan Dental Clinic with automated CI/CD workflows.",
    status: "2+ Years · Client Delivery",
    statusSuccess: false,
  },
];

export interface AccountItem {
  id: string;
  category: "dev" | "social";
  badge: string;
  name: string;
  handle: string;
  desc: string;
  cta: string;
  url: string;
  primaryCta: boolean;
  icon: "github" | "hf" | "live" | "linkedin" | "x" | "instagram";
}

export const ACCOUNTS: AccountItem[] = [
  {
    id: "github",
    category: "dev",
    badge: "Code & OSS",
    name: "GitHub",
    handle: "@mrsanskar19",
    desc: "Open-source Next.js starters, full-stack templates, and autonomous AI agent tools.",
    cta: "Open GitHub",
    url: "https://github.com/mrsanskar19",
    primaryCta: true,
    icon: "github",
  },
  {
    id: "hf",
    category: "dev",
    badge: "Models & Spaces",
    name: "Hugging Face",
    handle: "@mrsanskar",
    desc: "RAG evaluation spaces, embedding benchmarks, and LLM fine-tuning demos.",
    cta: "Open Spaces",
    url: "https://huggingface.co",
    primaryCta: true,
    icon: "hf",
  },
  {
    id: "live",
    category: "dev",
    badge: "Production",
    name: "Live Portfolio",
    handle: "mrsanskar.vercel.app",
    desc: "Deployed flagship site, interactive case studies, and real-time demos.",
    cta: "Visit Live",
    url: "https://mrsanskar.vercel.app",
    primaryCta: true,
    icon: "live",
  },
  {
    id: "linkedin",
    category: "social",
    badge: "Network",
    name: "LinkedIn",
    handle: "Sanskar Bandgar",
    desc: "Engineering milestones, CyberX delivery notes, and product collaborations.",
    cta: "Connect",
    url: "https://linkedin.com",
    primaryCta: false,
    icon: "linkedin",
  },
  {
    id: "x",
    category: "social",
    badge: "Build in Public",
    name: "X / Twitter",
    handle: "@mrsanskar",
    desc: "Build-in-public UI motion experiments and applied AI engineering notes.",
    cta: "Follow",
    url: "https://x.com",
    primaryCta: false,
    icon: "x",
  },
  {
    id: "instagram",
    category: "social",
    badge: "Visual Studio",
    name: "Instagram",
    handle: "@mrsanskar",
    desc: "Behind-the-scenes setup, visual craft, and daily life in Satara.",
    cta: "View Feed",
    url: "https://instagram.com",
    primaryCta: false,
    icon: "instagram",
  },
];

export const FAQS = [
  {
    question: "What is your typical turnaround for an MVP or portfolio?",
    answer:
      "Focused interactive websites ship in 1–2 weeks; full-stack SaaS or AI workflow products typically ship their v1 in 3–4 weeks with weekly milestone demos.",
  },
  {
    question: "Do you work with international or remote teams?",
    answer:
      "Yes — based in Satara, India, I collaborate async-first with founders and agencies across IST, Europe, and US time zones.",
  },
  {
    question: "Can you integrate AI agents into an existing React/Next.js app?",
    answer:
      "Absolutely. I build clean API bridges for RAG search, structured tool calling, and streaming chat UIs without disrupting your existing stack.",
  },
];
