'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { getProject, projects } from '../lib/data';
import { Reveal } from './motion';
import { Button, ContactCTA } from './ui';

export function ProjectDetail({ slug }: { slug: string }) {
  const project = getProject(slug);
  if (!project) {
    return (
      <div className="container">
        <p className="back">Project not found.</p>
        <Button href="/projects/">Back to work</Button>
      </div>
    );
  }

  const next = projects[(projects.findIndex((item) => item.slug === slug) + 1) % projects.length];

  return (
    <div className="container">
      <Link href="/projects/" className="back">
        ← All projects
      </Link>
      <Reveal className="detail-hero" >
        <div className="detail-media" style={{ ['--accent' as string]: project.accent }}>
          {project.image ? (
            <img src={project.image} alt={project.imageAlt || project.name} />
          ) : (
            <div className="work-fallback">
              <span className="small-label">{project.category}</span>
              <strong>{project.name}</strong>
              <p>{project.tagline}</p>
            </div>
          )}
        </div>
        <div className="detail-copy">
          <div className="kicker">
            {project.category} · {project.year}
          </div>
          <h1>{project.name}</h1>
          <p>{project.summary}</p>
          <div className="chips" style={{ marginTop: 18 }}>
            {project.stack.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
          <div className="detail-actions">
            {project.live && (
              <Button href={project.live} external>
                Visit live site <ArrowUpRight size={16} />
              </Button>
            )}
            <Button href="/contact/" secondary>
              Discuss a similar build
            </Button>
          </div>
        </div>
      </Reveal>
      <div className="detail-grid">
        <Reveal className="panel">
          <div className="kicker">What I built</div>
          <h2 style={{ fontSize: 32, marginBottom: 8 }}>{project.role}</h2>
          <ul>
            {project.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Reveal>
        <Reveal className="panel">
          <div className="kicker">Snapshot</div>
          <p>
            <strong style={{ color: 'var(--text)' }}>Role.</strong> {project.role}
          </p>
          <p style={{ marginTop: 12 }}>
            <strong style={{ color: 'var(--text)' }}>Focus.</strong> {project.tagline}
          </p>
          {project.liveLabel && (
            <p style={{ marginTop: 12 }}>
              <strong style={{ color: 'var(--text)' }}>Live.</strong> {project.liveLabel}
            </p>
          )}
        </Reveal>
      </div>
      <Reveal className="section">
        <p className="kicker">Next project</p>
        <Link href={`/projects/${next.slug}/`} className="text-link">
          {next.name} <ArrowUpRight size={16} />
        </Link>
      </Reveal>
      <ContactCTA />
    </div>
  );
}
