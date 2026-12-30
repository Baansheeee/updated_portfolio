'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { projects, type Project } from '../lib/data';
import { Magnetic, Reveal, Tilt } from './motion';

export function Button({
  href,
  children,
  secondary = false,
  external = false,
  download = false,
}: {
  href: string;
  children: ReactNode;
  secondary?: boolean;
  external?: boolean;
  download?: boolean;
}) {
  const className = `btn ${secondary ? 'btn-outline' : 'btn-primary'}`;
  const inner = <Magnetic>{external || download ? <a className={className} href={href} download={download} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>{children}</a> : <Link className={className} href={href}>{children}</Link>}</Magnetic>;
  return inner;
}

export function PageHead({ eyebrow, title, desc }: { eyebrow: string; title: ReactNode; desc: string }) {
  return (
    <Reveal className="page-head">
      <div className="kicker">{eyebrow}</div>
      <h1>{title}</h1>
      <p>{desc}</p>
    </Reveal>
  );
}

export function SectionHead({ title, desc, href, label }: { title: string; desc?: string; href?: string; label?: string }) {
  return (
    <div className="section-head">
      <div>
        <h2>{title}</h2>
        {desc && <p>{desc}</p>}
      </div>
      {href && (
        <Link className="text-link" href={href}>
          {label || 'View all'} <ArrowUpRight size={16} />
        </Link>
      )}
    </div>
  );
}

export function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  return (
    <Tilt>
      <Link href={`/projects/${project.slug}/`} className="work-card">
        <div className="work-media" style={{ ['--accent' as string]: project.accent }}>
          {project.image ? (
            <img src={project.image} alt={project.imageAlt || project.name} />
          ) : (
            <div className="work-fallback">
              <span className="small-label">{project.category}</span>
              <strong>{project.name}</strong>
            </div>
          )}
          <span className="work-overlay">Open case study</span>
        </div>
        <div className="work-info">
          <div>
            <span className="small-label">
              {project.category} · {project.year}
            </span>
            <h3>{project.name}</h3>
            <p>{featured ? project.tagline : project.summary}</p>
          </div>
          <span className="card-arrow">
            <ArrowUpRight size={18} />
          </span>
        </div>
      </Link>
    </Tilt>
  );
}

export function ContactCTA() {
  return (
    <Reveal className="cta">
      <div>
        <div className="kicker">Next step</div>
        <h2>
          Let’s build something
          <br />
          people actually use.
        </h2>
      </div>
      <Button href="/contact/">
        Start a conversation <ArrowUpRight size={18} />
      </Button>
    </Reveal>
  );
}

export function featuredProjects() {
  return projects.slice(0, 3);
}
