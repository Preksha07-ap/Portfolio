export interface JourneyDetailItem {
  label: string;
  value: string;
}

export interface ConferenceExperience {
  id: string;
  name: string;
  role: string;
  year: string;
  summary: string;
  /** Optional collage region indicator to highlight visually when explored */
  collageZone: 'top' | 'middle' | 'bottom' | 'all';
}

export interface HackathonEntry {
  id: string;
  name: string;
  organizerOrFormat: string;
  duration: string;
  /** Keep undefined for participation-only entries unless verified */
  verifiedOutcome?: string;
  /** Mark true when event title awaits final confirmation */
  isPendingName?: boolean;
}

export interface HackathonSpotlight {
  eventTitle: string;
  achievement: string;
  teamName: string;
  year: string;
  photo: string;
  photoAlt: string;
  photoCaption: string;
}

export interface JourneyMilestone {
  id:
    | 'school-puc'
    | 'be-aids'
    | 'scholars-conferences'
    | 'youstart-fellowship'
    | 'hackathons'
    | 'leadership-tutoring';
  number: string;
  era: string;
  chapterLabel: string;
  title: string;
  subtitle: string;
  summary: string;
  highlights: JourneyDetailItem[];
  /** Set to the public image path when available; leave null/undefined to show the configurable pending slot */
  photo?: string | null;
  photoAlt?: string;
  photoCaption?: string;
  photoPendingLabel?: string;
  conferences?: ConferenceExperience[];
  hackathonSpotlight?: HackathonSpotlight;
  hackathons?: HackathonEntry[];
}

/**
 * Editable conference & scholarship moments (add future conferences here).
 */
export const CONFERENCE_EXPERIENCES: ConferenceExperience[] = [
  {
    id: 'shefi',
    name: 'SheFi',
    role: 'SheFi Season 14 Scholar',
    year: '2025',
    summary:
      'Scholarship-supported Web3 and emerging-tech cohort experience focused on guided learning and global community dialogue.',
    collageZone: 'top',
  },
  {
    id: 'kubecon',
    name: 'KubeCon + CloudNativeCon India',
    role: 'CNCF India Scholar',
    year: '2025',
    summary:
      'Attended KubeCon + CloudNativeCon India 2025 on scholarship—connecting with cloud-native engineers and exploring open-source infrastructure.',
    collageZone: 'middle',
  },
  {
    id: 'ghci',
    name: 'Grace Hopper Celebration India (GHCI)',
    role: 'GHCI–AnitaB Scholar',
    year: '2025',
    summary:
      'Scholarship-supported conference attendance at GHCI 2025, engaging with technical sessions and women-in-computing communities.',
    collageZone: 'bottom',
  },
];

/**
 * Editable 24-hour hackathon entries.
 * Update `mrit-hackathon` title once the exact event name is confirmed, or append new entries below.
 */
export const HACKATHON_ENTRIES: HackathonEntry[] = [
  {
    id: 'anveshan',
    name: 'ANVESHAN — GSS / JSS International Science Summit',
    organizerOrFormat: 'JSS Science and Technology University (JSS ISS 2026)',
    duration: '24-Hour Hackathon',
    verifiedOutcome: '4th Place · Consolation Prize',
  },
  {
    id: 'rg-hackfest',
    name: 'RG Hackfest',
    organizerOrFormat: 'Company-Organised Online Hackathon',
    duration: '24-Hour Hackathon',
  },
  {
    id: 'we-make-dev',
    name: 'We Make Dev',
    organizerOrFormat: 'Online Hackathon',
    duration: '24-Hour Hackathon',
  },
  {
    id: 'coderush',
    name: 'CodeRush',
    organizerOrFormat: 'Conducted by CMRIT, Bengaluru',
    duration: '24-Hour Hackathon',
  },
  {
    id: 'mrit-hackathon',
    // TODO: Replace with exact MRIT hackathon event name once confirmed
    name: 'MRIT 24-Hour Hackathon (Event Name Pending)',
    organizerOrFormat: 'MRIT · On-Site Hackathon',
    duration: '24-Hour Hackathon',
    isPendingName: true,
  },
];

export const UNKNOWN_NEXT_CHAPTER = {
  marker: '?',
  label: "What's Next?",
  subtitle: 'The Next Chapter',
  message:
    "Every experience adds another layer to my journey. The next chapter is still unwritten — and I'm ready to take it on.",
};

/**
 * Ordered six-chapter Journey configuration.
 * Update dates, photographs, highlights or achievements directly here without modifying UI components.
 */
