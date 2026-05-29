// ============================================================
// Resume Data Schema - Core structured types for the entire app
// ============================================================

export interface PersonalInfo {
  fullName: string;
  title: string;
  email: string;
  phone: string;
  website: string;
  linkedin: string;
  github: string;
  location: string;
  customFields: { label: string; value: string }[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  bullets: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy: string;
  location: string;
  startDate: string;
  endDate: string;
  gpa: string;
  description: string;
}

export interface SkillCategory {
  id: string;
  category: string;
  keywords: string[];
}

export interface ProjectItem {
  id: string;
  name: string;
  role: string;
  startDate: string;
  endDate: string;
  url: string;
  bullets: string[];
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  date: string;
  url: string;
}

export interface LanguageItem {
  id: string;
  name: string;
  proficiency: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  date: string;
  description: string;
}

export interface CustomSection {
  id: string;
  title: string;
  items: {
    id: string;
    title: string;
    subtitle: string;
    date: string;
    description: string;
  }[];
}

export interface ResumeData {
  personalInfo: PersonalInfo;
  summary: string;
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: SkillCategory[];
  projects: ProjectItem[];
  certifications: CertificationItem[];
  languages: LanguageItem[];
  achievements: AchievementItem[];
  interests: string[];
  customSections: CustomSection[];
}

// Section visibility and ordering
export interface SectionConfig {
  id: string;
  key: keyof ResumeData | string;
  label: string;
  visible: boolean;
  order: number;
}

// Template IDs
export type TemplateId =
  | 'ats-standard'
  | 'modern-minimalist'
  | 'executive'
  | 'technical'
  | 'creative'
  | 'infographic';

export interface TemplateConfig {
  id: TemplateId;
  name: string;
  description: string;
  thumbnail: string;
  accentColor: string;
  fontFamily: string;
}

// ATS Report
export interface ATSReport {
  overallScore: number;
  keywordMatch: {
    score: number;
    matched: string[];
    missing: string[];
  };
  formatting: {
    score: number;
    issues: string[];
    passed: string[];
  };
  bulletStrength: {
    score: number;
    weak: string[];
    strong: string[];
    suggestions: string[];
  };
  readability: {
    score: number;
    level: string;
    suggestion: string;
  };
  sectionCompleteness: {
    score: number;
    missing: string[];
    present: string[];
  };
}

// Default empty resume
export const createEmptyResume = (): ResumeData => ({
  personalInfo: {
    fullName: '',
    title: '',
    email: '',
    phone: '',
    website: '',
    linkedin: '',
    github: '',
    location: '',
    customFields: [],
  },
  summary: '',
  experience: [],
  education: [],
  skills: [],
  projects: [],
  certifications: [],
  languages: [],
  achievements: [],
  interests: [],
  customSections: [],
});

// Sample resume for demonstration
export const createSampleResume = (): ResumeData => ({
  personalInfo: {
    fullName: 'Alex Morgan',
    title: 'Senior Software Engineer',
    email: 'alex.morgan@email.com',
    phone: '+1 (555) 123-4567',
    website: 'alexmorgan.dev',
    linkedin: 'linkedin.com/in/alexmorgan',
    github: 'github.com/alexmorgan',
    location: 'San Francisco, CA',
    customFields: [],
  },
  summary:
    'Results-driven Senior Software Engineer with 6+ years of experience designing and building scalable web applications. Proven track record of leading cross-functional teams, improving system performance by 40%, and delivering high-impact features used by millions of users. Passionate about clean architecture, developer experience, and mentoring junior engineers.',
  experience: [
    {
      id: 'exp-1',
      company: 'TechCorp Inc.',
      position: 'Senior Software Engineer',
      location: 'San Francisco, CA',
      startDate: '2022-01',
      endDate: '',
      current: true,
      bullets: [
        'Led a team of 5 engineers in redesigning the core payments platform, reducing transaction processing time by 35% and saving $2M annually.',
        'Architected a microservices migration from a monolithic Rails application, improving deployment frequency from bi-weekly to multiple daily releases.',
        'Implemented real-time analytics dashboard using React, D3.js, and WebSockets, adopted by 200+ internal stakeholders for data-driven decision making.',
        'Mentored 3 junior developers through structured code reviews and pair programming sessions, resulting in 50% faster onboarding.',
      ],
    },
    {
      id: 'exp-2',
      company: 'StartupXYZ',
      position: 'Full Stack Developer',
      location: 'Remote',
      startDate: '2019-06',
      endDate: '2021-12',
      current: false,
      bullets: [
        'Built and launched a customer-facing SaaS platform from scratch using Next.js, Node.js, and PostgreSQL, achieving 10,000+ active users within 6 months.',
        'Designed and implemented a RESTful API serving 1M+ requests/day with 99.9% uptime using Express.js and Redis caching.',
        'Reduced page load time by 60% through code splitting, lazy loading, and image optimization strategies.',
      ],
    },
    {
      id: 'exp-3',
      company: 'Digital Agency Co.',
      position: 'Frontend Developer',
      location: 'New York, NY',
      startDate: '2018-01',
      endDate: '2019-05',
      current: false,
      bullets: [
        'Developed responsive web applications for 15+ enterprise clients using React, TypeScript, and Styled Components.',
        'Established a shared component library that reduced development time by 30% across 4 project teams.',
        'Collaborated with UX designers to implement pixel-perfect designs, achieving a 95% client satisfaction rating.',
      ],
    },
  ],
  education: [
    {
      id: 'edu-1',
      institution: 'University of California, Berkeley',
      degree: 'Bachelor of Science',
      fieldOfStudy: 'Computer Science',
      location: 'Berkeley, CA',
      startDate: '2014-08',
      endDate: '2018-05',
      gpa: '3.8',
      description: "Dean's List (6 semesters), ACM Programming Competition Finalist",
    },
  ],
  skills: [
    {
      id: 'skill-1',
      category: 'Languages',
      keywords: ['TypeScript', 'JavaScript', 'Python', 'Go', 'SQL', 'HTML/CSS'],
    },
    {
      id: 'skill-2',
      category: 'Frameworks & Libraries',
      keywords: ['React', 'Next.js', 'Node.js', 'Express', 'Django', 'Tailwind CSS'],
    },
    {
      id: 'skill-3',
      category: 'Tools & Platforms',
      keywords: ['AWS', 'Docker', 'Kubernetes', 'Git', 'CI/CD', 'PostgreSQL', 'Redis', 'MongoDB'],
    },
  ],
  projects: [
    {
      id: 'proj-1',
      name: 'Open Source CLI Tool',
      role: 'Creator & Maintainer',
      startDate: '2023-01',
      endDate: '',
      url: 'github.com/alexmorgan/cli-tool',
      bullets: [
        'Built a developer productivity CLI tool in Go with 2,500+ GitHub stars and 50+ community contributors.',
        'Automated release pipelines using GitHub Actions, reducing release overhead by 80%.',
      ],
    },
  ],
  certifications: [
    {
      id: 'cert-1',
      name: 'AWS Solutions Architect – Associate',
      issuer: 'Amazon Web Services',
      date: '2023-03',
      url: '',
    },
  ],
  languages: [
    { id: 'lang-1', name: 'English', proficiency: 'Native' },
    { id: 'lang-2', name: 'Spanish', proficiency: 'Conversational' },
  ],
  achievements: [],
  interests: ['Open Source', 'System Design', 'Rock Climbing', 'Photography'],
  customSections: [],
});
