/**
 * All portfolio content lives here. Edit this file to update the site.
 */

/* ────────────────────────────────────────────────────────────────────────────
 * LINKS: every external link in one place.
 * An empty string ("") means "not set yet": its button/icon is hidden on the
 * live site until you fill it in. Placeholders are marked with // TODO.
 * ──────────────────────────────────────────────────────────────────────────── */
export const links = {
  email: "insyyanadir00@gmail.com",
  linkedin: "https://www.linkedin.com/in/insyya-nadir-346aa8268",
  github: "", // TODO: your GitHub profile URL, e.g. "https://github.com/your-username"
  /** CV file served from /public. The button is hidden while public/cv.pdf is missing. */
  cv: "/cv.pdf",
  /** Formspree form endpoint, e.g. "https://formspree.io/f/abcdwxyz".
   *  Can also be set with the NEXT_PUBLIC_FORMSPREE_ENDPOINT env variable.
   *  Empty = the contact form falls back to mailto:. */
  formspree: process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT ?? "", // TODO: Formspree endpoint
  projects: {
    b4igo: "https://www.b4igo.ai/",
    serveus: "https://www.serveus.ai/",
    resumeGenie: "https://resume-genie-mauve.vercel.app/",
    resumeGenieRepo: "", // TODO: ResumeGenie GitHub repository URL
    whispria: "https://whispria.vercel.app/",
    whispriaRepo: "", // TODO: Whispria GitHub repository URL
    studentManager: "https://student-manager-mini-app.vercel.app/",
    studentManagerRepo: "", // TODO: Student Manager GitHub repository URL
    fractureVision: "", // TODO: FractureVision live demo URL (shows "Coming Soon" until set)
    nasNotebook:
      "https://colab.research.google.com/drive/1fRXfGwwvoNaLQwpPzPpmbishA8s0hrpj?usp=sharing",
  },
};

/** True when a link has a real value (i.e. is not a placeholder). */
export const hasLink = (url?: string): url is string => !!url && url.trim() !== "";

/* ──────────────────────────────── Site ──────────────────────────────── */

export const site = {
  name: "Insyya Nadir",
  initials: "IN",
  role: "Full-Stack Developer & AI Engineer",
  title: "Insyya Nadir | Full-Stack Developer & AI Engineer",
  description:
    "Full-Stack (React/Next.js) Developer and AI/LLM Engineer based in Karachi, Pakistan. I build fast, scalable web apps with React & Next.js — and bring them to life with LLMs and intelligent automation.",
  keywords: [
    "Insyya Nadir",
    "Full-Stack Developer",
    "React Developer",
    "Next.js Developer",
    "AI Engineer",
    "LLM Engineer",
    "Medical Imaging",
    "Karachi",
    "Pakistan",
    "Portfolio",
  ],
  location: "Karachi, Pakistan",
  locationNote: "Open to remote work",
};

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;

export const hero = {
  name: "Insyya Nadir",
  headline: "I build production web apps — and AI that reads medical images.",
  subheading:
    "Full-Stack Developer (React / Next.js) & AI Engineer · MS in Artificial Intelligence at NUST",
  currently: "Currently: React/Next.js Developer at Tecizeverything · Building FractureVision",
};

export const about = {
  bio: [
    "I'm a Computer Science graduate (CGPA 3.86/4.00), now pursuing an MS in Artificial Intelligence at PNEC-NUST.",
    "I work as a React/Next.js developer shipping production SaaS apps, and recently completed an AI/LLM/SLM Engineer internship at CarbonRepro (Houston, Texas, remote).",
    "My work combines frontend craft, full-stack development and applied AI.",
  ],
  stats: [
    { value: "3.86", label: "CGPA" },
    { value: "2+", label: "Production SaaS apps" },
    { value: "30+", label: "E2E tests written" },
    { value: "MS AI", label: "In progress" },
  ],
};

/* ───────────────────────────── Experience ───────────────────────────── */

export type Experience = {
  role: string;
  company: string;
  location: string;
  period: string;
  status?: "Current" | "Completed";
  points: string[];
  /** When set, the role is shown as a single compact line instead of a card. */
  compact?: string;
};

