'use client';

import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { projects } from '../lib/data';
import { Stagger, StaggerItem } from './motion';
import { ContactCTA, PageHead, ProjectCard } from './ui';

const filters = ['All', 'Full Stack', 'Mobile', 'AI / Cloud'] as const;

export function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All');
  const [query, setQuery] = useState('');
  const list = useMemo(
    () =>
      projects.filter((project) => {
        const matchesFilter = filter === 'All' || project.category === filter;
        const haystack = `${project.name} ${project.summary} ${project.stack.join(' ')}`.toLowerCase();
        return matchesFilter && haystack.includes(query.toLowerCase());
      }),
    [filter, query],
  );

  return (
    <div className="container">
      <PageHead
        eyebrow="Work"
        title={
          <>
            Projects with
            <br />
            real product weight.
          </>
        }
        desc="Case studies drawn from shipped and academic work: Letterly, AWSOME, Step & Style, Tabarak Hotel, and TaskHive."
      />
      <div className="filter-bar">
        <div className="filters">
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              className={filter === item ? 'selected' : ''}
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <label className="search">
          <Search size={16} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search projects" />
        </label>
      </div>
      <Stagger key={`${filter}-${query}`} className="work-grid">
        {list.map((project) => (
          <StaggerItem key={project.slug}>
            <ProjectCard project={project} />
          </StaggerItem>
        ))}
      </Stagger>
      {list.length === 0 && (
        <div className="panel" style={{ marginTop: 16 }}>
          No projects match that search.
        </div>
      )}
      <ContactCTA />
    </div>
  );
}
