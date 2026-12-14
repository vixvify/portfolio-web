type ProjectCollaborator = {
  username: string;
  name?: string;
  avatarUrl?: string;
};

export type Project = {
  name: string;
  repoUrl: string;
  type: string;
  image: string;
  previewVideo?: string;
  previewDescription?: string;
  previewCaptions?: string;
  description: string;
  stack: string[];
  collaborators?: ProjectCollaborator[];
};

export type Experience = {
  period: string;
  role: string;
  company: string;
  type: "Internship" | "Freelance" | "Full-time" | "Part-time";
  current?: boolean;
};

export const experience: Experience[] = [
  {
    period: "2026 — Present",
    role: "Full Stack Developer",
    company: "Intech Software House",
    type: "Freelance",
    current: true,
  },
  {
    period: "Jun - Aug 2026",
    role: "Developer",
    company: "PTT Public Company Limited",
    type: "Internship",
    current: false,
  },
];

export const frontend = [
  { name: "React", icon: "react", color: "#61dafb" },
  { name: "Next.js", icon: "nextdotjs", color: "#ffffff" },
  { name: "Tailwind CSS", icon: "tailwindcss", color: "#38bdf8" },
  { name: "MUI", icon: "mui", color: "#007fff" },
];

export const backend = [
  { name: "Express.js", icon: "express", color: "#339933" },
  { name: "NestJS", icon: "nestjs", color: "#e0234e" },
  { name: "Golang", icon: "go", color: "#00add8" },
  { name: "Spring Boot", icon: "springboot", color: "#6db33f" },
  {
    name: "Elysia",
    iconUrl: "https://elysiajs.com/assets/elysia.svg",
    color: "#f4f4f5",
  },
  { name: "FastAPI", icon: "fastapi", color: "#009688" },
];

export const ai = [
  { name: "Python", icon: "python", color: "#3776ab" },
  { name: "PyTorch", icon: "pytorch", color: "#ee4c2c" },
  { name: "OpenCV", icon: "opencv", color: "#5c3ee8" },
  { name: "NumPy", icon: "numpy", color: "#4dabcf" },
  { name: "Pandas", icon: "pandas", color: "#150458" },
  { name: "Scikit-learn", icon: "scikitlearn", color: "#f7931e" },
];

export const database = [
  { name: "PostgreSQL", icon: "postgresql", color: "#4169e1" },
  { name: "SQL", iconText: "SQL", color: "#4479a1" },
  { name: "MongoDB", icon: "mongodb", color: "#47a248" },
  { name: "SQLite", icon: "sqlite", color: "#003b57" },
  { name: "Redis", icon: "redis", color: "#ff4438" },
  { name: "Prisma", icon: "prisma", color: "#ffffff" },
];

export const infrastructure = [
  { name: "Docker", icon: "docker", color: "#2496ed" },
  { name: "Nginx", icon: "nginx", color: "#009639" },
  { name: "Linux", icon: "linux", color: "#fcc624" },
  { name: "Grafana", icon: "grafana", color: "#f46800" },
  { name: "Prometheus", icon: "prometheus", color: "#e6522c" },
  { name: "GitHub Actions", icon: "githubactions", color: "#2088ff" },
  { name: "Cloudflare", icon: "cloudflare", color: "#f38020" },
];

export const testing = [
  { name: "Vitest", icon: "vitest", color: "#6e9f18" },
  { name: "Playwright", iconText: "PW", color: "#2ead33" },
  { name: "Supertest", iconText: "ST", color: "#64748b" },
];

export const tools = [
  { name: "Git", icon: "git", color: "#f05032" },
  { name: "Figma", icon: "figma", color: "#f24e1e" },
  { name: "Postman", icon: "postman", color: "#ff6c37" },
];

export const projects: Project[] = [
  {
    name: "D-Track",
    repoUrl: "https://github.com/ParkPawapon/worklog-pa-fe",
    type: "Internal platform",
    image: "/d-track.png",
    description:
      "An internal work tracking and performance management system for KMUTT's Finance Office, featuring daily task tracking, performance evaluation, organizational management, and reporting.",
    stack: ["Next.js", "Golang"],
    collaborators: [
      {
        username: "ParkPawapon",
        name: "ParkPawapon",
        avatarUrl: "",
      },
      {
        username: "aukabanana",
        name: "aukabanana",
        avatarUrl: "",
      },
    ],
  },
  {
    name: "Bangmod Guesser",
    repoUrl: "https://github.com/vixvify/bangmod-guesser",
    type: "University Gameplay",
    image: "/bmg.png",
    description:
      "A location-guessing game where players explore KMUTT by identifying campus locations from photos.",
    stack: ["Next.js"],
    previewVideo: "/previews/bmg.mp4",
    previewDescription: "Guess where each photo was taken on the KMUTT campus.",
    collaborators: [
      {
        username: "Auntonin",
        name: "Auntonin",
        avatarUrl: "",
      },
      {
        username: "burqmet",
        name: "burqmet",
        avatarUrl: "",
      },
    ],
  },
  {
    name: "ACS Website",
    repoUrl: "https://github.com/Narutchai01/acs-fe",
    type: "Department website",
    image: "/acs.png",
    description:
      "The official website for the Applied Computer Science department at KMUTT, showcasing program information and activities.",
    stack: ["Next.js", "Elysia"],
    collaborators: [
      {
        username: "Narutchai01",
        name: "Narutchai",
        avatarUrl: "",
      },
      {
        username: "suchanan09",
        name: "ZM",
        avatarUrl: "",
      },
      {
        username: "chanatip03",
        name: "Chanatip",
        avatarUrl: "",
      },
    ],
  },
  {
    name: "Fluxen",
    repoUrl: "https://github.com/vixvify/fluxen-core-service",
    type: "Job Queue & Task Processing Engine",
    image: "/fluxen.png",
    description:
      "A Go-powered job queue engine designed for asynchronous task processing, concurrent worker management, job scheduling, and reliable background execution.",
    stack: ["Golang"],
  },
  {
    name: "Cinefind",
    repoUrl: "https://github.com/vixvify/cinefind-system",
    type: "AI Recommendation System",
    image: "/cinefind.png",
    description:
      "An AI-powered movie recommendation system that suggests movies based on user preferences using content-based filtering and TF-IDF.",
    stack: ["Next.js", "Python"],
  },
  {
    name: "Veilframe",
    repoUrl: "https://github.com/vixvify/veilframe-app",
    type: "Computer Vision Application",
    image: "/veilframe.png",
    previewVideo: "/previews/veilframe.mp4",
    previewDescription:
      "Protect video privacy with intelligent object detection and selective blurring.",
    description:
      "An intelligent video privacy application that uses computer vision to detect and selectively blur sensitive objects, allowing users to control what remains visible while preserving the original video context.",
    stack: ["Tauri", "Python"],
  },
];

