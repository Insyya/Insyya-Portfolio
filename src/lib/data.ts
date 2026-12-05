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
  linkedin: "https://www.linkedin.com/in/insyya-nadir",
  github: "https://github.com/Insyya",
  /** WhatsApp number in international format: country code + number. */
  whatsapp: "+923343323796",
  /** CV file served from /public. Download buttons are hidden while the file is missing.
   *  To update your CV, replace public/Insyya_Nadir_CV.pdf (keep the same name). */
  cv: "/Insyya_Nadir_CV.pdf",
  /** Formspree form endpoint, e.g. "https://formspree.io/f/abcdwxyz".
   *  Can also be set with the NEXT_PUBLIC_FORMSPREE_ENDPOINT env variable.
   *  Empty = the contact form falls back to mailto:. */
  formspree: process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || "https://formspree.io/f/mwlbklgb",
  duskDigital: "https://www.duskdigitaldiaries.com/",
  projects: {
    b4igo: "https://www.b4igo.ai/",
    serveus: "https://www.serveus.ai/",
    crewApex: "https://crewapex.com/",
    jobPortal: "https://job-portal-on-django.vercel.app/",
    jobPortalRepo: "", // TODO: Job Portal GitHub repository URL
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

const whatsappDigits = links.whatsapp.replace(/\D/g, "");

/** WhatsApp chat widget text (bottom-right corner). */
export const whatsappChat = {
  /** First message pre-typed in the visitor's WhatsApp. */
  defaultMessage: "Hi Insyya, I came across your portfolio and would like to get in touch.",
  /** Greeting bubble shown inside the widget. */
  greeting:
    "Hi there 👋\nThanks for visiting! Send me a message on WhatsApp and I'll get back to you.",
};

/** wa.me click-to-chat link with `message` pre-typed ("" if no number is set). */
export const whatsappLink = (message: string = whatsappChat.defaultMessage) =>
  whatsappDigits ? `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(message)}` : "";

/** Click-to-chat link with the default first message ("" if unset). */
export const whatsappUrl = whatsappLink();

/** The number as shown on the site, e.g. "+923001234567". */
export const whatsappDisplay = whatsappDigits ? `+${whatsappDigits}` : "";

/* ──────────────────────────────── Site ──────────────────────────────── */

export const site = {
  name: "Insyya Nadir",
  initials: "IN",
  role: "Software Engineer | Frontend & AI",
  title: "Insyya Nadir | Software Engineer, Frontend & AI",
  description:
    "Software engineer specializing in React and Next.js, with 2 years of production frontend experience building SaaS products. Pursuing an MS in Artificial Intelligence at NUST, with projects in LLMs, deep learning and object detection.",
  keywords: [
    "Insyya Nadir",
    "Software Engineer",
    "Frontend Developer",
    "React Developer",
    "Next.js Developer",
    "AI Engineer",
    "LLM",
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
  headline: "I build fast, reliable web apps — and make them smarter with AI.",
  /** One word of the headline shown in the accent colour (must match a word exactly). */
  highlight: "smarter",
  subheading: "Software Engineer | Frontend & AI · MS in Artificial Intelligence at NUST",
  currently: "Currently: React / Next.js Developer at Tecizeverything · Building FractureVision",
};

export const about = {
  bio: [
    "I'm a software engineer specializing in React and Next.js, with 2 years of production frontend experience building SaaS products at Tecizeverything.",
    "I'm expanding into AI through an MS in Artificial Intelligence at PNEC-NUST and hands-on projects with LLMs, deep learning and object detection, and I recently completed an AI/LLM/SLM Engineer internship at CarbonRepro (Houston, Texas, remote).",
    "I'm also growing into full-stack development through self-driven projects with Django, Flask and PostgreSQL.",
  ],
  stats: [
    { value: "3.86", label: "CGPA" },
    { value: "2 yrs", label: "Production frontend" },
    { value: "30+", label: "E2E tests written" },
    { value: "MS AI", label: "In progress" },
  ],
};

/** "How I work": working principles, each backed by something in the CV. */
export const howIWork: { icon: HowIWorkIcon; title: string; text: string }[] = [
  {
    icon: "components",
    title: "Component & design systems",
    text: "I build design systems with shared tokens and responsive layouts, so new screens reuse components instead of starting from scratch.",
  },
  {
    icon: "testing",
    title: "Testing",
    text: "I set up Vitest unit tests and Playwright end-to-end tests (30+ on B4iGO), with ESLint and TypeScript checks running in CI.",
  },
  {
    icon: "performance",
    title: "Performance",
    text: "I migrated a large app from Create React App to Vite + React 19 + TypeScript for much faster builds, and optimize interfaces for production.",
  },
  {
    icon: "realtime",
    title: "Real-time & integrations",
    text: "Live updates with SignalR, plus payments and third-party integrations: Stripe, ACH, DocuSign, Google Calendar, Outlook and Maps.",
  },
  {
    icon: "security",
    title: "Secure full-stack",
    text: "REST APIs with Django REST Framework and Flask: JWT auth, role-based access, hashed passwords, HTTP-only cookies and CSRF protection.",
  },
  {
    icon: "ai",
    title: "Applied AI",
    text: "LLM features with the Gemini API, and computer-vision models (YOLO, PyTorch) exported to ONNX and served in lightweight apps.",
  },
];
export type HowIWorkIcon =
  "components" | "testing" | "performance" | "realtime" | "security" | "ai";

/** Availability banner shown on the home page. */
export const openToWork = {
  heading: "Open to new opportunities.",
  text: "If you're hiring for a frontend, full-stack or AI role, I'd like to hear about it.",
};

/** Independent practice card (shown after Experience) and footer link. */
export const duskDigital = {
  name: "Dusk Digital Diaries",
  domain: "duskdigitaldiaries.com",
  text: "Independent development practice for websites, dashboards and custom web applications.",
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
    period: "Sep 2026 – Nov 2026",
    status: "Completed",
    points: [
      "Contributed to AI/ML workflows involving LLMs, agents, and intelligent automation systems.",
      "Gained practical experience in AI model integration and deployment pipelines.",
    ],
  },
  {
    role: "React / Next.js Developer",
    company: "Tecizeverything Inc.",
    location: "Karachi (Hybrid)",
    period: "Jan 2025 – Present",
    status: "Current",
    points: [
      "Build and maintain production SaaS applications in React, Next.js and TypeScript.",
      "Integrate APIs and manage application state in large-scale applications.",
      "Implement performance optimization techniques and scalable software architecture.",
      "Frontend work on B4iGO, Serveus AI and CrewApex (see Projects).",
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
    subtitle: "Your personal assistant: a productivity and collaboration SaaS",
    meta: "Frontend Developer · Tecizeverything",
    kind: "Industry",
    categories: ["Industry", "Web"],
    badges: [],
    highlights: [
      "Migrated CRA → Vite + React 19 + TypeScript for much faster builds",
      "Drag-and-drop boards, rich-text editor and dashboards (Redux Toolkit, React Query)",
      "Real-time SignalR sync, Stripe billing and 30+ Playwright E2E tests",
    ],
    details: [
      "Migrated a large React app from Create React App to Vite + React 19 + TypeScript, making builds much faster and the codebase easier to maintain.",
      "Rebuilt the design system with shared design tokens and responsive layouts.",
      "Built the main product screens (drag-and-drop task boards, a rich-text editor with checklists and mentions, modals, forms and dashboards) with Redux Toolkit and React Query for state and data.",
      "Added live updates so boards and notifications refresh instantly for all users (SignalR), including session sync across browser tabs.",
      "Built the billing, licensing and integrations UI (Stripe payments, plan/seat management, DocuSign, Google Calendar, Outlook).",
      "Set up the testing and quality workflow: Vitest unit tests, 30+ Playwright end-to-end tests, ESLint and TypeScript checks running in CI.",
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
    meta: "MS course project · Nov 2026 – Present",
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
    name: "Serveus AI",
    subtitle: "Service marketplace connecting customers and providers",
    meta: "Frontend Developer · Tecizeverything",
    kind: "Industry",
    categories: ["Industry", "Web"],
    badges: [],
    highlights: [
      "Location-based services with Google Maps/Mapbox; optimized messaging interfaces",
      "Stripe and ACH payment workflows and production deployments",
      "Customer-to-provider connection request workflows",
    ],
    details: [
      "Developed frontend features with React and API integrations, including Google Maps/Mapbox for location-based services and optimized messaging interfaces for improved performance.",
      "Integrated Stripe and ACH payment workflows and contributed to infrastructure and production deployment processes for reliable releases.",
      "Developed customer-to-provider connection request workflows, integrating frontend interfaces with APIs to enable seamless service engagement and communication.",
    ],
    tags: ["React", "Google Maps", "Mapbox", "Stripe", "ACH", "REST APIs"],
    actions: [{ label: "Visit Site", href: links.projects.serveus, icon: "external" }],
  },
  {
    slug: "crewapex",
    name: "CrewApex",
    subtitle: "Platform for owner-operated service businesses",
    meta: "Frontend Developer & QA · Tecizeverything",
    kind: "Industry",
    categories: ["Industry", "Web"],
    badges: [],
    highlights: [
      "Responsive marketing website for lawn care, cleaning, HVAC and plumbing businesses",
      "Interactive visual elements and animations with Three.js",
      "QA testing of the platform's core business flows",
    ],
    details: [
      "Developed the responsive marketing website for a platform used by service businesses in lawn care, cleaning, HVAC and plumbing.",
      "Built interactive visual elements and animations with Three.js.",
      "Performed QA testing of the platform's core business flows.",
    ],
    tags: ["React 19", "Vite", "Tailwind CSS 4", "Three.js", "Lucide React"],
    actions: [{ label: "Visit Site", href: links.projects.crewApex, icon: "external" }],
  },
  {
    slug: "job-portal",
    name: "Job Portal",
    subtitle: "Full-stack hiring platform",
    meta: "Personal project · In development",
    kind: "Personal",
    categories: ["Web"],
    badges: ["Featured", "In Progress"],
    highlights: [
      "Employers post jobs and manage applicants; job seekers search and apply",
      "Secure Django REST API with JWT, role-based access and a super admin panel",
      "Fast filtered search with PostgreSQL indexes; pytest-django and GitHub Actions CI",
    ],
    description:
      "A full-stack job portal where employers post jobs and manage applicants, and job seekers search for jobs and apply online.",
    details: [
      "Role-based access control with separate dashboards and permissions for employers and job seekers.",
      "A super admin panel to manage users, verify employers, moderate job posts and see platform-wide statistics.",
      "A secure REST API with Django REST Framework, JWT login, custom permissions, rate limiting and Swagger/OpenAPI documentation.",
      "Fast job search with filters for location, job type and salary, plus pagination, optimized with PostgreSQL indexes and efficient ORM queries (select_related, prefetch_related).",
      "Private resume uploads with file type and size validation and secure cloud storage on Cloudinary.",
      "An application tracking system: employers shortlist or reject candidates, and applicants track their application status from their dashboard.",
      "An employer analytics dashboard with charts of job and application statistics, using SQL aggregations.",
      "A responsive React frontend with Tailwind CSS, TanStack Query, protected routes and JWT handling.",
      "Automated tests with pytest-django and a CI/CD pipeline on GitHub Actions that tests and lints every push.",
    ],
    note: "The landing page is live on Vercel. The full app will be deployed with Docker on Render and Neon PostgreSQL, with Sentry error monitoring, uptime checks and one-click demo accounts.",
    tags: [
      "Django",
      "Django REST Framework",
      "PostgreSQL",
      "React",
      "Tailwind CSS",
      "TanStack Query",
      "JWT",
      "Cloudinary",
      "pytest-django",
      "GitHub Actions",
    ],
    actions: [
      { label: "Live Demo", href: links.projects.jobPortal, icon: "external" },
      { label: "GitHub", href: links.projects.jobPortalRepo, icon: "github" },
    ],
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
    meta: "Apr 2025",
    kind: "Personal",
    categories: ["AI / ML", "Web"],
    badges: ["Featured"],
    highlights: [
      "Receive and manage anonymous questions and feedback",
      "Authentication and personal profile links",
      "Gemini-powered message suggestions",
    ],
    details: [
      "Built a full-stack app with authentication, personal profile links and anonymous message submission.",
      "Integrated the Gemini API to suggest AI-generated messages to users.",
      "Built responsive views for reading and managing received messages.",
      "Integrated backend services and database operations for user and message management.",
    ],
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
    meta: "Nov 2026",
    kind: "Personal",
    categories: ["Web"],
    badges: [],
    highlights: [
      "Automatic grades, class ranking and live stats (average, pass rate, top score)",
      "Hashed passwords, HTTP-only session cookies and CSRF protection",
      "Deployed across Vercel, Render and Neon",
    ],
    details: [
      "Built a full-stack web app where teachers sign up and manage their students' marks, with automatic grades, class ranking and live statistics (average, pass rate, top score).",
      "Added secure login: hashed passwords, 7-day HTTP-only session cookies, CSRF protection, and separate data per account, so each teacher sees only their own students.",
      "Deployed across Vercel, Render and Neon with an accessible, validated UI.",
    ],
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
      "React 19",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Redux Toolkit",
      "React Query",
      "Vite",
      "Tailwind CSS",
      "Material UI",
      "Bootstrap",
      "Three.js",
    ],
  },
  {
    title: "Backend & Data",
    skills: [
      "Python",
      "Django",
      "Django REST Framework",
      "Flask",
      "REST APIs",
      "JWT Auth",
      "SignalR",
      "SQL",
      "PostgreSQL (Neon)",
      "MongoDB Atlas",
      "Firebase",
    ],
  },
  {
    title: "AI & ML",
    skills: [
      "LLM Integration",
      "LLM Agents",
      "Google Gemini API",
      "Prompt Engineering",
      "PyTorch",
      "CNNs",
      "Neural Architecture Search",
      "Genetic Algorithms",
      "YOLO Object Detection",
      "ONNX",
      "Streamlit",
      "Model Deployment",
    ],
  },
  {
    title: "Testing & DevOps",
    skills: [
      "pytest-django",
      "Vitest",
      "Playwright",
      "ESLint",
      "Docker",
      "GitHub Actions",
      "CI/CD",
      "Vercel",
      "Render",
    ],
  },
  {
    title: "Integrations",
    skills: ["Stripe", "ACH", "DocuSign", "Google Calendar", "Outlook", "Google Maps", "Mapbox"],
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
  { name: "PostgreSQL for Everybody Specialization", issuer: "Coursera", inProgress: true },
  {
    name: "Google AI Essentials",
    issuer: "Google (Coursera)",
    date: "Nov 2025",
    inProgress: false,
  },
  {
    name: "Google Project Management",
    issuer: "Google (Coursera)",
    date: "Nov 2025",
    inProgress: false,
  },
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
