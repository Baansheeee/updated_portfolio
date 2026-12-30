'use client';

import { education, profile } from '../lib/data';
import { Reveal, Stagger, StaggerItem } from './motion';
import { ContactCTA, PageHead, SectionHead } from './ui';

export function About() {
  return (
    <div className="container">
      <PageHead
        eyebrow="About"
        title={
          <>
            A developer who ships
            <br />
            across web and mobile.
          </>
        }
        desc="Computer Science graduate from COMSATS University Islamabad, currently building products as a Software Engineer and React Native developer at Appic Sol."
      />
      <div className="about-grid">
        <Reveal className="panel about-photo">
          <img src={profile.photo} alt="Shayan Ahmed standing outdoors" />
          <div className="about-photo-copy">
            <h3>Shayan Ahmed</h3>
            <p>
              {profile.title} · {profile.location}
            </p>
          </div>
        </Reveal>
        <Reveal className="panel story">
          <div className="kicker">Story</div>
          <h2>From coursework to production teams.</h2>
          <p>{profile.summary}</p>
          <p>
            I care about reusable components, clean API integration, and interfaces that stay consistent whether they live in a browser or on a phone. Recent work spans scheduling systems, commerce, ERP workflows and cloud automation.
          </p>
        </Reveal>
      </div>
      <Reveal className="section">
        <SectionHead title="Education" desc="Academic path from school through a BS in Computer Science." />
        <Stagger className="timeline">
          {education.map((item) => (
            <StaggerItem className="timeline-item" key={item.title}>
              <time>{item.period}</time>
              <div>
                <h3>{item.title}</h3>
                <p>
                  {item.place} · {item.detail}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Reveal>
      <ContactCTA />
    </div>
  );
}
