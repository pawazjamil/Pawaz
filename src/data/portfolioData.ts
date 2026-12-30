export type ProjectCategory = 'all' | 'frontend' | 'backend' | 'data';

export interface Competency {
  id: string;
  title: string;
  summary: string;
  icon: 'code' | 'globe' | 'database' | 'brain' | 'users';
}

export interface ProjectModule {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'all'>;
  tools: string[];
  stackLabel: string;
  description: string;
  details: string[];
  artworkVariant: 'discovery' | 'responsive' | 'backend' | 'sync';
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  gradeNote: string;
  details: string;
  type: 'degree' | 'hsc' | 'training';
}

export interface LanguageItem {
  name: string;
  proficiency: string;
  levelPercent: number;
}

export interface ReferenceItem {
  label: string;
  department: string;
  institution: string;
  note: string;
}

export const PROFILE = {
  name: 'Pawaz Jamil',
  shortRole: 'Software Engineering Graduate',
  tagline: 'ICT, Data & Digital Solutions',
  email: 'pawazjamil70@gmail.com',
  location: 'Bangladesh',
  cvUrl: '/assets/aistudio/Pawaz_Jamil_CV_5a53c18f.pdf',
  photoUrl: '/assets/aistudio/image_1166ba21.png',
  careerObjective:
    "Software Engineering graduate from Daffodil International University, seeking an entry-level ICT, MIS or data role in a development organisation. I want to use my programming, web development and machine learning skills to improve data management and digital services that help communities, and to grow with the organisation's mission.",
  heroSummary:
    'Software Engineering graduate from Daffodil International University focused on programming, web development, and machine learning to strengthen data management and digital services for communities.',
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'skills', label: 'Skills' },
  { id: 'project', label: 'Project' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const;

export const COMPETENCIES: Competency[] = [
  {
    id: 'programming',
    title: 'Programming',
    summary: 'C, C++, Python, JavaScript, and TypeScript for structured problem solving.',
    icon: 'code',
  },
  {
    id: 'web',
    title: 'Web Development',
    summary: 'React.js, Node.js, Tailwind CSS, and TanStack Query for modern web apps.',
    icon: 'globe',
  },
  {
    id: 'database',
    title: 'Database',
    summary: 'MongoDB document modeling, storage architecture, and reliable data handling.',
    icon: 'database',
  },
  {
    id: 'data-ai',
    title: 'Data & AI',
    summary: 'Machine Learning fundamentals applied toward practical data-driven solutions.',
    icon: 'brain',
  },
  {
    id: 'professional',
    title: 'Professional',
    summary: 'Problem solving, teamwork, communication, continuous learning, and field readiness.',
    icon: 'users',
  },
];

export const PROJECT_META = {
  title: 'Tutor Finding Platform',
  type: 'Full-Stack Web Application',
  stack: ['React.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'TanStack Query', 'Node.js', 'MongoDB'],
  highlights: [
    'Built a web platform that connects students and guardians with suitable tutors.',
    'Developed a responsive user interface with React.js, TypeScript and Tailwind CSS.',
    'Created the server side with Node.js and stored application data in MongoDB.',
    'Used TanStack Query to fetch, cache and update server data.',
  ],
};

export const PROJECT_MODULES: ProjectModule[] = [
  {
    id: 'discovery',
    title: 'Tutor Discovery Flow',
    subtitle: 'Matching Architecture',
    category: 'frontend',
    tools: ['React.js', 'TypeScript'],
    stackLabel: 'React.js · TypeScript',
    description:
      'Designed clear discovery flows that connect students and guardians with suitable tutors based on subject needs and profiles.',
    details: [
      'Structured listings so guardians can compare tutor backgrounds quickly.',
      'Typed component interfaces and form states using TypeScript for predictable behavior.',
      'Focused on straightforward navigation for first-time web users across devices.',
    ],
    artworkVariant: 'discovery',
  },
  {
    id: 'responsive-ui',
    title: 'Responsive Interface',
    subtitle: 'UI Engineering',
    category: 'frontend',
    tools: ['Tailwind CSS', 'React.js'],
    stackLabel: 'Tailwind CSS · React.js',
    description:
      'Developed a mobile-first interface that adapts cleanly from compact phones to tablets and desktop monitors.',
    details: [
      'Implemented flexible grid layouts with Tailwind CSS utility classes.',
      'Ensured touch-friendly buttons, readable spacing, and zero horizontal overflow.',
      'Maintained consistent visual hierarchy across listing, detail, and request views.',
    ],
    artworkVariant: 'responsive',
  },
  {
    id: 'server-database',
    title: 'Node.js & MongoDB Core',
    subtitle: 'Backend & Storage',
    category: 'backend',
    tools: ['Node.js', 'MongoDB'],
    stackLabel: 'Node.js · MongoDB',
    description:
      'Created the server-side application layer with Node.js and persisted structured tutor and student data in MongoDB.',
    details: [
      'Organized backend endpoints for reading, creating, and updating platform records.',
      'Stored application entities cleanly in MongoDB collections for flexible queries.',
      'Separated server logic from presentation components for maintainability.',
    ],
    artworkVariant: 'backend',
  },
  {
    id: 'query-sync',
    title: 'Server State & Caching',
    subtitle: 'Data Synchronization',
    category: 'data',
    tools: ['TanStack Query'],
    stackLabel: 'TanStack Query',
    description:
      'Used TanStack Query to fetch, cache, and synchronize server data across views without redundant requests.',
    details: [
      'Cached API responses to keep navigation snappy and reduce repeated network calls.',
      'Handled loading, empty, and update states cleanly for dependable feedback.',
      'Invalidated stale cache entries automatically after tutor or request mutations.',
    ],
    artworkVariant: 'sync',
  },
];

export const TECHNOLOGY_FILTERS: string[] = Array.from(
  new Set(PROJECT_MODULES.flatMap((mod) => mod.tools))
);

export const KEY_HIGHLIGHTS = [
  { value: '2026', label: 'B.Sc. Completion Target' },
  { value: '05', label: 'Programming Languages' },
  { value: '07', label: 'Core Engineering Courses' },
  { value: '03', label: 'Spoken Languages' },
];

export const EDUCATION_TIMELINE: EducationItem[] = [
  {
    id: 'bsc-se',
    degree: 'B.Sc. in Software Engineering',
    institution: 'Daffodil International University',
    period: '2023 – 2026',
    gradeNote: 'Scale: 4.00',
    details:
      'Relevant coursework: Data Structures, Algorithms, Object-Oriented Programming, Database Management Systems, Software Requirement Analysis, Software Testing and Quality Assurance, Software Project Management.',
    type: 'degree',
  },
  {
    id: 'hsc',
    degree: 'Higher Secondary Certificate (HSC), Science',
    institution: 'Bandarban Cantonment Public School and College',
    period: '2021',
    gradeNote: 'Scale: 5.00',
    details:
      'Completed science track foundation studies supporting analytical reasoning, mathematics, and computing readiness.',
    type: 'hsc',
  },
  {
    id: 'certifications',
    degree: 'Certifications & Training',
    institution: 'Ongoing Professional Development',
    period: 'Continuous',
    gradeNote: 'CV Section',
    details:
      'Actively building credentials across ICT systems, full-stack web engineering, and machine learning. Verified certificates available upon request.',
    type: 'training',
  },
];

export const LANGUAGES: LanguageItem[] = [
  { name: 'Bangla', proficiency: 'Native', levelPercent: 100 },
  { name: 'English', proficiency: 'Professional working proficiency', levelPercent: 85 },
  { name: 'Hindi', proficiency: 'Conversational', levelPercent: 60 },
];

export const REFERENCES: ReferenceItem[] = [
  {
    label: 'Academic Reference',
    department: 'Department of Software Engineering',
    institution: 'Daffodil International University',
    note: 'Direct phone and email contact details provided on request.',
  },
  {
    label: 'Second Reference',
    department: 'Professional / Academic Contact',
    institution: 'Available upon interview or application request',
    note: 'Shared alongside formal application documents.',
  },
];
