export type ProjectDetail = {
  name: string;
  slug: string;
  repoUrl: string | null;
  overview: string[];
  techStack: { category: string; technologies: string[] }[];
  contributors: {
    username: string;
    name: string;
    role?: string;
    contribution?: string;
  }[];
};

export const projectDetails: ProjectDetail[] = [
  {
    name: "D-Track",
    slug: "d-track",
    repoUrl: null,
    overview: [
      "D-Track is an internal work tracking and performance management platform developed for KMUTT’s Finance Office. It centralizes daily work records, employee and organizational information, performance cycles, KPI definitions, administrative review, and organization-level reporting. The system supports distinct employee, manager, and administrative workflows.",
      "The application consists of a Next.js frontend, a Go/Gin backend, and a PostgreSQL database. The backend follows Clean Architecture with repositories and use cases, integrates Redis and private object storage, and implements session-based authentication and role permissions. Separate infrastructure configuration supports local and staging environments, with production-oriented deployment guidance.",
    ],
    techStack: [
      {
        category: "Frontend",
        technologies: [
          "Next.js",
          "React",
          "TypeScript",
          "Material UI",
          "React Hook Form",
          "Zod",
          "Axios",
          "ApexCharts",
        ],
      },
      {
        category: "Backend",
        technologies: ["Go", "Gin", "GORM"],
      },
      {
        category: "Database & storage",
        technologies: ["PostgreSQL", "Redis", "Cloudflare R2"],
      },
      {
        category: "Authentication & email",
        technologies: ["Microsoft OAuth", "Argon2id", "Resend"],
      },
      {
        category: "Testing & infrastructure",
        technologies: ["Vitest", "Playwright", "Docker", "Caddy"],
      },
    ],
    contributors: [
      {
        username: "vixvify",
        name: "Asnawee Ezor",
        role: "Frontend Developer",
        contribution:
          "Designed and implemented frontend features for work recording, work-group management, performance views, and administrative exports. Improved role-aware access, date handling, reporting UX, and automated test coverage.",
      },
      {
        username: "ParkPawapon",
        name: "ParkPawapon",
      },
      {
        username: "aukabanana",
        name: "aukabanana",
      },
    ],
  },
  {
    name: "Faculty of Engineering ERP",
    slug: "kmutt-erp",
    repoUrl: null,
    overview: [
      "The Faculty of Engineering ERP is an administrative workflow system being developed at Intech Software House for KMUTT’s Faculty of Engineering. It centralizes faculty finance, procurement, and petty cash operations, helping staff manage administrative records, follow request progress, and maintain traceability across multi-step workflows.",
      "The finance module covers request tracking, state transitions, sequential approvals, document returns, and email notifications. Procurement manages procurement and contract lifecycles, deadlines, installments, and guarantee-expiry reminders. Petty cash handles loan and repayment records, fiscal-year numbering, due dates, filtering, reporting, and data exports. The project is currently in development.",
    ],
    techStack: [
      {
        category: "Frontend",
        technologies: ["Next.js"],
      },
      {
        category: "Backend",
        technologies: ["C#", "ASP.NET Core"],
      },
    ],
    contributors: [
      {
        username: "vixvify",
        name: "Asnawee Ezor",
        role: "Backend Developer",
        contribution:
          "Designed backend APIs, data models, and workflow logic for finance, procurement, and petty cash administration, including approval flows, record tracking, due-date handling, and reporting.",
      },
    ],
  },
  {
    name: "Bangmod Guesser",
    slug: "bangmod-guesser",
    repoUrl: "https://github.com/vixvify/bangmod-guesser",
    overview: [
      "Bangmod Guesser is a location-based guessing game that lets players explore KMUTT through photographs of real campus locations. Each game consists of five timed rounds in which players identify a location and place a marker on an interactive map. The score is calculated from the geographical distance between the guess and the correct position, with time-based scoring and a final leaderboard.",
      "The application manages game state, round deadlines, answer validation, and scoring on the server. It includes account authentication, administrative location and image management, and safeguards against duplicate submissions. The game also supports resuming an active session and preloading encrypted round images without exposing future clues before the round begins.",
    ],
    techStack: [
      {
        category: "Frontend",
        technologies: [
          "Next.js",
          "React",
          "TypeScript",
          "Material UI",
          "Tailwind CSS",
          "Leaflet",
          "React Hook Form",
        ],
      },
      {
        category: "Backend & validation",
        technologies: ["Node.js", "Zod", "Better Auth"],
      },
      {
        category: "Database & storage",
        technologies: [
          "PostgreSQL",
          "Prisma",
          "Upstash Redis",
          "Cloudflare R2",
        ],
      },
      {
        category: "Integration & testing",
        technologies: ["Resend", "Google OAuth", "Vitest", "Playwright"],
      },
    ],
    contributors: [
      {
        username: "vixvify",
        name: "Asnawee Ezor",
        role: "Full-Stack Developer",
        contribution:
          "Contributed to game and round management, server-side validation and encrypted question-image handling, authentication and suspension rules, leaderboards, admin features, accessibility, and automated checks.",
      },
      {
        username: "Auntonin",
        name: "Auntonin",
      },
      {
        username: "burqmet",
        name: "burqmet",
      },
    ],
  },
  {
    name: "ACS Website",
    slug: "acs-website",
    repoUrl: null,
    overview: [
      "The ACS Website is the official departmental portal for Applied Computer Science at KMUTT. It presents curriculum and course information, staff and student profiles, news, student projects, and academic activities through a public website and an administrative workspace for managing departmental content.",
      "The current architecture separates a Next.js portal from an Elysia backend. The portal uses feature-based services and repositories, while the backend manages structured academic data with PostgreSQL and Prisma, authentication with Better Auth, and media through S3-compatible RustFS. The infrastructure repository provides separate environment configuration and containerized releases.",
    ],
    techStack: [
      {
        category: "Frontend",
        technologies: [
          "Next.js",
          "React",
          "TypeScript",
          "Material UI",
          "Tailwind CSS",
          "TanStack Query",
          "React Hook Form",
          "Zod",
          "Zustand",
        ],
      },
      {
        category: "Backend",
        technologies: ["Elysia", "Node.js", "Bun", "Better Auth"],
      },
      {
        category: "Database & storage",
        technologies: [
          "PostgreSQL",
          "Prisma",
          "RustFS",
          "Supabase Storage (legacy)",
        ],
      },
      {
        category: "Testing & deployment",
        technologies: ["Vitest", "Docker"],
      },
    ],
    contributors: [
      {
        username: "vixvify",
        name: "Asnawee Ezor",
        role: "Full-Stack Developer",
        contribution:
          "Implemented frontend course forms, project and news management, student profile interfaces, and admin authentication. Developed backend modules for student, news, and professor management with validation, service/repository layers, and access control.",
      },
      {
        username: "Narutchai01",
        name: "Narutchai",
      },
      {
        username: "suchanan09",
        name: "ZM",
      },
      {
        username: "chanatip03",
        name: "Chanatip",
      },
    ],
  },
  {
    name: "Fluxen",
    slug: "fluxen",
    repoUrl: "https://github.com/vixvify/fluxen-core-service",
    overview: [
      "Fluxen is a Go-based job queue and task processing service designed to decouple long-running background work from application requests. Applications can submit typed jobs with structured payloads to named queues, assign priorities, inspect execution status, and cancel pending work through an authenticated API.",
      "External workers claim compatible jobs using renewable leases, report execution results, and retry recoverable failures. PostgreSQL provides durable job persistence across service restarts. Jobs can be reclaimed after an expired lease, so consumers are expected to make their side effects idempotent. The project explores concurrent worker coordination, reliable task lifecycle management, and API design.",
      "A React and Inertia.js dashboard provides queue summaries, job inspection, and a playground for submitting jobs, making the queue service usable through a visual interface as well as programmatically.",
    ],
    techStack: [
      {
        category: "Frontend",
        technologies: [
          "React",
          "TypeScript",
          "Inertia.js",
          "Tailwind CSS",
          "Vite",
        ],
      },
      {
        category: "Backend",
        technologies: ["Go", "Laravel for Go"],
      },
      {
        category: "Database",
        technologies: ["PostgreSQL"],
      },
    ],
    contributors: [
      {
        username: "vixvify",
        name: "Asnawee Ezor",
        role: "Full-Stack Developer",
        contribution:
          "Designed and implemented queue and worker-lease management, account authentication, durable job persistence, job status and priority controls, and the Inertia/React monitoring dashboard and API playground.",
      },
    ],
  },
  {
    name: "Cinefind",
    slug: "cinefind",
    repoUrl: "https://github.com/vixvify/cinefind-system",
    overview: [
      "CineFind is a movie discovery and content-based recommendation platform. Users search a TMDB-sourced catalog, select exactly five favorite films, and receive eleven movie recommendations tailored to their selections.",
      "The recommendation pipeline builds TF-IDF vectors from movie metadata including genres, keywords, cast, directors, and overviews. It uses cosine similarity to compare a combined preference vector with candidate movies, then applies Maximal Marginal Relevance (MMR) to reduce repetition among recommendations. Next.js handles catalog search and the browsing experience, while a Python/FastAPI service handles recommendation inference and shares a SQLite catalog.",
    ],
    techStack: [
      {
        category: "Frontend",
        technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Zod"],
      },
      {
        category: "Backend",
        technologies: ["Python", "FastAPI"],
      },
      {
        category: "Machine learning & data",
        technologies: ["Scikit-learn", "Pandas", "NumPy", "Joblib"],
      },
      {
        category: "Database & integration",
        technologies: ["SQLite", "TMDB API"],
      },
      {
        category: "Testing",
        technologies: ["Playwright"],
      },
    ],
    contributors: [
      {
        username: "vixvify",
        name: "Asnawee Ezor",
        role: "Full-Stack & Machine Learning Developer",
        contribution:
          "Implemented the movie catalog and recommendation interface, TMDB data preparation, TF-IDF and cosine similarity ranking, MMR diversification, model artifact generation, FastAPI integration, and end-to-end testing.",
      },
    ],
  },
  {
    name: "Veilframe",
    slug: "veilframe",
    repoUrl: "https://github.com/vixvify/veilframe-app",
    overview: [
      "Veilframe is a local-first video privacy application for Windows that helps users obscure sensitive visual information while retaining the surrounding video context. It automatically detects and tracks targets such as faces, license plates, and other objects, allowing users to choose exactly which targets should be blurred.",
      "The editing workspace provides a video preview, timeline-based blur intervals, keyframe adjustments, custom regions, and controls for blur strength and dimensions. Local project persistence allows unfinished edits to be reopened, and the processing pipeline exports the result as an MP4 while retaining the first source audio track when available. Video processing runs on the user’s computer rather than requiring a remote processing service.",
    ],
    techStack: [
      {
        category: "Desktop & frontend",
        technologies: ["Tauri", "Rust", "React", "TypeScript", "Vite"],
      },
      {
        category: "Backend",
        technologies: ["Python", "FastAPI", "Pydantic"],
      },
      {
        category: "Computer vision",
        technologies: ["PyTorch", "Ultralytics YOLO", "ByteTrack"],
      },
      {
        category: "Video processing & storage",
        technologies: ["FFmpeg", "PyAV", "Pillow", "NumPy", "IndexedDB"],
      },
    ],
    contributors: [
      {
        username: "vixvify",
        name: "Asnawee Ezor",
        role: "Desktop Application & Computer Vision Developer",
        contribution:
          "Designed and implemented the video editor, automatic detection and tracking, selective blur pipeline, local project persistence, timeline controls, and Windows desktop packaging.",
      },
    ],
  },
  {
    name: "Yoodee",
    slug: "yoodee",
    repoUrl: null,
    overview: [
      "Yoodee is a condominium billing management system designed to support property administration by organizing resident charges, invoices, and payment records. It aims to make recurring billing information easier for property managers to maintain and retrieve from a centralized system.",
      "The backend is developed as an API using NestJS, with the application’s core purpose centered on managing billing records and the relationships between residents, charges, and payments.",
    ],
    techStack: [
      {
        category: "Backend",
        technologies: ["NestJS"],
      },
    ],
    contributors: [
      {
        username: "vixvify",
        name: "Asnawee Ezor",
        role: "Backend Contributor",
        contribution:
          "Contributed to the development of the condominium billing backend.",
      },
      {
        username: "ParkPawapon",
        name: "ParkPawapon",
      },
      {
        username: "aukabanana",
        name: "aukabanana",
      },
    ],
  },
  {
    name: "Workora",
    slug: "workora",
    repoUrl: "https://github.com/vixvify/workora-service",
    overview: [
      "Workora is a co-working space management platform designed to streamline workspace reservations, membership management, and space availability. The platform provides a centralized system for users to discover and reserve workspaces while enabling administrators to manage facilities and bookings efficiently.",
      "The application is developed using Next.js for the frontend and ASP.NET Core for the backend, with a layered architecture that separates business logic, data access, and API endpoints to improve maintainability and scalability.",
    ],
    techStack: [
      {
        category: "Frontend",
        technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Material UI"],
      },
      {
        category: "Backend",
        technologies: ["C#", "ASP.NET Core"],
      },
      {
        category: "Database",
        technologies: ["PostgreSQL"],
      },
    ],
    contributors: [
      {
        username: "vixvify",
        name: "Asnawee Ezor",
        role: "Full-Stack Developer",
        contribution:
          "Responsible for end-to-end application development, including frontend implementation, backend architecture, database design, RESTful API development, and workspace reservation business logic.",
      },
    ],
  },
  {
    name: "ByteForge",
    slug: "byteforge",
    repoUrl: "https://github.com/vixvify/byteforge-game",
    overview: [
      "ByteForge is a 2D educational puzzle-adventure game built around foundational cybersecurity and computing concepts. Players explore a data archive, collect evidence, unlock clues through mini-games, and solve challenges involving Caesar cipher, Linux-style terminal commands, and SQL queries to progress through the story.",
      "The game includes five replayable campaigns with seven stages each, stage unlocking, scoring, and saved progress. Terminal challenges run in a simulated filesystem, while database challenges use an in-memory SQLite environment. The JavaFX application separates game progression, level definitions, exploration mechanics, and persistence, combining learning with interactive problem-solving.",
    ],
    techStack: [
      {
        category: "Game development",
        technologies: ["Java", "JavaFX", "FXML"],
      },
      {
        category: "Data & simulation",
        technologies: ["SQLite", "JDBC", "SQL", "Node.js", "just-bash"],
      },
      {
        category: "Testing & build",
        technologies: ["JUnit", "Maven"],
      },
    ],
    contributors: [
      {
        username: "vixvify",
        name: "Asnawee Ezor",
        role: "Java Game Developer",
        contribution:
          "Implemented game progression and campaign logic, exploration mechanics, user interfaces and mission controls, SQL and terminal challenge interactions, and saved-session recovery.",
      },
      {
        username: "Puwizz",
        name: "Puwizz",
      },
    ],
  },
  {
    name: "Neurosight",
    slug: "neurosight",
    repoUrl: "https://github.com/vixvify/neurosight-system",
    overview: [
      "NeuroSight is an educational computer vision project focused on detecting and segmenting suspected brain tumor regions in MRI images. The current application uses a custom PyTorch U-Net to generate a pixel-level mask on a single MRI slice, which can be inspected as a visual overlay.",
      "The project combines patient-level dataset preparation, training and evaluation, and inference through a FastAPI service. U-Net training uses a combined binary cross-entropy and Dice loss with Dice and IoU metrics. A React/Vite interface accepts MRI images and displays the resulting mask and coverage. Earlier YOLO experiments explored bounding-box detection. NeuroSight is an educational and research project, not a clinically validated diagnostic tool.",
    ],
    techStack: [
      {
        category: "Frontend",
        technologies: ["React", "TypeScript", "Vite"],
      },
      {
        category: "Backend",
        technologies: ["Python", "FastAPI"],
      },
      {
        category: "Deep learning",
        technologies: [
          "PyTorch",
          "U-Net",
          "Ultralytics YOLO (earlier experiments)",
        ],
      },
      {
        category: "Image processing & data",
        technologies: ["OpenCV", "NumPy", "Pillow", "Matplotlib"],
      },
      {
        category: "Testing & infrastructure",
        technologies: ["Pytest", "Docker", "Nginx"],
      },
    ],
    contributors: [
      {
        username: "vixvify",
        name: "Asnawee Ezor",
        role: "Full-Stack & Computer Vision Developer",
        contribution:
          "Prepared and normalized MRI datasets, trained and evaluated YOLO and U-Net models, implemented the FastAPI inference pipeline and React MRI workspace, and improved model validation and visualization.",
      },
    ],
  },
  {
    name: "Pirahus",
    slug: "pirahus",
    repoUrl: "https://github.com/Some1Names/PirahusNext",
    overview: [
      "Pirahus is a gamified code-sibling matching platform designed for university students to discover their paired senior or mentor through clues. Students earn points by participating in mini-games and spend them to unlock hints, turning an orientation activity into an interactive experience.",
      "The platform includes mentor and mentee profiles, hint management, a leaderboard, point transactions, cosmetic items, gifting, and administration tools to manage participants and shop items. It combines a database-backed matching workflow with an engaging interface built around animations and game-like interactions.",
    ],
    techStack: [
      {
        category: "Frontend",
        technologies: [
          "Next.js",
          "React",
          "TypeScript",
          "Tailwind CSS",
          "Three.js",
          "React Three Fiber",
          "GSAP",
          "Framer Motion",
          "Zustand",
        ],
      },
      {
        category: "Backend & security",
        technologies: ["Node.js", "Zod", "JWT", "bcrypt"],
      },
      {
        category: "Database",
        technologies: ["PostgreSQL", "Prisma"],
      },
    ],
    contributors: [
      {
        username: "vixvify",
        name: "Asnawee Ezor",
        role: "Full-Stack Developer",
        contribution:
          "Developed authentication and profile services, mentor/mentee management, points and hint unlocking workflows, shop operations, mini-game record APIs, rate limiting, and administrative tools.",
      },
      {
        username: "Some1Names",
        name: "Some1Names",
      },
      {
        username: "Ch3323",
        name: "Ch3323",
      },
    ],
  },
  {
    name: "Matrix Solver",
    slug: "matrix-solver",
    repoUrl: "https://github.com/vixvify/matrix-solver",
    overview: [
      "Matrix Solver is an interactive web application for solving systems of linear equations and exploring fundamental matrix algorithms. It provides dedicated calculation pages for Gaussian elimination, Gauss–Jordan elimination, the inverse matrix method, and LU decomposition.",
      "Designed as a learning-oriented tool, it brings several numerical methods into a single browser interface, allowing students to compare different approaches to matrix problems without performing every intermediate calculation manually.",
    ],
    techStack: [
      {
        category: "Web development",
        technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      },
    ],
    contributors: [
      {
        username: "vixvify",
        name: "Asnawee Ezor",
        role: "Frontend Developer",
        contribution:
          "Implemented equation input and matrix calculation workflows, improved Gaussian elimination and LU decomposition logic, developed inverse-matrix functionality, and refined the interface and error feedback.",
      },
      {
        username: "Asaleema",
        name: "Asaleema",
      },
    ],
  },
  {
    name: "Glory",
    slug: "glory",
    repoUrl: "https://github.com/vixvify/glory-portal",
    overview: [
      "Glory is a full-stack movie discovery and streaming platform focused on Thai films, including school and university productions. Users can browse movies by category or institution, explore trending titles, view film details, watch linked video content, submit ratings and reviews, and maintain personalized favorites.",
      "The system also provides creator and crew profiles, film and crew management, and administrative workflows. A Next.js frontend communicates with a dedicated Elysia API backed by PostgreSQL, with separate business services and repository implementations to support long-term maintainability. The project includes caching, media asset storage, and watch-session records.",
    ],
    techStack: [
      {
        category: "Frontend",
        technologies: [
          "Next.js",
          "React",
          "TypeScript",
          "Material UI",
          "TanStack Query",
          "Zustand",
          "React Player",
          "Zod",
        ],
      },
      {
        category: "Backend",
        technologies: ["Bun", "Elysia"],
      },
      {
        category: "Database & storage",
        technologies: ["PostgreSQL", "Prisma", "Redis", "Cloudflare R2"],
      },
      {
        category: "Integration",
        technologies: ["YouTube"],
      },
    ],
    contributors: [
      {
        username: "vixvify",
        name: "Asnawee Ezor",
        role: "Full-Stack Developer",
        contribution:
          "Implemented movie, crew, rating and master-data services and repositories; developed authentication and profile management, movie discovery features, and frontend query/state integration.",
      },

      {
        username: "Puwizz",
        name: "Puwizz",
      },
      {
        username: "thirasak181",
        name: "thirasak181",
      },
    ],
  },
  {
    name: "Launchyard",
    slug: "launchyard",
    repoUrl: "https://github.com/vixvify/launchyard-app",
    overview: [
      "Launchyard is a local-first desktop workspace that helps developers organize their projects and manage the services associated with them. Instead of switching between multiple terminals, developers can register projects, start and stop services, monitor process status, run build commands, and inspect real-time logs within one interface.",
      "The React interface communicates directly with native Rust commands through Tauri IPC. The Rust layer handles process lifecycle management, port checks, Git operations, and Docker Compose workflows. Project configuration persists locally in JSON, and no separate HTTP backend or Node.js process is required for the application itself at runtime.",
    ],
    techStack: [
      {
        category: "Desktop development",
        technologies: [
          "Tauri",
          "Rust",
          "React",
          "TypeScript",
          "Vite",
          "Tailwind CSS",
        ],
      },
      {
        category: "Local integration & storage",
        technologies: ["Git", "Docker", "Serde", "JSON"],
      },
    ],
    contributors: [
      {
        username: "vixvify",
        name: "Asnawee Ezor",
        role: "Desktop Application Developer",
        contribution:
          "Implemented the desktop project workspace, native Rust process management, service start/stop and logs, Git operations, port checks, Docker workflows, and local configuration persistence.",
      },
    ],
  },
  {
    name: "Bangkok Planetarium",
    slug: "bangkok-planetarium",
    repoUrl: "https://github.com/vixvify/planetarium",
    overview: [
      "Bangkok Planetarium is an interactive browser-based simulation inspired by the experience of visiting a planetarium in Bangkok. It renders a three-dimensional sky dome and lets users explore the sky using a simulation based on Bangkok’s geographical location.",
      "The interface supports time and playback-speed controls, constellation and label toggles, and distinct lobby, sky, and movie modes. Users can also project locally selected images or videos onto the dome using fisheye or equirectangular mapping. The project combines web development, real-time 3D graphics, astronomical calculations, and interactive controls.",
    ],
    techStack: [
      {
        category: "Web development",
        technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      },
      {
        category: "3D graphics",
        technologies: ["Three.js", "WebGL", "GLSL"],
      },
    ],
    contributors: [
      {
        username: "vixvify",
        name: "Asnawee Ezor",
        role: "Frontend & 3D Graphics Developer",
        contribution:
          "Implemented Three.js sky-dome rendering with custom shaders, astronomical calculations, interactive time and presentation controls, and dome-based media playback.",
      },
    ],
  },
  {
    name: "Matrix-analyzer",
    slug: "matrix-analyzer",
    repoUrl: "https://github.com/vixvify/matrix-analyzer",
    overview: [
      "Matrix Analyzer is a web application for studying eigenvalues, eigenvectors, and matrix diagonalization. It supports real-valued 2×2 and 3×3 matrices and calculates the characteristic equation, eigenvalues, eigenvectors, and algebraic and geometric multiplicities.",
      "The tool determines whether the matrix is diagonalizable over the real numbers based on the number of linearly independent eigenvectors. When possible, it constructs the matrices P, D, and P⁻¹; otherwise, it explains the reason. Mathematical domain logic is separated from the interface to improve maintainability and support clear educational feedback.",
    ],
    techStack: [
      {
        category: "Web development",
        technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      },
    ],
    contributors: [
      {
        username: "vixvify",
        name: "Asnawee Ezor",
        role: "Frontend Developer",
        contribution:
          "Implemented the matrix calculation interface, characteristic polynomial solver, eigenvalue and eigenvector analysis, diagonalization logic, numerical operations, and error feedback.",
      },
    ],
  },
  {
    name: "Letter from Where",
    slug: "letter-from-where",
    repoUrl: "https://github.com/vixvify/letter-from-where",
    overview: [
      "Letter from Where is an interactive storytelling website designed for people who experience imposter syndrome. It presents a reflective narrative through sequential scenes, combining text, visuals, sound, transitions, and user choices to create a more personal experience than a conventional informational website.",
      "The project uses configurable scenes and reusable interactions to support different narrative moments, including choice-based and input-driven content. A database-backed data collection workflow and authenticated dashboard support the project’s content and response management. It is a creative storytelling experience, not a clinical mental health assessment or treatment.",
    ],
    techStack: [
      {
        category: "Frontend",
        technologies: [
          "Next.js",
          "React",
          "TypeScript",
          "Tailwind CSS",
          "Material UI",
          "Zustand",
          "React Hook Form",
        ],
      },
      {
        category: "Backend & security",
        technologies: ["Node.js", "Zod", "JWT"],
      },
      {
        category: "Database",
        technologies: ["PostgreSQL", "Prisma"],
      },
    ],
    contributors: [
      {
        username: "vixvify",
        name: "Asnawee Ezor",
        role: "Full-Stack Developer",
        contribution:
          "Developed interactive scenes, choice and input flows, audio and video transitions, data collection and administrative dashboard features, and CSV exports.",
      },
      {
        username: "Asaleema",
        name: "Asaleema",
      },
    ],
  },
];

export const projectDetailsBySlug = Object.fromEntries(
  projectDetails.map((project) => [project.slug, project]),
) as Record<string, ProjectDetail>;

export const projectDetailsByName = Object.fromEntries(
  projectDetails.map((project) => [project.name, project]),
) as Record<string, ProjectDetail>;
