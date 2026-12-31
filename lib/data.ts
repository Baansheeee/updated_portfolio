export const profile = {
  name: 'Shayan Ahmed',
  firstName: 'Shayan',
  lastName: 'Ahmed',
  title: 'Software Engineer & React Native Developer',
  subtitle: 'MERN Stack Developer',
  location: 'Islamabad, Pakistan',
  email: 'shayanahmed675432@gmail.com',
  linkedin: 'https://www.linkedin.com/in/shayan-ahmed-30173b325',
  cv: '/cv/My-CV.pdf',
  photo: '/images/me.jpg',
  aboutPhoto: '/images/me-cutout.png',
  summary:
    'Computer Science graduate and Software Engineer / React Native developer at Appic Sol, with hands-on experience building web and mobile applications across the MERN stack, Next.js and Flutter. I built the scheduling and Zoom-integrated Meeting Portal for Letterly, and have delivered ERP, e-commerce, hotel management and AI-powered cloud projects.',
  roles: ['Software Engineer', 'React Native Developer', 'MERN Stack Developer', 'Next.js Engineer'],
};

export const nav = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about/' },
  { name: 'Work', href: '/projects/' },
  { name: 'Experience', href: '/experience/' },
  { name: 'Skills', href: '/stack/' },
  { name: 'Contact', href: '/contact/' },
];

export type Project = {
  slug: string;
  name: string;
  short: string;
  category: 'Full Stack' | 'Mobile' | 'AI / Cloud';
  year: string;
  role: string;
  tagline: string;
  summary: string;
  image?: string;
  imageAlt?: string;
  live?: string;
  liveLabel?: string;
  stack: string[];
  highlights: string[];
  accent: string;
};

export const projects: Project[] = [
  {
    slug: 'letterly',
    name: 'Letterly',
    short: 'Meeting Portal',
    category: 'Full Stack',
    year: '2026',
    role: 'Full-Stack Developer, Meeting Portal',
    tagline: 'Scheduling, Zoom sessions, and class operations across time zones.',
    summary:
      'Letterly is an online tutoring platform where students, coaches, parents and admins schedule live classes, join Zoom sessions, and manage recordings and reschedules. I designed and developed the Meeting Portal that powers those workflows.',
    image: '/images/letterly.jpg',
    imageAlt: 'Letterly online academy homepage',
    live: 'https://dev.app.letterly.io',
    liveLabel: 'dev.app.letterly.io',
    stack: ['React', 'Node.js', 'Zoom SDK', 'Scheduling', 'Webhooks'],
    highlights: [
      'Designed and developed the Meeting Portal for student, coach and admin class scheduling.',
      'Built availability, booking, rescheduling, reassignment, admin matching and master-calendar flows with timezone-aware slot generation.',
      'Integrated meeting creation, Meeting SDK join signatures, webhooks, recordings and transcripts.',
      'Added conflict checks that prevent overlapping coach sessions and double-booked time slots.',
    ],
    accent: '#c084fc',
  },
  {
    slug: 'awsome',
    name: 'AWSOME',
    short: 'AWS engine',
    category: 'AI / Cloud',
    year: '2026',
    role: 'Team project · COMSATS University',
    tagline: 'From natural-language requirements to deployable AWS infrastructure.',
    summary:
      'AWSOME is an AI-powered cloud platform that simplifies the design, deployment and management of AWS infrastructure. It turns application needs into architecture, generates Infrastructure-as-Code, and supports cost-aware operations.',
    image: '/images/awsome.jpg',
    imageAlt: 'AWSOME project poster for AWS Optimization and Management Engine',
    stack: ['Node.js', 'Python', 'MongoDB', 'Terraform', 'AWS', 'LangChain'],
    highlights: [
      'Automated architecture generation from natural-language requirements, producing Terraform Infrastructure-as-Code.',
      'Enabled one-click deployment with real-time cost estimation, performance monitoring and compliance validation.',
      'Connected intelligent architecture generation, deployment automation, cost-aware planning and cloud integration in one system.',
    ],
    accent: '#38bdf8',
  },
  {
    slug: 'step-style',
    name: 'Step & Style',
    short: 'E-commerce',
    category: 'Full Stack',
    year: '2025',
    role: 'Full-Stack Developer',
    tagline: 'A complete online store with auth, catalog, checkout and analytics.',
    summary:
      'Step & Style is a full-stack e-commerce web application for premium footwear. The storefront covers product discovery, account flows, payments and operational visibility.',
    image: '/images/step-styl.jpg',
    imageAlt: 'Step and Style e-commerce storefront',
    live: 'https://stepandstyl.com',
    liveLabel: 'stepandstyl.com',
    stack: ['Next.js', 'React', 'Tailwind CSS', 'MongoDB', 'Prisma', 'Stripe', 'Recharts'],
    highlights: [
      'Built a full-stack online store with Next.js, React, Tailwind CSS, MongoDB and Prisma ORM.',
      'Implemented authentication, product management and secure Stripe checkout.',
      'Added data visualization with Recharts for store insights.',
    ],
    accent: '#d8b4fe',
  },
  {
    slug: 'tabarak',
    name: 'Tabarak Hotel & Restaurant',
    short: 'Hotel system',
    category: 'Full Stack',
    year: '2025',
    role: 'Full-Stack Developer',
    tagline: 'Rooms, dining, billing and staff — managed from one bilingual desk.',
    summary:
      'A hotel and restaurant management system with a single dashboard for rooms, guest check-in, restaurant orders, billing, inventory and employee attendance, including role-based access and an English / Urdu interface.',
    image: '/images/tabarak.jpg',
    imageAlt: 'Tabarak Hotel and Restaurant management dashboard',
    live: 'https://thnr.vercel.app',
    liveLabel: 'thnr.vercel.app',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Firebase', 'Cloudinary'],
    highlights: [
      'Built one dashboard for rooms, guest check-in, restaurant orders, billing, inventory and employee attendance.',
      'Implemented role-based access with an English / Urdu interface.',
      'Used Firebase, Cloudinary image handling, invoicing tools and email notifications.',
    ],
    accent: '#d4a017',
  },
  {
    slug: 'taskhive',
    name: 'TaskHive',
    short: 'Mobile productivity',
    category: 'Mobile',
    year: '2025',
    role: 'Mobile Developer',
    tagline: 'A Flutter task app with analytics, notifications and an AI assistant.',
    summary:
      'TaskHive is a Flutter task management app with categories, priorities, an analytics dashboard, notifications and AI chatbot integration, backed by Firebase for real-time sync.',
    stack: ['Flutter', 'Dart', 'Firebase', 'Provider'],
    highlights: [
      'Developed task categories, priorities, an analytics dashboard, notifications and AI chatbot integration.',
      'Implemented Firebase Auth, Firestore, Realtime Database and Storage with Provider for secure, real-time data synchronization.',
      'Designed a responsive UI with dark/light themes, charts and offline data persistence.',
    ],
    accent: '#f59e0b',
  },
];

