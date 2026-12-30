'use client';

import { experience } from '../lib/data';
import { Stagger, StaggerItem } from './motion';
import { ContactCTA, PageHead } from './ui';

export function Experience() {
  return (
    <div className="container">
      <PageHead
        eyebrow="Experience"
        title={
          <>
            Roles that moved
            <br />
            from intern to product work.
          </>
        }
        desc="Current Software Engineer and React Native work at Appic Sol, after MERN internship work and a freelance ERP build."
      />
      <Stagger className="timeline">
        {experience.map((job) => (
          <StaggerItem className="timeline-item" key={job.company}>
            <time>{job.period}</time>
            <div>
              <h3>{job.role}</h3>
              <p>
                {job.company} · {job.type}
              </p>
              <ul>
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
      <ContactCTA />
    </div>
  );
}