export const allProjects: Project[] = [
  ...projects,
  {
    name: "Yoodee",
    repoUrl: "https://github.com/INTECH-Software-House/property-billing-api",
    type: "Condo billing system",
    image: "/coming-soon.png",
    description:
      "A condo billing management system for tracking resident charges, invoices, and payment records.",
    stack: ["NestJS"],
    collaborators: [
      {
        username: "ParkPawapon",
        name: "ParkPawapon",
        avatarUrl: "",
      },
      {
        username: "aukabanana",
        name: "aukabanana",
        avatarUrl: "",
      },
    ],
  },
  {
    name: "ByteForge",
    repoUrl: "https://github.com/vixvify/byteforge-game",
    type: "Desktop Game",
    image: "/cipher.png",
    previewVideo: "/previews/cipher.mp4",
    previewDescription: "Solve puzzles in cryptography, Linux, and SQL.",
    description:
      "An interactive cybersecurity puzzle game featuring challenges in cryptography, Linux commands, and SQL, designed to promote learning through gameplay.",
    stack: ["Java"],
  },
  {
    name: "Neurosight",
    repoUrl: "https://github.com/vixvify/neurosight-system",
    type: "Medical AI & Computer Vision",
    image: "/neuro.png",
    previewDescription:
      "Protect video privacy with intelligent object detection and selective blurring.",
    description:
      "A deep learning project designed to detect and segment brain tumor regions from MRI scans using computer vision, featuring automated image preprocessing, model training, performance evaluation, and visual prediction results.",
    stack: ["Next.js", "Python"],
  },

  {
    name: "Pirahus",
    repoUrl: "https://github.com/Some1Names/PirahusNext",
    type: "Web platform",
    image: "/pirahus.png",
    description:
      "A code-sibling matching platform where students earn points and exchange clues to discover their paired senior.",
    stack: ["Next.js"],
    collaborators: [
      {
        username: "Some1Names",
        name: "Some1Names",
        avatarUrl: "",
      },
    ],
  },
  {
    name: "Matrix Solver",
    repoUrl: "https://github.com/vixvify/matrix-solver",
    type: "Web Application",
    image: "/ms.png",
    description:
      "A web-based tool for solving systems of linear equations using various matrix computation methods.",
    stack: ["Next.js"],
  },
  {
    name: "Glory",
    repoUrl: "https://github.com/vixvify/glory-portal",
    type: "Movie Streaming Platform",
    image: "/glory.png",
    description:
      "A full-stack Thai movie streaming platform featuring movie playback, category browsing, reviews, and personalized watchlists.",
    stack: ["Next.js", "Elysia"],
    collaborators: [
      {
        username: "Some1Names",
        name: "Some1Names",
        avatarUrl: "",
      },
    ],
  },
  {
    name: "Launchyard",
    repoUrl: "https://github.com/vixvify/launchyard-app",
    type: "Developer Productivity Tool",
    image: "/lyd.png",
    description:
      "A local-first desktop application for managing development projects, controlling services, monitoring processes, and viewing real-time logs from a unified workspace.",
    stack: ["Tauri", "Rust"],
  },
  {
    name: "Bangkok Planetarium",
    repoUrl: "https://github.com/vixvify/planetarium",
    type: "Web simulation",
    image: "/bangkok planetarium.png",
    description: "A web-based simulation of Bangkok Planetarium.",
    previewVideo: "/previews/planet.mp4",
    previewDescription:
      "Explore Bangkok’s planetarium in a browser-based simulation.",
    stack: ["Next.js"],
  },
  {
    name: "Matrix-analyzer",
    repoUrl: "https://github.com/vixvify/matrix-analyzer",
    type: "Web Application",
    image: "/ma.png",
    description:
      "A web-based tool for matrix analysis, eigenvalue computation, and matrix diagonalization.",
    stack: ["Next.js"],
  },
  {
    name: "Letter from Where",
    repoUrl: "https://github.com/vixvify/letter-from-where",
    type: "Storytelling website",
    image: "/letterfromwhere.png",
    description:
      "A storytelling website for people experiencing imposter syndrome.",
    stack: ["Next.js"],
  },
];

export const profilePhoto: string | null = "/profile.png";

export const contacts = [
  { label: "GitHub", value: "vixvify", href: "https://github.com/vixvify" },
  {
    label: "Instagram",
    value: "vixvify_v",
    href: "https://instagram.com/vixvify_v",
  },
  {
    label: "Email",
    value: "asnaweeezor@gmail.com",
    href: "mailto:asnaweeezor@gmail.com",
  },
];