export const experience = [
  {
    period: 'July 2026 — Present',
    role: 'Software Engineer & React Native Developer',
    company: 'Appic Sol',
    type: 'Full-time',
    points: [
      'Build and maintain React Native mobile applications and React.js web interfaces for consistent cross-platform experiences.',
      'Design reusable, performant UI components and integrate RESTful APIs between frontends and backend services.',
      'Partner with design and backend teams to turn product requirements into responsive, production-ready features.',
    ],
  },
  {
    period: 'April 2026 — July 2026',
    role: 'MERN Stack Developer Intern',
    company: 'HHTECHHUB',
    type: 'Internship',
    points: [
      'Developed and maintained scalable, responsive applications using MongoDB, Express.js, React.js and Node.js.',
      'Built e-commerce features including authentication, product management, shopping cart, order processing and secure payment integration.',
      'Designed and integrated RESTful APIs, managed database operations, and collaborated across frontend and backend teams.',
    ],
  },
  {
    period: 'July 2025 — August 2025',
    role: 'Freelance Developer, ERP System',
    company: 'Sale Serve Plus',
    type: 'Freelance',
    points: [
      'Developed a web-based ERP covering HR, Finance, Sales, Inventory and Purchasing.',
      'Implemented role-based authentication, reporting dashboards, scheduling tools and searchable data tables.',
      'Built the product with React (Vite), JavaScript and Context API in a component-based, responsive architecture.',
    ],
  },
];

export const education = [
  {
    period: 'September 2022 — June 2026',
    title: 'BS in Computer Science',
    place: 'COMSATS University Islamabad',
    detail: 'CGPA 3.64',
  },
  {
    period: '2020 — 2022',
    title: 'Pre-Engineering (HSSC)',
    place: 'Punjab College of Information and Technology',
    detail: 'Intermediate',
  },
  {
    period: '2011 — 2020',
    title: 'Secondary School Certificate (SSC)',
    place: 'Sir Syed Public School',
    detail: 'Secondary education',
  },
];

export const skillGroups = [
  { title: 'Languages', items: ['JavaScript', 'TypeScript', 'Python', 'C++', 'Java', 'Dart'] },
  { title: 'Frontend', items: ['React.js', 'Next.js', 'HTML', 'CSS', 'Tailwind CSS', 'REST APIs'] },
  {
    title: 'React Ecosystem',
    items: ['Hooks', 'Redux Toolkit', 'Context API', 'React Router DOM', 'React Hook Form', 'Axios', 'Framer Motion'],
  },
  {
    title: 'Backend & Database',
    items: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'PostgreSQL', 'JWT', 'Passport.js', 'MVC'],
  },
  { title: 'Mobile', items: ['React Native', 'Flutter', 'Android Development'] },
  { title: 'AI & ML', items: ['NLP', 'LLMs', 'RAG', 'Generative AI', 'LangChain'] },
  { title: 'DevOps & Tools', items: ['Git', 'GitHub', 'Docker', 'Jenkins', 'AWS', 'Terraform', 'Firebase', 'WordPress'] },
  { title: 'Foundations', items: ['DSA', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks'] },
];

export const marquee = [
  'React.js',
  'Next.js',
  'React Native',
  'TypeScript',
  'Node.js',
  'MongoDB',
  'Flutter',
  'AWS',
  'Firebase',
  'Tailwind CSS',
];

export const achievements = [
  {
    year: '2025',
    title: 'Web Innovators Hackathon',
    detail:
      'Independently built a MERN-stack platform with React.js, Node.js and Express.js to help farmers interact with the market more efficiently.',
  },
  {
    year: '2024',
    title: "Compete '24 Web Development Hackathon",
    detail:
      'Independently developed a React.js frontend and Node.js / Express.js backend, strengthening REST API design and data-fetching skills.',
  },
];

export const stats = [
  { value: 3.64, suffix: '', label: 'CGPA', decimals: 2 },
  { value: 5, suffix: '', label: 'Featured projects', decimals: 0 },
  { value: 3, suffix: '', label: 'Professional roles', decimals: 0 },
  { value: 2026, suffix: '', label: 'BS Computer Science', decimals: 0 },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
