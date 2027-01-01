export type ProjectScope = 'independent' | 'contributed';

export interface ProjectItem {
  id: string;
  number: string;
  name: string;
  role: string;
  category: string;
  scope: ProjectScope;
  summary: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
  deployment?: string;
  liveUrl: string;
  repoUrl?: string;
  /** Optional path to a real screenshot (e.g. "/projects/midako.png"). Do not add fake screenshots. */
  image?: string;
  motif: 'commerce' | 'matching' | 'learning';
}

export interface SkillGroup {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  responsibilities: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  program: string;
  status: string;
  description: string;
}

export const SITE_PROFILE = {
  monogram: 'NT.',
  fullName: 'Natnael Tewodros',
  firstName: 'Natnael',
  tagline: 'Ethiopian Roots. Global Engineering.',
  roleLine: 'Software Engineer · Addis Ababa, Ethiopia',
  coordinates: '9.0054° N, 38.7636° E',
  location: 'Addis Ababa, Ethiopia',
  availability: 'Available for select projects',
  email: 'tewodrosnatnael9@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/natnael-tewodros-8a25081b9',
  githubUrl: 'https://github.com/Natnael12119',
  cvPath: '/Natnael_Tewodros_CV.pdf',
  cvDownloadName: 'Natnael_Tewodros_CV.pdf',
  heroHeadingAmharic: 'ሰላም',
  heroHeadingEnglish: 'Hello',
  heroHeadingMain: "I'm Natnael.",
  heroHeadingSub: 'I build things for the web.',
  heroSupporting:
    'Full Stack Developer crafting thoughtful digital experiences, scalable applications, and meaningful products.',
  portraitImage: '/src/assets/images/natnael_animated_portrait_1798837866698.jpg',
  portraitAlt: 'Stylized illustrated portrait of Natnael Tewodros in a forest green crewneck',
  aboutAmharic: 'በጉጉት እና በዓላማ መገንባት',
  aboutAmharicTranslation: 'Building with curiosity and purpose',
  aboutParagraphs: [
    "I'm a Full Stack Developer with over two years of professional and freelance development experience.",
    'Currently working at Muya Technologies, I contribute to building and maintaining web applications across frontend, backend, databases, and deployment infrastructure.',
    "Beyond my professional work, I enjoy building independent products that solve practical problems. I believe good software is more than writing code — it's understanding a problem, making thoughtful technical decisions, and delivering something people can actually use.",
  ],
  bunaCaption: 'Built with curiosity, a little buna, and a lot of code.',
  contactAmharic: 'እንገናኝ',
  contactAmharicTranslation: "Let's connect",
  contactHeading: "Have an idea? Let's build something meaningful.",
  contactCopy:
    "I'm always interested in meaningful projects, new challenges, and opportunities to create useful digital experiences.",
  footerNote: 'Designed and built in Ethiopia.',
} as const;

export const NAV_LINKS = [
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Expertise', href: '#expertise', id: 'expertise' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Experience', href: '#experience', id: 'experience' },
  { label: 'Contact', href: '#contact', id: 'contact' },
] as const;

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend',
    number: '01',
    title: 'Frontend Development',
    subtitle: 'Accessible, responsive interfaces built for clarity and speed.',
    skills: [
      'Next.js',
      'React.js',
      'TypeScript',
      'JavaScript',
      'Tailwind CSS',
      'HTML5',
      'CSS3',
      'Responsive UI',
    ],
  },
  {
    id: 'backend',
    number: '02',
    title: 'Backend Development',
    subtitle: 'Structured APIs, business logic, and third-party integrations.',
    skills: [
      'Node.js',
      'Express.js',
      'REST APIs',
      'Backend services',
      'API integrations',
    ],
  },
  {
    id: 'databases',
    number: '03',
    title: 'Databases',
    subtitle: 'Reliable data modeling, relational queries, and ORM workflows.',
    skills: [
      'PostgreSQL',
      'MongoDB',
      'SQL',
      'Prisma',
      'Drizzle ORM',
      'Database design',
    ],
  },
  {
    id: 'cloud',
    number: '04',
    title: 'Cloud & DevOps',
    subtitle: 'Repeatable environments and production deployment pipelines.',
    skills: [
      'AWS',
      'Railway',
      'Render',
      'Docker',
      'CI/CD',
      'Production deployment',
      'Environment configuration',
    ],
  },
];