export const experience: Experience[] = [
  {
    role: "AI / LLM / SLM Engineer Intern",
    company: "CarbonRepro",
    location: "Houston, Texas (Remote)",
    period: "Sep 2026 – Dec 2026",
    status: "Completed",
    points: [
      "Contributed to AI/ML workflows involving LLMs, agents, and intelligent automation systems.",
      "Gained practical experience in AI model integration and deployment pipelines.",
    ],
  },
  {
    role: "React/Next.js Developer",
    company: "Tecizeverything Inc.",
    location: "Karachi (Hybrid)",
    period: "Jan 2025 – Present",
    status: "Current",
    points: [
      "Develop and maintain production applications using React, Next.js, TypeScript, JavaScript and Node.js.",
      "Integrate APIs and manage application state in large-scale applications.",
      "Implement performance optimization techniques and scalable software architecture.",
    ],
  },
  {
    role: "Content Writer",
    company: "Bytechsol",
    location: "Karachi (Remote)",
    period: "Sep 2022 – Sep 2023",
    points: [],
    compact: "SEO research, blogs and web copy",
  },
];

/* ────────────────────────────── Projects ────────────────────────────── */

export const projectFilters = ["All", "Industry", "AI / ML", "Web"] as const;
export type ProjectCategory = Exclude<(typeof projectFilters)[number], "All">;
export type ProjectKind = "Industry" | "Course Project" | "Personal";

export type ProjectAction = {
  label: "Visit Site" | "Live Demo" | "View Notebook" | "GitHub";
  href: string;
  icon: "external" | "github" | "notebook";
  /** Shown as a disabled button while `href` is empty. Without it, the button is hidden. */
  fallbackLabel?: "Coming Soon";
};

export type Project = {
  /** Media file name: /public/projects/<slug>.png (or .jpg/.webp/.gif/.mp4) */
  slug: string;
  name: string;
  subtitle: string;
  meta?: string;
  kind: ProjectKind;
  categories: ProjectCategory[];
  badges: ("Featured" | "In Progress")[];
  /** Up to 3 short bullets shown on the card. */
  highlights: string[];
  /** Full details shown in the "Read more" dialog. */
  description?: string;
  details?: string[];
  note?: string;
  tags: string[];
  actions: ProjectAction[];
};

