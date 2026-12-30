'use client';

import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { skillGroups } from '../lib/data';
import { Stagger, StaggerItem } from './motion';
import { SkillIcon } from './skill-icons';
import { PageHead } from './ui';

export function Stack() {
  const [query, setQuery] = useState('');
  const list = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return skillGroups
      .map((group) => ({
        ...group,
        items: group.items.filter((item) => `${group.title} ${item}`.toLowerCase().includes(needle)),
      }))
      .filter((group) => group.items.length > 0);
  }, [query]);

  return (
    <div className="container">
      <PageHead
        eyebrow="Skills"
        title={
          <>
            The toolkit behind
            <br />
            the products.
          </>
        }
        desc="Languages, frontend systems, backend services, mobile, AI tooling and the computer science foundations underneath."
      />
      <label className="search" style={{ marginBottom: 22, maxWidth: 360 }}>
        <Search size={16} />
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find a technology" />
      </label>
      <div className="skill-groups">
        {list.map((group) => (
          <section className="skill-group" key={group.title}>
            <div className="kicker">{group.title}</div>
            <Stagger className="skill-cards" key={`${group.title}-${query}`}>
              {group.items.map((item) => (
                <StaggerItem className="skill-tile" key={item}>
                  <div className="skill-icon">
                    <SkillIcon name={item} />
                  </div>
                  <span>{item}</span>
                </StaggerItem>
              ))}
            </Stagger>
          </section>
        ))}
      </div>
      {list.length === 0 && <div className="panel">No matching skills.</div>}
    </div>
  );
}