export const TOOLS_WORKFLOW: string[] = [
  'Git',
  'GitHub',
  'Postman',
  'npm',
  'Claude',
  'ChatGPT',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'midako',
    number: '01',
    name: 'Midako',
    role: 'Founder & Full-Stack Developer',
    category: 'Telegram-Based E-commerce Platform',
    scope: 'independent',
    summary:
      'An independent product designed to help businesses turn their Telegram presence into an online storefront.',
    description:
      'Midako bridges everyday Telegram channels and structured online commerce. I built the end-to-end architecture — from seller onboarding and product management workflows to backend services connected directly to the Telegram Bot API.',
    responsibilities: [
      'Full-stack application development and architecture across frontend and backend.',
      'Seller onboarding, product catalog, and order management workflows.',
      'Backend REST APIs and PostgreSQL database integration.',
      'Customer interaction features integrated with the Telegram Bot API.',
      'Production deployment and environment configuration on Render.',
    ],
    technologies: [
      'React.js',
      'TypeScript',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'Telegram Bot API',
      'Render',
    ],
    deployment: 'Render',
    liveUrl: 'https://dealer.midako.et/',
    image: '/projects/midako-full.jpg',
    motif: 'commerce',
  },
  {
    id: 'debal',
    number: '02',
    name: 'Debal',
    role: 'Founder & Full-Stack Developer',
    category: 'Roommate-Matching Platform',
    scope: 'independent',
    summary:
      'A web platform designed to connect people searching for compatible roommates and shared accommodation.',
    description:
      'Debal simplifies shared housing discovery by bringing user profiles, room listings, and preference-based matching into a single cohesive web application deployed on AWS and Railway.',
    responsibilities: [
      'Frontend application architecture and responsive user interface development.',
      'Backend application functionality and API design.',
      'User profile, room listing, and compatibility preference workflows.',
      'PostgreSQL database design and integration.',
      'Deployment and infrastructure setup across AWS and Railway.',
    ],
    technologies: [
      'Next.js',
      'TypeScript',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'AWS',
      'Railway',
    ],
    deployment: 'AWS & Railway',
    liveUrl: 'http://13.60.195.149/',
    image: '/projects/debal-full.jpg',
    motif: 'matching',
  },
  {
    id: 'temari',
    number: '03',
    name: 'Temari',
    role: 'Full-Stack Contributor',
    category: 'Learning Platform',
    scope: 'contributed',
    summary:
      'Contributed to a digital learning and assessment platform designed to support student learning experiences.',
    description:
      'Worked on frontend workflows and API-connected features for Temari, helping strengthen core student learning and assessment experiences through careful debugging and testing.',
    responsibilities: [
      'Frontend development across student learning and assessment interfaces.',
      'API-connected workflows integrating with Next.js and Prisma backend logic.',
      'Application debugging, verification, and testing across user flows.',
      'Improvements supporting reliable day-to-day learning platform functionality.',
    ],
    technologies: ['Next.js', 'Prisma', 'PostgreSQL', 'NextAuth'],
    deployment: 'Web Production',
    liveUrl: 'https://debter.app/',
    image: '/projects/temari-full.jpg',
    motif: 'learning',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'muya',
    role: 'Full-Stack Developer',
    company: 'Muya Technologies',
    period: 'January 2025 – Present',
    location: 'Addis Ababa, Ethiopia',
    summary:
      'Contributing across the full web application stack — frontend interfaces, RESTful backend services, PostgreSQL databases, and deployment workflows.',
    responsibilities: [
      'Develop and maintain full-stack web applications using Next.js, React.js, TypeScript, Node.js, and PostgreSQL.',
      'Build responsive and reusable frontend components and interfaces with React.js, Next.js, and Tailwind CSS.',
      'Implement backend functionality, RESTful APIs, and PostgreSQL database integrations.',
      'Contribute to production deployment, environment configuration, Docker, and CI/CD workflows.',
      'Troubleshoot technical issues, collaborate with teammates, and improve application reliability.',
      'Use AI-assisted development tools for technical planning, debugging, implementation support, and code review while validating engineering decisions.',
    ],
  },
  {
    id: 'freelance',
    role: 'Freelance Web Developer',
    company: 'Independent',
    period: '2023 – 2024',
    location: 'Addis Ababa, Ethiopia',
    summary:
      'Delivered responsive websites and interactive landing pages for clients from initial requirements through final launch.',
    responsibilities: [
      'Designed and developed responsive websites and landing pages based on client requirements.',
      'Translated business and design goals into functional, user-friendly web interfaces.',
      'Built interactive frontend features and managed development tasks independently through delivery.',
      'Troubleshot website issues and refined implementations based on client feedback.',
    ],
  },
];

export const EDUCATION: EducationItem = {
  id: 'alx',
  institution: 'ALX Africa',
  program: 'Software Engineering Program',
  status: 'Graduate',
  description:
    'Completed a one-year software engineering program covering software engineering fundamentals, programming, problem-solving, and collaborative development.',
};
