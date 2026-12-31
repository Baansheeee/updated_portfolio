'use client';

import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { education, profile } from '../lib/data';
import { Reveal, Stagger, StaggerItem, useSafeReducedMotion } from './motion';
import { Button, ContactCTA, SectionHead } from './ui';

export function About() {
  const reduce = useSafeReducedMotion();

  return (
    <div className="container">
      <section className="about-hero">
        <div className="about-hero-copy">
          <motion.p
            className="about-hello"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Hi, I&apos;m {profile.firstName}
          </motion.p>
          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.55 }}
          >
            I&apos;m a Software
            <br />
            Engineer
          </motion.h1>
          <motion.p
            className="about-hero-lead"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16, duration: 0.55 }}
          >
            Computer Science graduate from COMSATS University Islamabad, currently building products as a Software Engineer and React Native developer at Appic Sol.
          </motion.p>
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24, duration: 0.55 }}
          >
            <Button href="/projects/" secondary>
              View my projects <ArrowUpRight size={18} />
            </Button>
          </motion.div>
        </div>
        <motion.div
          className="about-hero-photo"
          initial={reduce ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <img src={profile.aboutPhoto} alt="Portrait of Shayan Ahmed" />
        </motion.div>
      </section>

      <Reveal className="panel story about-story">
        <div className="kicker">Story</div>
        <h2>From coursework to production teams.</h2>
        <p>{profile.summary}</p>
        <p>
          I care about reusable components, clean API integration, and interfaces that stay consistent whether they live in a browser or on a phone. Recent work spans scheduling systems, commerce, ERP workflows and cloud automation.
        </p>
      </Reveal>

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