/** Order here = order in the "All" view. */
export const projects: Project[] = [
  {
    slug: "b4igo",
    name: "B4iGO",
    subtitle: "A productivity and collaboration SaaS",
    kind: "Industry",
    categories: ["Industry", "Web"],
    badges: [],
    highlights: [
      "Migrated CRA → Vite + React 19 + TypeScript for much faster builds",
      "Drag-and-drop boards, rich-text editor and dashboards (Redux Toolkit, React Query)",
      "Real-time SignalR sync, Stripe billing and 30+ Playwright E2E tests",
    ],
    details: [
      "Migrated a large React app from CRA to Vite + React 19 + TypeScript, so builds are much faster.",
      "Rebuilt the design system with shared design tokens and responsive layouts.",
      "Built drag-and-drop task boards, a rich-text editor with checklists and mentions, modals, forms and dashboards (Redux Toolkit, React Query).",
      "Real-time updates with SignalR, including session sync across browser tabs.",
      "Billing, licensing and integrations UI: Stripe, plan/seat management, DocuSign, Google Calendar, Outlook.",
      "Testing and quality: Vitest, 30+ Playwright E2E tests, ESLint and TypeScript checks in CI.",
    ],
    tags: [
      "React 19",
      "Vite",
      "TypeScript",
      "Redux Toolkit",
      "React Query",
      "SignalR",
      "Stripe",
      "Playwright",
      "Vitest",
    ],
    actions: [{ label: "Visit Site", href: links.projects.b4igo, icon: "external" }],
  },
  {
    slug: "fracturevision",
    name: "FractureVision",
    subtitle: "AI Fracture Detection in Pediatric Wrist X-rays",
    kind: "Course Project",
    categories: ["AI / ML"],
    badges: ["Featured", "In Progress"],
    highlights: [
      "Finds fractures in children's wrist X-rays with YOLOv8n (compared with YOLO11n)",
      "Trained on GRAZPEDWRI-DX (20,327 X-rays, 6,091 patients), split by patient",
      "ONNX model in a Streamlit app that runs on an ordinary laptop, no GPU",
    ],
    description:
      "An AI-assisted tool that helps doctors find fractures and other abnormalities in children's wrist X-rays. It uses a small, fast object-detection model (YOLOv8n, compared with YOLO11n) trained on the public GRAZPEDWRI-DX dataset of 20,327 X-rays from 6,091 patients. Images are split by patient, so the model is always tested on children it has never seen, which gives honest results. The project also tests whether a simple contrast adjustment improves detection. The trained model is exported to ONNX and runs inside a Streamlit web app on an ordinary laptop without a GPU: upload an X-ray, and within a second the app draws labelled boxes around suspected fractures, each with a confidence score.",
    note: "Research and teaching prototype, not a certified medical device. Meant as a second pair of eyes for clinicians, never a replacement for a radiologist.",
    tags: ["Python", "YOLOv8", "YOLO11", "Ultralytics", "Computer Vision", "ONNX", "Streamlit"],
    actions: [
      {
        label: "Live Demo",
        href: links.projects.fractureVision,
        icon: "external",
        fallbackLabel: "Coming Soon",
      },
    ],
  },
  {
    slug: "serveus",
    name: "ServeUs",
    subtitle: "A service marketplace platform",
    kind: "Industry",
    categories: ["Industry", "Web"],
    badges: [],
    highlights: [
      "Location-based services with Google Maps/Mapbox; optimized messaging interfaces",
      "Stripe and ACH payment workflows and production deployments",
      "Customer-to-provider connection request workflows",
    ],
    details: [
      "React features with Google Maps/Mapbox for location-based services; optimized messaging interfaces.",
      "Stripe and ACH payment workflows; contributed to infrastructure and production deployments.",
      "Customer-to-provider connection request workflows.",
    ],
    tags: ["React", "Google Maps", "Mapbox", "Stripe", "ACH", "REST APIs"],
    actions: [{ label: "Visit Site", href: links.projects.serveus, icon: "external" }],
  },
  {
    slug: "resumegenie",
    name: "ResumeGenie",
    subtitle: "AI-Powered Resume Builder",
    meta: "Final Year Project · Jan – Jul 2025",
    kind: "Personal",
    categories: ["AI / ML", "Web"],
    badges: ["Featured"],
    highlights: [
      "Job-specific resume generation with the Google Gemini API",
      "LinkedIn profile import",
      "AI-based resume scoring",
    ],
    description:
      "Job-specific resume generation with the Google Gemini API, LinkedIn profile import and AI-based resume scoring.",
    tags: ["Next.js", "Gemini API", "AI"],
    actions: [
      { label: "Live Demo", href: links.projects.resumeGenie, icon: "external" },
      { label: "GitHub", href: links.projects.resumeGenieRepo, icon: "github" },
    ],
  },
  {
    slug: "whispria",
    name: "Whispria",
    subtitle: "Anonymous Feedback Platform",
    kind: "Personal",
    categories: ["AI / ML", "Web"],
    badges: ["Featured"],
    highlights: [
      "Receive and manage anonymous questions and feedback",
      "Authentication and personal profile links",
      "Gemini-powered message suggestions",
    ],
    description:
      "Users receive and manage anonymous questions and feedback. It has authentication, personal profile links and Gemini-powered message suggestions.",
    tags: ["Next.js", "MongoDB Atlas", "Gemini API", "Auth"],
    actions: [
      { label: "Live Demo", href: links.projects.whispria, icon: "external" },
      { label: "GitHub", href: links.projects.whispriaRepo, icon: "github" },
    ],
  },
  {
    slug: "evolutionary-nas",
    name: "Evolutionary Neural Architecture Search for Medical Imaging",
    subtitle: "Automated CNN design for chest X-rays",
    meta: "Undergraduate AI Project · June 2025",
    kind: "Course Project",
    categories: ["AI / ML"],
    badges: [],
    highlights: [
      "Genetic Algorithm-based NAS for automated CNN design on chest X-rays",
      "PyTorch classifier distinguishing pneumonia from normal X-rays",
      "Elitist selection, crossover and mutation over depth, filters and dropout",
    ],
    details: [
      "Developed a Genetic Algorithm-based neural architecture search framework for automated CNN design on chest X-ray images.",
      "Applied PyTorch-based deep learning and image classification to distinguish pneumonia from normal chest X-rays.",
      "Implemented evolutionary operations including architecture initialization, fitness evaluation, elitist selection, crossover, and mutation.",
      "Explored CNN architectures varying convolutional depth, filter configuration, activation functions, dropout, and dense-layer size.",
    ],
    tags: [
      "Python",
      "PyTorch",
      "CNN",
      "Genetic Algorithms",
      "Neural Architecture Search",
      "Medical Imaging",
      "Google Colab",
    ],
    actions: [{ label: "View Notebook", href: links.projects.nasNotebook, icon: "notebook" }],
  },
  {
    slug: "student-manager",
    name: "Student Manager",
    subtitle: "Marks, grades and class stats for teachers",
    kind: "Personal",
    categories: ["Web"],
    badges: ["In Progress"],
    highlights: [
      "Automatic grades, class ranking and live stats (average, pass rate, top score)",
      "Hashed passwords, HTTP-only session cookies and CSRF protection",
      "Per-account data isolation",
    ],
    description:
      "Teachers manage their students' marks, with automatic grades, class ranking and live stats (average, pass rate, top score). Security: hashed passwords, HTTP-only session cookies, CSRF protection and per-account data isolation.",
    tags: ["React", "TypeScript", "Flask", "PostgreSQL (Neon)", "Vercel", "Render"],
    actions: [
      { label: "Live Demo", href: links.projects.studentManager, icon: "external" },
      { label: "GitHub", href: links.projects.studentManagerRepo, icon: "github" },
    ],
  },
];

