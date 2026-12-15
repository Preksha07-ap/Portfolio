export interface SocialLink {
  id: 'email' | 'github' | 'linkedin' | 'x';
  label: string;
  handle: string;
  href: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  score: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  summary: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
}

export interface AchievementItem {
  id: string;
  title: string;
  period: string;
  detail?: string;
}

export interface LeadershipItem {
  id: string;
  role: string;
  organization: string;
  period?: string;
  description: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  appliedIn: string;
  skills: string[];
}

export interface ProfileData {
  professionalName: string;
  degreeTitle: string;
  headline: string;
  artisticSignature: string;
  portfolioTitle: string;
  subtitle: string;
  introHeading: string;
  bioParagraphs: string[];
  internshipInterests: string[];
  pillars: {
    title: string;
    detail: string;
  }[];
  education: EducationItem[];
  experience: ExperienceItem[];
  achievements: AchievementItem[];
  leadership: LeadershipItem[];
  skillCategories: SkillCategory[];
  portrait: {
    painterlySrc: string;
    originalBackupSrc: string;
    alt: string;
  };
  resume: {
    available: boolean;
    url: string | null;
    placeholderNote: string;
  };
  contact: SocialLink[];
}

export const PROFILE: ProfileData = {
  professionalName: 'PREKSHA AP',
  degreeTitle: 'B.E. in Artificial Intelligence and Data Science',
  headline: 'Aspiring Engineer | AI & Data Science | Full-Stack Development | Product Design',
  artisticSignature: 'Preksha Paramesh',
  portfolioTitle: 'THE LIVING CANVAS',
  subtitle:
    'B.E. AI & Data Science undergraduate building full-stack web platforms, applied AI systems, and user-centered digital products.',
  introHeading: 'A LITTLE ABOUT ME',
  bioParagraphs: [
    'I am Preksha AP, an undergraduate pursuing a B.E. in Artificial Intelligence and Data Science at GSSSIETW, Mysuru (2024–2028). I enjoy working across the stack—connecting machine learning and retrieval workflows with clean backend APIs and intuitive product interfaces.',
    'As a YouStart Entrepreneurship Fellow at Polygnan (2026), I led the development of OpporHub from user discovery and 45+ student interviews through iterative MVP sprints to Demo Day.',
    'Outside coursework and engineering, I paint and sketch (signed Preksha Paramesh) and tutor beginners in drawing and painting as a personal creative practice.',
  ],
  internshipInterests: [
    'AI & Machine Learning',
    'Data Science',
    'Full-Stack Web Development',
    'Front-End & Back-End Development',
    'Product Design & UI/UX',
    'Software Engineering',
  ],
  pillars: [
    {
      title: 'AI & Data-Driven Systems',
      detail:
        'Applying Python, Scikit-learn, Sentence Transformers, Qdrant, Ollama, and RAG workflows to practical search and classification problems.',
    },
    {
      title: 'Full-Stack Engineering',
      detail:
        'Developing React 19 & TypeScript interfaces paired with FastAPI, Node.js/Express, Django REST, and SQL/NoSQL databases.',
    },
    {
      title: 'Product Discovery & UI/UX',
      detail:
        'Running structured user interviews, validating problem statements, and translating insights into accessible multi-role workflows.',
    },
  ],
  education: [
    {
      id: 'be-aids',
      degree: 'B.E. in Artificial Intelligence and Data Science',
      institution: 'GSSSIETW, Mysuru',
      period: '2024–2028',
      score: '7.94 CGPA (Semester 4)',
    },
    {
      id: 'puc',
      degree: 'Pre-University Course (PUC)',
      institution: 'Sadvidya Semi Residential',
      period: '2023–2024',
      score: '83.83%',
    },
    {
      id: 'high-school',
      degree: 'High School',
      institution: 'Nirmala Convent',
      period: '2022',
      score: '94.08%',
    },
  ],
  experience: [
    {
      id: 'youstart-polygnan',
      role: 'YouStart Entrepreneurship Fellow',
      organization: 'Polygnan',
      period: '2026 · 6-Week Fellowship',
      summary:
        'Led end-to-end product discovery, validation, and development of OpporHub across a six-week entrepreneurship and product fellowship.',
      highlights: [
        'Led development of OpporHub during a six-week fellowship.',
        'Conducted user discovery and problem validation with tech students.',
        'Iterated the MVP and refined the business model with mentor feedback.',
        'Selected among the Top 7 Projects.',
        'Presented at Demo Day to 10+ mentors and judges.',
        'Gathered structured feedback from 45+ students.',
      ],
      metrics: [
        { label: 'Fellowship Selection', value: 'Top 7 Projects' },
        { label: 'Demo Day Pitch', value: '10+ Mentors & Judges' },
        { label: 'User Validation', value: '45+ Students' },
      ],
    },
  ],
  achievements: [
    {
      id: 'anveshan-2026',
      title: '4th Place — ANVESHAN, JSS International Science Summit (JSS ISS 2026)',
      period: '2026',
      detail: 'Team Kal Ho Naa Ho, Deploy Tho Hoga',
    },
    {
      id: 'shefi-2025',
      title: 'SheFi Season 14 Scholar',
      period: '2025',
    },
    {
      id: 'kubecon-2025',
      title: 'KubeCon + CloudNativeCon India 2025 Scholar',
      period: '2025',
    },
    {
      id: 'ghci-2025',
      title: 'Grace Hopper Celebration India (GHCI-AnitaB) Scholar',
      period: '2025',
    },
  ],
  leadership: [
    {
      id: 'dept-club',
      role: 'Coordinator',
      organization: 'Department Club',
      description:
        'Organized club activities and facilitated communication between members and department heads.',
    },
    {
      id: 'painting-tutor',
      role: 'Painting Tutor',
      organization: 'Personal & Community Sessions',
      period: '2026',
      description:
        'Conducted drawing and painting sessions, teaching beginners foundational techniques and creative expression.',
    },
  ],
  skillCategories: [
    {
      id: 'languages',
      title: 'Programming Languages',
      appliedIn: 'Applied across OpporHub, QueueMind AI, CivicPulse & DSA coursework',
      skills: ['C', 'Python', 'Java (Intermediate)', 'TypeScript', 'JavaScript'],
    },
    {
      id: 'frontend',
      title: 'Frontend',
      appliedIn: 'Built interactive dashboards, multi-step flows & maps in React 19',
      skills: [
        'React.js (React 19)',
        'HTML',
        'CSS',
        'Tailwind CSS',
        'Bootstrap',
        'Vite',
        'Axios',
        'React Router',
        'Recharts',
        'Framer Motion',
        'Lucide React',
        'OpenStreetMap',
      ],
    },
    {
      id: 'backend',
      title: 'Backend',
      appliedIn: 'Designed REST APIs, auth flows & RBAC in QueueMind AI, CivicPulse & OpporHub',
      skills: [
        'Node.js',
        'Express.js',
        'FastAPI',
        'Django',
        'REST APIs',
        'Mongoose',
        'SQLAlchemy',
        'Pydantic',
        'Alembic',
        'JWT',
        'bcrypt',
        'RBAC',
      ],
    },
    {
      id: 'databases',
      title: 'Databases',
      appliedIn: 'Structured relational schemas, document stores & vector collections',
      skills: ['MySQL', 'SQLite', 'MongoDB Atlas', 'Qdrant'],
    },
    {
      id: 'ai-ml',
      title: 'AI and Machine Learning',
      appliedIn: 'Implemented in QueueMind AI triage, semantic search, RAG & OpporHub assistant',
      skills: [
        'Python',
        'Machine Learning',
        'Scikit-learn',
        'NLP',
        'RAG',
        'Sentence Transformers',
        'Ollama',
        'Qdrant',
      ],
    },
    {
      id: 'tools',
      title: 'Developer Tools & Design',
      appliedIn: 'Version control, API testing, Vite builds, Cloudinary media & Render hosting',
      skills: ['Git', 'GitHub', 'Postman', 'Render', 'Vite', 'Cloudinary', 'Figma', 'UI/UX Design'],
    },
    {
      id: 'core-cs',
      title: 'Core Computer Science',
      appliedIn: 'Foundational B.E. coursework & problem-solving practice',
      skills: ['Data Structures and Algorithms', 'DBMS', 'OOP'],
    },
    {
      id: 'design',
      title: 'Design',
      appliedIn: 'User discovery, wireframing & interface systems across all projects',
      skills: ['UI/UX Design'],
    },
  ],
  portrait: {
    painterlySrc: '/assets/portrait/preksha-painterly.webp',
    originalBackupSrc: '/assets/portrait/preksha-original.jpg',
    alt: 'Portrait of Preksha AP, B.E. Artificial Intelligence and Data Science student and aspiring engineer',
  },
  resume: {
    available: false,
    url: null,
    placeholderNote: 'Place resume PDF at public/assets/Preksha-AP-Resume.pdf to enable direct download.',
  },
  contact: [
    {
      id: 'email',
      label: 'Email',
      handle: 'appreksha07@gmail.com',
      href: 'mailto:appreksha07@gmail.com',
    },
    {
      id: 'github',
      label: 'GitHub',
      handle: 'github.com/Preksha07-ap',
      href: 'https://github.com/Preksha07-ap',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'linkedin.com/in/preksha-ap-99247b336',
      href: 'https://www.linkedin.com/in/preksha-ap-99247b336/',
    },
    {
      id: 'x',
      label: 'X',
      handle: '@preksha_ap',
      href: 'https://x.com/preksha_ap',
    },
  ],
};
