'use client';

import { achievements } from '../lib/data';
import { Stagger, StaggerItem } from './motion';
import { ContactCTA, PageHead } from './ui';

export function Achievements() {
  return (
    <div className="container">
      <PageHead
        eyebrow="Achievements"
        title={
          <>
            Hackathons that
            <br />
            sharpened the craft.
          </>
        }
        desc="Independent builds completed under competition constraints, covering frontend, APIs and full MERN delivery."
      />
      <Stagger className="award-grid">
        {achievements.map((item) => (
          <StaggerItem className="panel" key={item.title}>
            <div className="award-year">{item.year}</div>
            <h2 style={{ fontSize: 32, margin: '12px 0' }}>{item.title}</h2>
            <p>{item.detail}</p>
          </StaggerItem>
        ))}
      </Stagger>
      <ContactCTA />
    </div>
  );
}