/* ─────────────────────────────── Skills ─────────────────────────────── */

export type SkillGroup = { title: string; skills: string[] };

/** Icons for each skill are mapped in src/components/sections/skills.tsx */
export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    skills: [
      "React",
      "Next.js",
      "JavaScript",
      "TypeScript",
      "Tailwind CSS",
      "Material UI",
      "Bootstrap",
      "CSS",
    ],
  },
  {
    title: "Backend & Data",
    skills: ["Node.js", "Python", "Flask", "SQL", "PostgreSQL", "MongoDB", "Firebase"],
  },
  {
    title: "AI & ML",
    skills: [
      "LLMs",
      "AI Agents",
      "Google Gemini API",
      "Prompt Engineering",
      "Computer Vision",
      "YOLO (Ultralytics)",
      "PyTorch",
      "CNNs",
      "Genetic Algorithms",
      "ONNX",
      "Streamlit",
    ],
  },
  {
    title: "Tooling & Quality",
    skills: ["CI/CD", "Vite", "Vitest", "Playwright", "ESLint", "Git", "Vercel"],
  },
];

/* ───────────────────────── Education & certificates ───────────────────────── */

export const education: { degree: string; school: string; period: string; detail?: string }[] = [
  {
    degree: "MS in Artificial Intelligence",
    school: "Pakistan Navy Engineering College (PNEC) – NUST",
    period: "Sep 2026 – Present",
  },
  {
    degree: "BS in Computer Science",
    school: "Dawood University of Engineering & Technology, Karachi",
    period: "Nov 2021 – Oct 2025",
    detail: "CGPA 3.86/4.00",
  },
];

export const certifications: {
  name: string;
  issuer: string;
  date?: string;
  inProgress: boolean;
}[] = [
  { name: "AI Agent Developer Specialization", issuer: "Coursera", inProgress: true },
  {
    name: "IBM Full Stack Software Developer Professional Certificate",
    issuer: "Coursera",
    inProgress: true,
  },
  { name: "Google AI Essentials", issuer: "Coursera", date: "Nov 2025", inProgress: false },
  { name: "Google Project Management", issuer: "Coursera", date: "Nov 2025", inProgress: false },
  { name: "Intermediate SQL", issuer: "DataCamp", date: "Aug 2023", inProgress: false },
];

/* ─────────────────────────────── Contact ─────────────────────────────── */

export const contact = {
  heading: "Let's build something together",
  intro: "Have a project, role or idea in mind? Send a message and I'll get back to you.",
};

export const footer = {
  text: "© 2026 Insyya Nadir. Built with Next.js & Tailwind CSS.",
};
