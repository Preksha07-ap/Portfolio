export type JournalVisualKind =
  | 'portrait-intro'
  | 'education-arch'
  | 'opporhub-fellowship'
  | 'achievements-seals'
  | 'skills-systems'
  | 'leadership-art';

export interface SketchbookSpread {
  id: string;
  chapter: string;
  title: string;
  subtitle: string;
  leftPageNum: string;
  rightPageNum: string;
  visualKind: JournalVisualKind;
  leftCaption: string;
  paragraphs: string[];
  bullets?: { label?: string; text: string }[];
  tags?: string[];
  annotation: string;
}

export const SKETCHBOOK_SPREADS: SketchbookSpread[] = [
  {
    id: 'introduction',
    chapter: 'Spread I',
    title: 'Introduction',
    subtitle: 'B.E. AI & Data Science · Aspiring Engineer',
    leftPageNum: '01',
    rightPageNum: '02',
    visualKind: 'portrait-intro',
    leftCaption: 'Preksha AP — GSSSIETW, Mysuru (Class of 2028)',
    paragraphs: [
      'I am an Artificial Intelligence and Data Science undergraduate building full-stack web platforms, applied ML/RAG systems, and thoughtful product interfaces.',
      'My work bridges user discovery with practical engineering—turning validated problems into clean, shippable software.',
    ],
    bullets: [
      { label: 'Focus', text: 'AI/ML, Data Science, Full-Stack Web, SWE & Product/UI-UX' },
      { label: 'Fellowship', text: 'YouStart Entrepreneurship Fellow at Polygnan (2026)' },
    ],
    annotation: 'Where curiosity meets craft.',
  },
  {
    id: 'education',
    chapter: 'Spread II',
    title: 'Education',
    subtitle: 'Academic Foundations',
    leftPageNum: '03',
    rightPageNum: '04',
    visualKind: 'education-arch',
    leftCaption: '2022 → 2028 · Academic Milestones',
    paragraphs: [
      'Consistent academic growth across school, pre-university science, and undergraduate AI & Data Science engineering.',
    ],
    bullets: [
      {
        label: '2024–2028',
        text: 'B.E. in AI and Data Science — GSSSIETW, Mysuru · 7.94 CGPA (Sem 4)',
      },
      {
        label: '2023–2024',
        text: 'PUC — Sadvidya Semi Residential · 83.83%',
      },
      {
        label: '2022',
        text: 'High School — Nirmala Convent · 94.08%',
      },
    ],
    annotation: 'Grounded in DSA, DBMS & OOP.',
  },
  {
    id: 'fellowship-journey',
    chapter: 'Spread III',
    title: 'Professional Journey',
    subtitle: 'YouStart Entrepreneurship Fellow | Polygnan (2026)',
    leftPageNum: '05',
    rightPageNum: '06',
    visualKind: 'opporhub-fellowship',
    leftCaption: 'OpporHub — Built & Validated During the 6-Week Fellowship',
    paragraphs: [
      'Led end-to-end development of OpporHub during Polygnan’s six-week YouStart fellowship, from student discovery interviews to Demo Day.',
    ],
    bullets: [
      { label: 'Discovery', text: 'Conducted user discovery, problem validation & feedback from 45+ students' },
      { label: 'Iteration', text: 'Iterated the MVP & refined the business model with mentor feedback' },
      { label: 'Recognition', text: 'Selected among Top 7 Projects · Presented at Demo Day to 10+ mentors/judges' },
    ],
    annotation: 'Shipped OpporHub & pitched at Demo Day.',
  },
  {
    id: 'achievements',
    chapter: 'Spread IV',
    title: 'Achievements & Scholars',
    subtitle: 'Competitions & Global Tech Programs',
    leftPageNum: '07',
    rightPageNum: '08',
    visualKind: 'achievements-seals',
    leftCaption: 'Verified Honors & Scholarships (2025–2026)',
    paragraphs: [
      'Recognized across collegiate innovation summits and national/global engineering scholarship cohorts.',
    ],
    bullets: [
      {
        label: '2026',
        text: '4th Place — ANVESHAN, JSS International Science Summit (JSS ISS 2026) · Team Kal Ho Naa Ho, Deploy Tho Hoga',
      },
      { label: '2025', text: 'SheFi Season 14 Scholar' },
      { label: '2025', text: 'KubeCon + CloudNativeCon India 2025 Scholar' },
      { label: '2025', text: 'Grace Hopper Celebration India (GHCI-AnitaB) Scholar' },
    ],
    annotation: 'Teamwork, research & tech communities.',
  },
  {
    id: 'skills-interests',
    chapter: 'Spread V',
    title: 'Skills & Technical Craft',
    subtitle: 'Full-Stack, AI/ML & Product Design',
    leftPageNum: '09',
    rightPageNum: '10',
    visualKind: 'skills-systems',
    leftCaption: 'QueueMind AI & CivicPulse — Applied Systems Architecture',
    paragraphs: [
      'Combining frontend craft, structured backend APIs, and applied AI retrieval across multi-role web platforms.',
    ],
    bullets: [
      { label: 'Languages', text: 'C, Python, Java (Intermediate), TypeScript, JavaScript' },
      { label: 'Web & Data', text: 'React 19, Tailwind, FastAPI, Node/Express, Django, MySQL, MongoDB, Qdrant' },
      { label: 'AI & Design', text: 'SVM, Scikit-learn, NLP, RAG, Sentence Transformers, Ollama, Figma, UI/UX' },
    ],
    annotation: 'Learning by building full-stack products.',
  },
  {
    id: 'leadership-extracurriculars',
    chapter: 'Spread VI',
    title: 'Leadership & Creative Life',
    subtitle: 'Coordination, Teaching & Personal Art',
    leftPageNum: '11',
    rightPageNum: '12',
    visualKind: 'leadership-art',
    leftCaption: 'Department Club Coordination & Painting Sessions (2026)',
    paragraphs: [
      'Outside technical builds, I coordinate student initiatives and share foundational drawing and painting skills with beginners.',
    ],
    bullets: [
      {
        label: 'Coordinator',
        text: 'Department Club — organized club activities & facilitated communication between members and department heads',
      },
      {
        label: 'Painting Tutor (2026)',
        text: 'Conducted drawing & painting sessions, teaching beginners foundational techniques & creative expression',
      },
    ],
    annotation: 'Close book to view closing signature.',
  },
];
