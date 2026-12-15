export type ProjectStatus =
  | 'Live'
  | 'Completed'
  | 'Active Development'
  | 'Prototype / Demo'
  | 'In Progress';

export interface CaseStudySection {
  key: string;
  label: string;
  content: string;
  isPlaceholder?: boolean;
}

export interface ProjectRecord {
  id: string;
  title: string;
  category: string;
  description: string;
  problem: string;
  solution: string;
  contribution: string;
  status: ProjectStatus;
  repository: string;
  repositoryNote?: string;
  liveDemo?: string;
  screenshots: string[];
  demoVideo?: string;
  screenshotPlaceholderLabel?: string;
  technologies: string[];
  featured: boolean;
  attributionNote?: string;
  resumeConnection?: string;
  caseStudySections: CaseStudySection[];
}

export const PROJECTS: ProjectRecord[] = [
  {
    id: 'opporhub',
    title: 'OpporHub',
    category: 'Opportunity Discovery Platform for Tech Students',
    description:
      'Opportunity discovery platform built during the 6-week YouStart Entrepreneurship Fellowship at Polygnan (2026), pairing structured discovery with an AI assistant and live trending pulse.',
    problem:
      'Tech students miss relevant hackathons, conferences, workshops, open-source programs, and internships because announcements are scattered across disconnected groups and feeds.',
    solution:
      'Designed and deployed a centralized discovery hub with category cards, Approval Queue, global search, AI assistant support, and a Trending Now Live Pulse panel.',
    contribution:
      'Led development during the 6-week YouStart Entrepreneurship Fellowship at Polygnan (2026); ran user discovery with 45+ students, iterated the MVP with mentor feedback, earned Top 7 selection, and presented at Demo Day to 10+ mentors and judges.',
    status: 'Live',
    repository: 'https://github.com/Preksha07-ap/OpporHub',
    repositoryNote: 'Private repository (live demo publicly accessible)',
    liveDemo: 'https://opporhub-1.onrender.com',
    screenshots: ['/assets/projects/opporhub-dashboard.webp'],
    technologies: [
      'React.js',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'MongoDB Atlas',
      'Mongoose',
      'JWT (RBAC)',
      'Framer Motion',
      'Cloudinary',
      'Render',
      'AI Assistant',
    ],
    featured: true,
    resumeConnection: 'YouStart Entrepreneurship Fellow | Polygnan (2026) — Top 7 Project',
    caseStudySections: [
      {
        key: 'overview',
        label: 'Overview & Fellowship Context',
        content:
          'OpporHub is an opportunity discovery platform built for tech students during the six-week YouStart Entrepreneurship Fellowship at Polygnan (2026). Selected among the Top 7 Projects and pitched at Demo Day to 10+ mentors and judges.',
      },
      {
        key: 'discovery',
        label: 'User Discovery & Validation',
        content:
          'Conducted user discovery and problem validation, gathering feedback from 45+ students to identify how scattered announcements make relevant hackathons, conferences, internships, and open-source programs hard to discover.',
      },
      {
        key: 'iteration',
        label: 'MVP Iteration & Product Design',
        content:
          'Iterated the MVP and refined the business model through mentor feedback. Designed a category-driven dashboard paired with an Approval Queue, global search, AI assistant support, and a Trending Now feed.',
      },
    ],
  },
  {
    id: 'queuemind-ai',
    title: 'QueueMind AI',
    category: 'Intelligent IT Helpdesk Ticket Management System',
    description:
      'Multi-organization IT helpdesk platform built with FastAPI, React, and MySQL—integrating SVM classification, Sentence Transformers semantic search, Qdrant vector retrieval, and RAG troubleshooting.',
    problem:
      'Campus and enterprise IT teams face manual triage delays, duplicate ticket submissions, inconsistent priority routing, and fragmented troubleshooting knowledge across organizations.',
    solution:
      'Architected a multi-tenant platform separating User and Organizer portals with FastAPI/MySQL persistence, SVM ticket classification, Qdrant semantic duplicate detection, and RAG-grounded resolution support.',
    contribution:
      'Designed the multi-organization workflow and portal UI (React 19, TypeScript, Tailwind CSS) alongside FastAPI, SQLAlchemy, Alembic, MySQL backend architecture and modular AI/RAG pipelines.',
    status: 'Active Development',
    repository: 'https://github.com/Preksha07-ap/QueueMind-AI',
    screenshots: ['/assets/projects/queuemind-dashboard.webp'],
    technologies: [
      'React 19',
      'TypeScript',
      'Tailwind CSS',
      'Vite',
      'FastAPI',
      'MySQL',
      'SQLAlchemy',
      'Pydantic',
      'Alembic',
      'SVM',
      'Scikit-learn',
      'Sentence Transformers',
      'Qdrant',
      'RAG',
      'Ollama',
    ],
    featured: true,
    caseStudySections: [
      {
        key: 'overview',
        label: 'Overview',
        content:
          'QueueMind AI is an intelligent multi-organization IT helpdesk ticket management system designed to streamline incident submission, automated classification, priority prediction, duplicate detection, and resolution support.',
      },
    ],
  },
  {
    id: 'civicpulse',
    title: 'CivicPulse',
    category: 'Intelligent Civic Complaint Management Platform',
    description:
      'Collaborative civic complaint tracking and geospatial governance platform featuring JWT/RBAC authentication, Recharts analytics dashboards, duplicate detection, and OpenStreetMap integration.',
    problem:
      'Municipal complaint workflows often lack location precision, duplicate detection, and clear SLA visibility between citizens, department staff, and administrators.',
    solution:
      'Built a multi-role platform with a 5-step Citizen filing wizard, Haversine geospatial duplicate detection (100m), automated department SLA deadlines, Recharts analytics, and interactive OpenStreetMap markers.',
    contribution:
      'Collaborative team build hosted under collaborator repository (keerthanam0905-22/CivicPulse); worked on complaint tracking workflows, role-based authentication, analytics dashboards, and OpenStreetMap mapping integration without claiming solo creation of the full repo.',
    status: 'Completed',
    repository: 'https://github.com/keerthanam0905-22/CivicPulse',
    attributionNote:
      'Collaborative team project hosted under collaborator repository keerthanam0905-22/CivicPulse.',
    screenshots: ['/assets/projects/civicpulse-dashboard.webp'],
    technologies: [
      'React 19',
      'TypeScript',
      'Vite',
      'Recharts',
      'OpenStreetMap',
      'Axios',
      'FastAPI',
      'SQLAlchemy',
      'SQLite',
      'JWT',
      'bcrypt',
      'RBAC',
    ],
    featured: true,
    caseStudySections: [
      {
        key: 'overview',
        label: 'Overview',
        content:
          'CivicPulse is a multi-role civic complaint management platform designed for citizens, municipal department staff, and administrators to file, triage, map, and track neighborhood infrastructure issues.',
      },
    ],
  },
  {
    id: 'manufacturing-assistant',
    title: 'Manufacturing Assistant',
    category: 'Industrial Operations & AI Copilot Console',
    description:
      'Additional portfolio prototype (separate from resume) demonstrating Admin PDF manual ingestion, Qdrant vector retrieval, Supervisor LOTO sign-offs, and an Engineer AI Technical Copilot.',
    problem:
      'Plant technicians need fast, machine-specific troubleshooting from dense equipment manuals without cross-contaminating procedures across distinct CNC, hydraulic, or robotic assets.',
    solution:
      'Demonstrated three role-specific consoles—Admin Console (machine registry, PDF ingestion & Qdrant retrieval tester), Supervisor Portal (floor telemetry & LOTO sign-offs), and Engineer Workstation (Ask AI Copilot).',
    contribution:
      'Verified additional portfolio prototype demonstrated via recorded walkthrough (Manufacturing Assistant dashboard.mp4); retained strictly as a separate non-resume portfolio exhibit.',
    status: 'Prototype / Demo',
    repository: 'https://github.com/Preksha07-ap/manufacturing-assistant',
    repositoryNote: 'Additional portfolio project · Demo walkthrough supplied',
    screenshots: [],
    demoVideo: '/assets/projects/manufacturing-assistant-demo.mp4',
    technologies: ['React & TypeScript', 'Django', 'Qdrant', 'OpenAI API / RAG'],
    featured: false,
    attributionNote:
      'Additional portfolio build demonstrated via supplied walkthrough video (separate from resume entries).',
    caseStudySections: [],
  },
  {
    id: 'fitprofile',
    title: 'FitProfile',
    category: 'Universal Clothing Size Recommendation Platform',
    description:
      'In-progress platform exploring universal clothing size recommendations across brands—informed by 10 user interviews and built around shopper/seller workflows and size-chart matching.',
    problem:
      'Inconsistent sizing across apparel brands creates high uncertainty for online shoppers and frequent size-related friction for sellers.',
    solution:
      'Designing dual shopper and seller workflows around normalized brand size-chart matching and AI-assisted measurement exploration.',
    contribution:
      'Conducted 10 user research interviews, mapped shopper and seller product flows, and am currently prototyping size-chart matching and measurement estimation logic.',
    status: 'In Progress',
    repository: 'https://github.com/Preksha07-ap/FitProfile',
    repositoryNote: 'In-progress repository',
    screenshots: [],
    technologies: [
      'User Research (10 Interviews)',
      'UI/UX Design',
      'Size-Chart Matching',
      'AI Measurement Exploration',
    ],
    featured: true,
    caseStudySections: [],
  },
];
