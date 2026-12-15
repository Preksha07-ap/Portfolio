export interface TechIconProps {
  name: string;
  className?: string;
}

/**
 * Recognizable brand logos and clean technical emblems without any purple/violet hues,
 * tailored to sit harmoniously inside THE LIVING CANVAS antique-gold & maroon universe.
 */
export function SkillTechIcon({ name, className = 'h-6 w-6' }: TechIconProps) {
  switch (name) {
    case 'React':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="2.6" fill="#61DAFB" />
          <ellipse cx="16" cy="16" rx="12" ry="4.6" stroke="#61DAFB" strokeWidth="1.5" />
          <ellipse
            cx="16"
            cy="16"
            rx="12"
            ry="4.6"
            stroke="#61DAFB"
            strokeWidth="1.5"
            transform="rotate(60 16 16)"
          />
          <ellipse
            cx="16"
            cy="16"
            rx="12"
            ry="4.6"
            stroke="#61DAFB"
            strokeWidth="1.5"
            transform="rotate(120 16 16)"
          />
        </svg>
      );

    case 'JavaScript':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="4" fill="#F7DF1E" />
          <path
            d="M14.5 18.2v4.6c0 1.9-1 2.9-2.8 2.9-1.2 0-2-.5-2.5-1.3l1.6-1c.3.5.6.8 1 .8.5 0 .8-.2.8-1v-5h1.9zm3.4 5.5c.6.8 1.5 1.3 2.7 1.3 1.2 0 1.9-.5 1.9-1.2 0-.8-.6-1.1-1.9-1.6l-.7-.3c-1.8-.7-2.8-1.6-2.8-3.3 0-1.6 1.3-2.8 3.3-2.8 1.4 0 2.5.5 3.2 1.6l-1.6 1c-.4-.6-.8-.9-1.5-.9-.7 0-1.1.4-1.1.9 0 .6.4.9 1.5 1.4l.7.3c2.1.9 3.2 1.7 3.2 3.5 0 2-1.6 3.1-3.8 3.1-2.1 0-3.4-.9-4.1-2.1l1.7-1.1z"
            fill="#1A1205"
          />
        </svg>
      );

    case 'TypeScript':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="4" fill="#3178C6" />
          <path
            d="M13.6 16.5H10.5v9.2H8.2v-9.2H5.1v-1.9h8.5v1.9zm2.1 7.2c.6.8 1.5 1.3 2.7 1.3 1.2 0 1.9-.5 1.9-1.2 0-.8-.6-1.1-1.9-1.6l-.7-.3c-1.8-.7-2.8-1.6-2.8-3.3 0-1.6 1.3-2.8 3.3-2.8 1.4 0 2.5.5 3.2 1.6l-1.6 1c-.4-.6-.8-.9-1.5-.9-.7 0-1.1.4-1.1.9 0 .6.4.9 1.5 1.4l.7.3c2.1.9 3.2 1.7 3.2 3.5 0 2-1.6 3.1-3.8 3.1-2.1 0-3.4-.9-4.1-2.1l1.7-1.1z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'HTML':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M5 3h22l-2 22.5L16 29l-9-3.5L5 3z" fill="#E34F26" />
          <path d="M16 5.2v21.7l7.2-2.7L24.8 5.2H16z" fill="#EF652A" />
          <path
            d="M9.6 9.5h12.8l-.3 3H12.9l.3 3h8.6l-.8 7.6L16 24.7l-5-1.6-.3-3.6h2.9l.2 1.8 2.2.7 2.2-.7.3-3.1H10.4l-.8-8.7z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'CSS':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M5 3h22l-2 22.5L16 29l-9-3.5L5 3z" fill="#1572B6" />
          <path d="M16 5.2v21.7l7.2-2.7L24.8 5.2H16z" fill="#33A9DC" />
          <path
            d="M9.8 9.5h12.4l-.3 2.9H13l.2 2.8h8.4l-.8 7.8-4.8 1.5-4.8-1.5-.3-3.5h2.8l.2 1.7 2.1.7 2.1-.7.3-3.2H10.6l-.8-8.5z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'Tailwind CSS':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M16 7.5c-4 0-6.5 2-7.5 6 1.5-2 3.25-2.75 5.25-2.25 1.14.28 1.96 1.11 2.86 2.02C18.08 14.76 19.77 16.5 23.5 16.5c4 0 6.5-2 7.5-6-1.5 2-3.25 2.75-5.25 2.25-1.14-.28-1.96-1.11-2.86-2.02C21.42 9.24 19.73 7.5 16 7.5zM8.5 16.5c-4 0-6.5 2-7.5 6 1.5-2 3.25-2.75 5.25-2.25 1.14.28 1.96 1.11 2.86 2.02C10.58 23.76 12.27 25.5 16 25.5c4 0 6.5-2 7.5-6-1.5 2-3.25 2.75-5.25 2.25-1.14-.28-1.96-1.11-2.86-2.02-1.47-1.49-3.16-3.23-6.89-3.23z"
            fill="#38BDF8"
          />
        </svg>
      );

    case 'Node.js':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M16 2.8L27.5 9.4v13.2L16 29.2 4.5 22.6V9.4L16 2.8z"
            fill="#5FA04E"
            stroke="#83CD6F"
            strokeWidth="1.2"
          />
          <path
            d="M16 9.5c-3.6 0-6.2 2.4-6.2 6.2 0 3.7 2.4 6 6.1 6 1.9 0 3.4-.6 4.4-1.7l-1.5-1.6c-.7.7-1.7 1.1-2.8 1.1-2.2 0-3.6-1.4-3.6-3.8 0-2.4 1.5-3.9 3.6-3.9 1.7 0 2.9.8 3.3 2.1h2.5c-.5-2.6-2.6-4.4-5.8-4.4z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'Express':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect
            x="2.5"
            y="5.5"
            width="27"
            height="21"
            rx="4"
            fill="#2B0B10"
            stroke="#D7B778"
            strokeWidth="1.4"
          />
          <text
            x="16"
            y="20"
            textAnchor="middle"
            fill="#F8F0E4"
            fontFamily="Georgia, serif"
            fontSize="12"
            fontWeight="700"
          >
            ex
          </text>
        </svg>
      );

    case 'FastAPI':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="13" fill="#009688" />
          <path d="M17.2 7.2L10 17.6h5.5l-1.1 7.2L22 14.4h-5.6l.8-7.2z" fill="#FFFFFF" />
        </svg>
      );

    case 'Django':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="5" fill="#0F3E2E" stroke="#44B78B" strokeWidth="1.3" />
          <path
            d="M15.2 8.2h2.9v12.8c-1.5.3-2.6.4-3.8.4-3.6 0-5.4-1.6-5.4-4.7 0-3 2-4.9 5-4.9.5 0 .9 0 1.3.2V8.2zm0 6c-.4-.1-.7-.2-1.1-.2-1.6 0-2.5 1-2.5 2.7 0 1.7.9 2.6 2.5 2.6.4 0 .7 0 1.1-.1v-5zm4.8-2.2h2.8v8.4c0 2.9-.2 4.3-.9 5.5-.6 1.1-1.5 1.8-3.2 2.5l-2.6-1.2c1.7-.7 2.5-1.3 3-2.3.5-.9.9-2 .9-5.1V12zm0-3.8h2.8v2.7H20V8.2z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'Python':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M15.8 3.5c-5.4 0-5 2.3-5 2.3v2.5h5.1v.8H8.8S4.5 8.6 4.5 14c0 5.4 3.8 5.2 3.8 5.2h2.2v-2.6s-.1-3.8 3.7-3.8h5s2.9.1 2.9-2.8V6.1s.4-2.6-6.3-2.6zm-2.8 1.6a1 1 0 110 2 1 1 0 010-2z"
            fill="#3776AB"
          />
          <path
            d="M16.2 28.5c5.4 0 5-2.3 5-2.3v-2.5h-5.1v-.8h7.1s4.3.5 4.3-4.9c0-5.4-3.8-5.2-3.8-5.2h-2.2v2.6s.1 3.8-3.7 3.8h-5s-2.9-.1-2.9 2.8v3.9s-.4 2.6 6.3 2.6zm2.8-1.6a1 1 0 110-2 1 1 0 010 2z"
            fill="#FFD43B"
          />
        </svg>
      );

    case 'Machine Learning':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="7" cy="9" r="2.6" fill="#D7B778" />
          <circle cx="7" cy="23" r="2.6" fill="#D7B778" />
          <circle cx="16" cy="6" r="2.6" fill="#F8F0E4" />
          <circle cx="16" cy="16" r="3" fill="#D7B778" />
          <circle cx="16" cy="26" r="2.6" fill="#F8F0E4" />
          <circle cx="25" cy="16" r="3" fill="#F2A65A" />
          <path
            d="M9.3 9.9L13.5 14.5M9.3 22.1L13.5 17.5M9.5 8.2L13.6 6.8M9.5 23.8L13.6 25.2M18.6 7.5L23 13.8M19 16h3M18.6 24.5L23 18.2"
            stroke="#D7B778"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'Scikit-learn':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="13" cy="17.5" r="8.5" fill="#F7931E" opacity="0.92" />
          <circle cx="20.5" cy="13.5" r="6.5" fill="#3499CD" opacity="0.92" />
          <path d="M9 19.5c2.4-3.5 6.8-4.5 11.5-3" stroke="#FFF8EC" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'SVM':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <line x1="6" y1="26" x2="26" y2="6" stroke="#D7B778" strokeWidth="2" strokeLinecap="round" />
          <line x1="4" y1="21" x2="21" y2="4" stroke="#D7B778" strokeWidth="1" strokeDasharray="2.5 2.5" opacity="0.7" />
          <line x1="11" y1="28" x2="28" y2="11" stroke="#D7B778" strokeWidth="1" strokeDasharray="2.5 2.5" opacity="0.7" />
          <circle cx="9" cy="10" r="2.4" fill="#38BDF8" />
          <circle cx="13" cy="7" r="2.4" fill="#38BDF8" />
          <circle cx="23" cy="21" r="2.4" fill="#F2994A" />
          <circle cx="19" cy="24" r="2.4" fill="#F2994A" />
        </svg>
      );

    case 'NLP':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M5 7.5A3.5 3.5 0 018.5 4h15A3.5 3.5 0 0127 7.5v11A3.5 3.5 0 0123.5 22H14l-5.5 5v-5H8.5A3.5 3.5 0 015 18.5v-11z"
            fill="#3B121A"
            stroke="#D7B778"
            strokeWidth="1.6"
          />
          <path d="M9.5 11h13M9.5 15h8.5" stroke="#F8F0E4" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'LLMs':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M16 3.5l2.6 7.4L26 13.5l-7.4 2.6L16 23.5l-2.6-7.4L6 13.5l7.4-2.6L16 3.5z"
            fill="#D7B778"
          />
          <path
            d="M24.5 20l1.2 3.3 3.3 1.2-3.3 1.2-1.2 3.3-1.2-3.3-3.3-1.2 3.3-1.2 1.2-3.3z"
            fill="#F8F0E4"
          />
        </svg>
      );

    case 'RAG':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="6" width="11" height="15" rx="2" fill="#2E0E14" stroke="#D7B778" strokeWidth="1.4" />
          <path d="M7 10.5h5M7 14h4M7 17.5h5" stroke="#F8F0E4" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M16 14h5.5l-2.2-2.2M21.5 14l-2.2 2.2" stroke="#44B78B" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="25" cy="21" r="4.2" fill="#D7B778" />
          <path d="M25 18.8v4.4M22.8 21h4.4" stroke="#1E070C" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );

    case 'Sentence Transformers':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="3.5" y="6" width="9" height="7" rx="2" fill="#38BDF8" opacity="0.88" />
          <rect x="3.5" y="19" width="9" height="7" rx="2" fill="#F2994A" opacity="0.88" />
          <path d="M13 9.5h6.5L24 16l-4.5 6.5H13" stroke="#D7B778" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="25" cy="16" r="3.5" fill="#D7B778" />
        </svg>
      );

    case 'Qdrant':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M16 3L27.5 9.6v12.8L16 29 4.5 22.4V9.6L16 3z" fill="#DC244C" />
          <path d="M16 8.2l6.8 3.9v7.8L16 23.8l-6.8-3.9v-7.8L16 8.2z" fill="#1B070C" />
          <path d="M18.5 18.8l5.5 4.8" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );

    case 'Ollama':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M11.5 6.5c0-1.6 1-2.5 1.8-2.5s1.4 1.2 1.4 3v2h2.6V7c0-1.8.6-3 1.4-3s1.8.9 1.8 2.5V12c2.2 1.2 3.5 3.4 3.5 6.2 0 4.8-3.4 8.8-8 8.8s-8-4-8-8.8c0-2.8 1.3-5 3.5-6.2V6.5z"
            fill="#F8F0E4"
          />
          <circle cx="13" cy="16.5" r="1.3" fill="#19070B" />
          <circle cx="19" cy="16.5" r="1.3" fill="#19070B" />
          <path d="M14.2 20.5c1 .9 2.6.9 3.6 0" stroke="#19070B" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );

    case 'OpenAI API':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="12.5" fill="#133A33" stroke="#74AA9C" strokeWidth="1.4" />
          <path
            d="M16 8.2l6.2 3.6v7.2L16 22.6l-6.2-3.6v-7.2L16 8.2z"
            stroke="#F8F0E4"
            strokeWidth="1.5"
          />
          <circle cx="16" cy="15.4" r="2.4" fill="#74AA9C" />
        </svg>
      );

    case 'Prompt Engineering':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="5" width="26" height="22" rx="3.5" fill="#2A0B11" stroke="#D7B778" strokeWidth="1.4" />
          <path d="M8.5 12l4.5 4-4.5 4M15.5 20h7" stroke="#F8F0E4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'MySQL':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M6 21c3.2-6.5 8.5-10.5 14.8-10.5 2.5 0 4.6.8 6.2 2.2-2.4.1-4.3.8-5.4 2.1 1.6.9 2.6 2.5 2.8 4.4-2-.9-4.1-.8-5.7.2-1.8 1.2-2.8 3.2-3 5.2-1.8-1.4-2.8-3.3-2.9-5.4-2.1.4-4.4 1-6.8 1.8z"
            fill="#4479A1"
          />
          <path d="M8.5 24.5h15" stroke="#F29111" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case 'SQLite':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <ellipse cx="16" cy="8.5" rx="10" ry="3.8" fill="#5BC0EB" />
          <path d="M6 8.5v7c0 2.1 4.5 3.8 10 3.8s10-1.7 10-3.8v-7" fill="#2E7DAF" />
          <path d="M6 15.5v7c0 2.1 4.5 3.8 10 3.8s10-1.7 10-3.8v-7" fill="#1C5880" />
          <ellipse cx="16" cy="8.5" rx="10" ry="3.8" fill="#7AD4FA" opacity="0.85" />
        </svg>
      );

    case 'MongoDB':
    case 'MongoDB Atlas':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M16 3.2c2.2 3.8 6.5 7.4 6.5 14 0 4.8-2.6 8.3-5.8 9.8v2.2h-1.4V27C12.1 25.5 9.5 22 9.5 17.2c0-6.6 4.3-10.2 6.5-14z"
            fill="#47A248"
          />
          <path d="M16 5.5v20.5" stroke="#A8E6A3" strokeWidth="1.2" opacity="0.75" />
        </svg>
      );

    case 'SQLAlchemy':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="12" fill="#3B1018" stroke="#D7B778" strokeWidth="1.4" />
          <path d="M16 7.5L23.5 21H8.5L16 7.5z" stroke="#D7B778" strokeWidth="1.6" fill="none" />
          <circle cx="16" cy="16.5" r="2.8" fill="#E05A47" />
        </svg>
      );

    case 'Mongoose':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="6" width="24" height="20" rx="4" fill="#2F0D14" stroke="#880000" strokeWidth="1.5" />
          <path d="M8 21V11l4.2 5.5L16.5 11v10M20 16h4.5" stroke="#F8F0E4" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'REST APIs':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="8" cy="16" r="3.5" fill="#D7B778" />
          <circle cx="24" cy="9" r="3.5" fill="#38BDF8" />
          <circle cx="24" cy="23" r="3.5" fill="#47A248" />
          <path d="M11.2 14.5l9.4-4.2M11.2 17.5l9.4 4.2" stroke="#F8F0E4" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'Pydantic':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M16 3.5L26.5 8v8.8c0 5.6-4.4 10-10.5 11.7C9.9 26.8 5.5 22.4 5.5 16.8V8L16 3.5z" fill="#E92063" />
          <path d="M11.5 16l3 3 6-6.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'Alembic':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="10" cy="8.5" r="2.8" fill="#D7B778" />
          <circle cx="10" cy="23.5" r="2.8" fill="#F8F0E4" />
          <circle cx="23" cy="16" r="2.8" fill="#44B78B" />
          <path d="M10 11.5v9M12.5 10l8 4.6" stroke="#D7B778" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );

    case 'Auth & RBAC':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="6" y="14" width="20" height="13" rx="3" fill="#3A1119" stroke="#D7B778" strokeWidth="1.6" />
          <path d="M11 14v-3.5a5 5 0 0110 0V14" stroke="#D7B778" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="16" cy="20" r="2.1" fill="#F8F0E4" />
        </svg>
      );

    case 'Git':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="6" y="6" width="20" height="20" rx="3.5" transform="rotate(45 16 16)" fill="#F05032" />
          <circle cx="16" cy="11" r="2" fill="#FFFFFF" />
          <circle cx="16" cy="21" r="2" fill="#FFFFFF" />
          <circle cx="21" cy="16" r="2" fill="#FFFFFF" />
          <path d="M16 11v10M13 8l6.5 6.5" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );

    case 'GitHub':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M16 3.5C9.1 3.5 3.5 9.1 3.5 16c0 5.5 3.6 10.2 8.6 11.9.6.1.8-.3.8-.6v-2.2c-3.5.8-4.2-1.5-4.2-1.5-.6-1.4-1.4-1.8-1.4-1.8-1.1-.8.1-.8.1-.8 1.2.1 1.9 1.3 1.9 1.3 1.1 1.9 2.9 1.3 3.6 1 .1-.8.4-1.3.8-1.6-2.8-.3-5.7-1.4-5.7-6.2 0-1.4.5-2.5 1.3-3.4-.1-.3-.6-1.6.1-3.3 0 0 1.1-.3 3.4 1.3a11.7 11.7 0 016.2 0c2.3-1.6 3.4-1.3 3.4-1.3.7 1.7.2 3 .1 3.3.8.9 1.3 2 1.3 3.4 0 4.8-2.9 5.9-5.7 6.2.4.4.8 1.1.8 2.3v3.4c0 .3.2.7.9.6 5-1.7 8.5-6.4 8.5-11.9 0-6.9-5.6-12.5-12.5-12.5z"
            fill="#F8F0E4"
          />
        </svg>
      );

    case 'Postman':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="12.5" fill="#FF6C37" />
          <path d="M11 20.5L20.5 11l2.2 2.2-9.5 9.5L11 20.5z" fill="#FFFFFF" />
          <circle cx="21.5" cy="10.5" r="2" fill="#FFFFFF" />
        </svg>
      );

    case 'Figma':
      /* Official 5-petal Figma geometry rendered in warm coral, emerald, sky & antique gold (no purple) */
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M12 4h4v8h-4a4 4 0 010-8z" fill="#F24E1E" />
          <path d="M16 4h4a4 4 0 010 8h-4V4z" fill="#FF7262" />
          <path d="M12 12h4v8h-4a4 4 0 010-8z" fill="#D7B778" />
          <circle cx="20" cy="16" r="4" fill="#1ABCFE" />
          <path d="M12 20h4v4a4 4 0 01-4-4z" fill="#0ACF83" />
        </svg>
      );

    case 'Render':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="4" width="24" height="24" rx="5" fill="#2A0B11" stroke="#D7B778" strokeWidth="1.4" />
          <path
            d="M11 22V10h6.2a4 4 0 010 8H11m5.5 0L21 22"
            stroke="#F8F0E4"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'Vite':
      /* Official Vite V + bolt rendered in sky-cyan & antique gold (no purple) */
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M27.5 6.8L16.7 26.2a.8.8 0 01-1.4 0L4.5 6.8a.8.8 0 01.9-1.2l10.6 2 10.6-2a.8.8 0 01.9 1.2z" fill="#38BDF8" />
          <path d="M21 4.2L13.5 5.7l-.6 10.5 3.6-.8-1 5 4.2-8.2-3.4.7L21 4.2z" fill="#FFD62E" />
        </svg>
      );

    case 'UI/UX Design':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="6" width="24" height="20" rx="3" fill="#2B0B11" stroke="#D7B778" strokeWidth="1.4" />
          <rect x="7.5" y="10" width="7" height="12" rx="1.2" fill="#D7B778" opacity="0.85" />
          <rect x="17" y="10" width="7.5" height="5" rx="1.2" fill="#F8F0E4" opacity="0.85" />
          <rect x="17" y="17" width="7.5" height="5" rx="1.2" fill="#822B35" stroke="#D7B778" strokeWidth="1" />
        </svg>
      );

    case 'Cloudinary':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M23.5 23H9.5a5 5 0 01-.5-9.96A6.5 6.5 0 0121.6 11a4.5 4.5 0 011.9 12z"
            fill="#38BDF8"
          />
          <path d="M16 14v6m0-6l-2.5 2.5M16 14l2.5 2.5" stroke="#16070A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="11" fill="#3B121A" stroke="#D7B778" strokeWidth="1.5" />
          <circle cx="16" cy="16" r="4" fill="#D7B778" />
        </svg>
      );
  }
}