export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'school-puc',
    number: '01',
    era: '2022 – 2024',
    chapterLabel: 'Foundations',
    title: 'PU & High School',
    subtitle: 'Nirmala Convent & Sadvidya Semi Residential',
    summary:
      'Built strong academic discipline and scientific foundations across high school and pre-university studies prior to engineering.',
    highlights: [
      {
        label: 'Pre-University Course (2023–2024)',
        value: 'Sadvidya Semi Residential — 83.83%',
      },
      {
        label: 'High School (2022)',
        value: 'Nirmala Convent — 94.08%',
      },
    ],
  },
  {
    id: 'be-aids',
    number: '02',
    era: '2024 – 2028',
    chapterLabel: 'Undergraduate Engineering',
    title: 'B.E. AI & Data Science — 2024–2028',
    subtitle: 'GSSSIETW, Mysuru · 7.94 CGPA (Semester 4)',
    summary:
      'Pursuing undergraduate engineering in AI & Data Science—combining CS fundamentals and software projects with campus coordination and team sports.',
    highlights: [
      {
        label: 'Academics (2024–2028)',
        value: 'GSSSIETW, Mysuru · 7.94 CGPA through Semester 4 across DSA, DBMS, and OOP.',
      },
      {
        label: 'Code Club Coordinator',
        value: 'Organized club activities and facilitated communication between members and department heads.',
      },
      {
        label: 'Campus Events & Sports',
        value: 'Active participation in college events and sports including cricket, kabaddi, and badminton.',
      },
    ],
    // Real GSSSIETW Mysuru campus photograph supplied in Required images/college image.jpg
    photo: '/assets/photos/college-gsssietw.jpg',
    photoAlt: 'GSSSIETW Mysuru campus building where Preksha AP pursues B.E. in AI & Data Science',
    photoCaption: 'GSSSIETW, Mysuru — B.E. Artificial Intelligence & Data Science (2024–2028)',
  },
  {
    id: 'scholars-conferences',
    number: '03',
    era: '2025',
    chapterLabel: 'Global Communities',
    title: 'Scholarships & Conferences',
    subtitle: 'SheFi · KubeCon India · Grace Hopper Celebration India (GHCI)',
    summary:
      'Selected for three scholarship-supported technical cohorts and conferences in 2025—broadening perspective across cloud-native engineering, Web3, and women-in-tech communities.',
    highlights: [
      { label: 'SheFi', value: 'SheFi Season 14 Scholar (2025)' },
      { label: 'KubeCon', value: 'KubeCon + CloudNativeCon India 2025 Scholar' },
      { label: 'GHCI', value: 'Grace Hopper Celebration India (GHCI–AnitaB) 2025 Scholar' },
    ],
    photo: '/assets/photos/conference-collage.jpg',
    photoAlt:
      'Collage of conference moments including KubeCon India 2025 badges, attendees, stage, and GHCI 25',
    photoCaption: 'Scholarship-supported conference experiences — KubeCon India 2025 & GHCI 2025',
    conferences: CONFERENCE_EXPERIENCES,
  },
  {
    id: 'youstart-fellowship',
    number: '04',
    era: '2026',
    chapterLabel: 'Product & Entrepreneurship',
    title: 'YouStart Entrepreneurship Fellowship',
    subtitle: 'Polygnan · Six-Week Product Fellowship (OpporHub)',
    summary:
      'Led end-to-end product discovery, MVP engineering, and business iteration for OpporHub across a six-week fellowship.',
    highlights: [
      {
        label: 'User Discovery',
        value: 'Conducted structured problem validation and gathered feedback from 45+ tech students.',
      },
      {
        label: 'MVP & Recognition',
        value: 'Iterated OpporHub with mentor feedback and earned selection among the Top 7 Projects.',
      },
      {
        label: 'Demo Day Pitch',
        value: 'Presented OpporHub live at Demo Day to 10+ mentors and judges.',
      },
    ],
    photo: '/assets/projects/opporhub-dashboard.webp',
    photoAlt: 'OpporHub platform dashboard engineered during the Polygnan YouStart fellowship',
    photoCaption: 'OpporHub — built & validated during YouStart Entrepreneurship Fellowship (2026)',
  },
  {
    id: 'hackathons',
    number: '05',
    era: '2025 – 2026',
    chapterLabel: '24-Hour Builds & Recognition',
    title: 'Hackathons',
    subtitle: 'Five 24-Hour Hackathons & ANVESHAN 2026 Spotlight',
    summary:
      'Collaborated under 24-hour sprint constraints across five inter-collegiate and online hackathons, highlighted by our team placement at ANVESHAN (JSS ISS 2026).',
    highlights: [
      {
        label: 'ANVESHAN Spotlight (2026)',
        value: '4th Place (Consolation Prize) — JSS International Science Summit · Team Kal Ho Naa Ho, Deploy Tho Hoga.',
      },
      {
        label: '24-Hour Participation',
        value: 'Completed 24-hour builds at RG Hackfest, We Make Dev, CodeRush (CMRIT, Bengaluru), and MRIT.',
      },
    ],
    hackathonSpotlight: {
      eventTitle: 'ANVESHAN · JSS ISS 2026',
      achievement: '4th Place — Consolation Prize (₹5,000/-)',
      teamName: 'Team Kal Ho Naa Ho, Deploy Tho Hoga',
      year: '2026',
      photo: '/assets/photos/anveshan-award.webp',
      photoAlt: 'Preksha AP holding the ANVESHAN JSS ISS 2026 Consolation Prize cheque board',
      photoCaption: 'ANVESHAN — JSS International Science Summit 2026 Prize Recognition',
    },
    hackathons: HACKATHON_ENTRIES,
  },
  {
    id: 'leadership-tutoring',
    number: '06',
    era: '2025 – 2026',
    chapterLabel: 'Mentoring & Creative Guidance',
    title: 'Leadership & Tutoring',
    subtitle: 'Guiding Beginners in Drawing, Painting & Creative Collaboration',
    summary:
      'Helping and guiding beginners in drawing and painting—combining hands-on mentoring, patience, and classroom coordination outside engineering.',
    highlights: [
      {
        label: 'Beginner Art Tutoring',
        value: 'Conducted drawing and painting sessions, guiding learners through foundational techniques and creative expression.',
      },
      {
        label: 'Mentoring & Coordination',
        value: 'Facilitated collaborative classroom art activities and encouraged confidence in young learners.',
      },
    ],
    photo: '/assets/photos/classroom-art-mentoring.jpg',
    photoAlt: 'Classroom art activity showing students drawing and painting together at guided tables',
    photoCaption: 'Classroom art mentoring & creative activity session',
  },
];
