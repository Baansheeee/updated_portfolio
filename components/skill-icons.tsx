import {
  Atom,
  Binary,
  Boxes,
  Braces,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileCode,
  Flame,
  GitBranch,
  Github,
  Globe,
  Hexagon,
  Layers3,
  Network,
  Server,
  Shield,
  Smartphone,
  Sparkles,
  Terminal,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import type { ReactNode } from 'react';

function Mark({ children, color }: { children: ReactNode; color: string }) {
  return (
    <svg viewBox="0 0 48 48" width="42" height="42" aria-hidden="true">
      <g fill={color}>{children}</g>
    </svg>
  );
}

const brandIcons: Record<string, ReactNode> = {
  JavaScript: (
    <Mark color="#f7df1e">
      <rect width="48" height="48" rx="8" />
      <text x="24" y="32" textAnchor="middle" fontSize="16" fontWeight="800" fill="#111">
        JS
      </text>
    </Mark>
  ),
  TypeScript: (
    <Mark color="#3178c6">
      <rect width="48" height="48" rx="8" />
      <text x="24" y="32" textAnchor="middle" fontSize="16" fontWeight="800" fill="#fff">
        TS
      </text>
    </Mark>
  ),
  Python: (
    <svg viewBox="0 0 48 48" width="42" height="42" aria-hidden="true">
      <path fill="#3776ab" d="M23.5 6c-7 0-6.6 3-6.6 3v4.2h6.8v1.2H12.2S6 13.7 6 21.4c0 7.6 5.3 7.3 5.3 7.3h3.2v-4.4s-.2-5.3 5.2-5.3h8.9s5 .1 5-4.8V10s.7-4-10.1-4zm-3.8 2.4a1.6 1.6 0 1 1 0 3.2 1.6 1.6 0 0 1 0-3.2z" />
      <path fill="#ffd43b" d="M24.5 42c7 0 6.6-3 6.6-3v-4.2h-6.8v-1.2h11.5S42 34.3 42 26.6c0-7.6-5.3-7.3-5.3-7.3h-3.2v4.4s.2 5.3-5.2 5.3h-8.9s-5-.1-5 4.8V38s-.7 4 10.1 4zm3.8-2.4a1.6 1.6 0 1 1 0-3.2 1.6 1.6 0 0 1 0 3.2z" />
    </svg>
  ),
  HTML: (
    <Mark color="#e44d26">
      <path d="M8 6h32l-3 34-13 4-13-4z" />
      <path fill="#f16529" d="M24 8.5h13.2l-2.5 28.2L24 40z" />
      <path fill="#fff" d="M24 18.2h-7.2l.3 3.4H24v3.3h-6.4l.5 5.4 5.9 1.6v-3.5l-2.7-.7-.2-1.8H24zm0-6.6h-11l.4 3.5H24z" />
      <path fill="#ebebeb" d="M24 18.2v3.4h6.8l-.6 6.4-6.2 1.7v3.5l9.3-2.6.9-12.4zM24 11.6v3.5h10.4l.3-3.5z" />
    </Mark>
  ),
  CSS: (
    <Mark color="#1572b6">
      <path d="M8 6h32l-3 34-13 4-13-4z" />
      <path fill="#33a9dc" d="M24 8.5h13.2l-2.5 28.2L24 40z" />
      <path fill="#fff" d="M24 18.2h-7.2l.3 3.4H24v3.3h-6.4l.5 5.4 5.9 1.6v-3.5l-2.7-.7-.2-1.8H24zm0-6.6h-11l.4 3.5H24z" />
      <path fill="#ebebeb" d="M24 18.2v3.4h6.8l-.6 6.4-6.2 1.7v3.5l9.3-2.6.9-12.4zM24 11.6v3.5h10.4l.3-3.5z" />
    </Mark>
  ),
  'React.js': (
    <svg viewBox="0 0 48 48" width="42" height="42" aria-hidden="true">
      <circle cx="24" cy="24" r="3.4" fill="#61dafb" />
      <g fill="none" stroke="#61dafb" strokeWidth="2">
        <ellipse cx="24" cy="24" rx="16" ry="6.2" />
        <ellipse cx="24" cy="24" rx="16" ry="6.2" transform="rotate(60 24 24)" />
        <ellipse cx="24" cy="24" rx="16" ry="6.2" transform="rotate(120 24 24)" />
      </g>
    </svg>
  ),
  'React Native': (
    <svg viewBox="0 0 48 48" width="42" height="42" aria-hidden="true">
      <circle cx="24" cy="24" r="3.4" fill="#61dafb" />
      <g fill="none" stroke="#61dafb" strokeWidth="2">
        <ellipse cx="24" cy="24" rx="16" ry="6.2" />
        <ellipse cx="24" cy="24" rx="16" ry="6.2" transform="rotate(60 24 24)" />
        <ellipse cx="24" cy="24" rx="16" ry="6.2" transform="rotate(120 24 24)" />
      </g>
    </svg>
  ),
  'Next.js': (
    <svg viewBox="0 0 48 48" width="42" height="42" aria-hidden="true">
      <circle cx="24" cy="24" r="18" fill="#111" stroke="#f4efe6" strokeWidth="1.5" />
      <path fill="#fff" d="M16 15h3.2v18H16zm5.2 0H25l8.4 13.2V15H37v18h-3.6L25 20.2V33h-3.8z" />
    </svg>
  ),
  'Node.js': (
    <svg viewBox="0 0 48 48" width="42" height="42" aria-hidden="true">
      <path fill="#3c873a" d="M24 5 40 14.2v19.6L24 43 8 33.8V14.2z" />
      <path fill="#fff" d="M23.2 16.2c-3.8 0-6.2 2-6.2 5 0 3.4 2.4 4.3 5.4 5.1 2.3.6 3 .9 3 1.8 0 .8-.7 1.3-2 1.3-1.8 0-2.6-.8-2.9-2h-2.8c.3 2.8 2.2 4.4 5.6 4.4 3.6 0 6-1.8 6-4.8 0-3.3-2.2-4.3-5.3-5.1-2.4-.6-3.1-1-3.1-1.8 0-.8.7-1.3 1.9-1.3 1.4 0 2.1.6 2.4 1.8h2.8c-.3-2.6-2.2-4.4-5.8-4.4z" />
    </svg>
  ),
  MongoDB: (
    <svg viewBox="0 0 48 48" width="42" height="42" aria-hidden="true">
      <path fill="#10aa50" d="M24.8 6s-1.2 8.4-6.4 13.4c-4.4 4.2-4 11.8.3 16.2 2.2 2.2 4.3 3.4 5.5 5.8.4.8.6 1.6.6 1.6s.2-.8.6-1.6c1.2-2.4 3.3-3.6 5.5-5.8 4.3-4.4 4.7-12 .3-16.2C26 14.4 24.8 6 24.8 6z" />
      <path fill="#b8c4c2" d="M24.8 41.4c0 0 .2.8.4 1.6h-1.2s.2-.8.4-1.6z" />
    </svg>
  ),
  Docker: (
    <svg viewBox="0 0 48 48" width="42" height="42" aria-hidden="true">
      <g fill="#2496ed">
        <rect x="10" y="20" width="5" height="5" rx="0.6" />
        <rect x="16.5" y="20" width="5" height="5" rx="0.6" />
        <rect x="23" y="20" width="5" height="5" rx="0.6" />
        <rect x="16.5" y="13.5" width="5" height="5" rx="0.6" />
        <rect x="23" y="13.5" width="5" height="5" rx="0.6" />
        <rect x="29.5" y="20" width="5" height="5" rx="0.6" />
        <path d="M8 27.5c1.8 6.4 8.2 9.5 16.6 9.5 10.2 0 16.8-4.6 18.6-11.2-2.2.8-4.4.8-6.2-.2 1.8-1.4 2.6-3.4 2.6-3.4s-2.4.4-4 .2c-.4-2.6-2.4-4.2-2.4-4.2s-1.6 2.2-1.4 4.8c-4.6.2-18.4.2-23.8 4.5z" />
      </g>
    </svg>
  ),
  Firebase: (
    <svg viewBox="0 0 48 48" width="42" height="42" aria-hidden="true">
      <path fill="#ff9100" d="M14 36.5 24 6l4.4 12.4z" />
      <path fill="#ffc400" d="M14 36.5 28.4 18.4 34 36.5 24 42z" />
      <path fill="#ff9100" d="M24 42 14 36.5 24 31z" />
    </svg>
  ),
  GitHub: <Github size={40} color="#f4efe6" />,
  Git: <GitBranch size={40} color="#f05032" />,
};

const lucideIcons: Record<string, { icon: LucideIcon; color: string }> = {
  'C++': { icon: Code2, color: '#659ad2' },
  Java: { icon: FileCode, color: '#f89820' },
  Dart: { icon: Hexagon, color: '#00b4ab' },
  'Tailwind CSS': { icon: Layers3, color: '#38bdf8' },
  'REST APIs': { icon: Globe, color: '#e2b15a' },
  Hooks: { icon: Atom, color: '#61dafb' },
  'Redux Toolkit': { icon: Boxes, color: '#764abc' },
  'Context API': { icon: Workflow, color: '#61dafb' },
  'React Router DOM': { icon: GitBranch, color: '#f44250' },
  'React Hook Form': { icon: FileCode, color: '#ec5990' },
  Axios: { icon: Globe, color: '#5a29e4' },
  'Framer Motion': { icon: Sparkles, color: '#e2b15a' },
  'Express.js': { icon: Server, color: '#d4d4d4' },
  Mongoose: { icon: Database, color: '#880000' },
  PostgreSQL: { icon: Database, color: '#336791' },
  JWT: { icon: Shield, color: '#d63aff' },
  'Passport.js': { icon: Shield, color: '#34e27a' },
  MVC: { icon: Boxes, color: '#e2b15a' },
  Flutter: { icon: Smartphone, color: '#54c5f8' },
  'Android Development': { icon: Smartphone, color: '#3ddc84' },
  NLP: { icon: Sparkles, color: '#8fdbc8' },
  LLMs: { icon: Cpu, color: '#c084fc' },
  RAG: { icon: Database, color: '#38bdf8' },
  'Generative AI': { icon: Sparkles, color: '#e2b15a' },
  LangChain: { icon: Workflow, color: '#8fdbc8' },
  Jenkins: { icon: Terminal, color: '#d24939' },
  AWS: { icon: Cloud, color: '#ff9900' },
  Terraform: { icon: Boxes, color: '#7b42bc' },
  WordPress: { icon: Globe, color: '#21759b' },
  DSA: { icon: Binary, color: '#e2b15a' },
  OOP: { icon: Boxes, color: '#8fdbc8' },
  DBMS: { icon: Database, color: '#e2b15a' },
  'Operating Systems': { icon: Cpu, color: '#f3d7a0' },
  'Computer Networks': { icon: Network, color: '#8fdbc8' },
};

export function SkillIcon({ name }: { name: string }) {
  if (brandIcons[name]) return <>{brandIcons[name]}</>;
  const fallback = lucideIcons[name] || { icon: Braces, color: '#e2b15a' };
  const Icon = fallback.icon;
  return <Icon size={40} color={fallback.color} strokeWidth={1.7} />;
}
