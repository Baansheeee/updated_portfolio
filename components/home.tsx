'use client';

import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, BriefcaseBusiness, Code2, MapPin, Smartphone, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { experience, marquee, profile, projects, stats } from '../lib/data';
import { CountUp, Reveal, SplitTitle, Stagger, StaggerItem, useSafeReducedMotion } from './motion';
import { Button, ContactCTA, ProjectCard, SectionHead } from './ui';

function RoleTicker() {
  const reduce = useSafeReducedMotion();
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const timer = window.setInterval(() => setIndex((value) => (value + 1) % profile.roles.length), 2200);
    return () => window.clearInterval(timer);
  }, [reduce]);

  return (
    <div className="role-line" aria-live="polite">
      <AnimatePresence mode="wait">
        <motion.span
          key={profile.roles[index]}
          initial={reduce ? false : { y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={reduce ? undefined : { y: -16, opacity: 0 }}
          transition={{ duration: 0.35 }}
          style={{ display: 'inline-block' }}
        >
          {profile.roles[index]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

export function Home() {
  const reduce = useSafeReducedMotion();
  return (
    <>
      <section className="container hero">
        <div className="hero-orb orb-a" />
        <div className="hero-orb orb-b" />
        <div className="hero-copy">
          <motion.div className="kicker" initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <span className="status-dot" /> Available for product work
          </motion.div>
          <h1>
            <span className="line">
              <SplitTitle text="Shayan" />
            </span>
            <span className="line gold">
              <SplitTitle text="Ahmed" />
            </span>
          </h1>
          <RoleTicker />
          <motion.p initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
            I design and ship web and mobile products with React, React Native and the MERN stack — from tutoring platforms and e-commerce to hotel operations and AI-assisted cloud tools.
          </motion.p>
          <motion.div className="hero-actions" initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.82 }}>
            <Button href="/projects/">
              View selected work <ArrowUpRight size={18} />
            </Button>
            <Button href={profile.cv} secondary download>
              Download CV
            </Button>
          </motion.div>
          <div className="hero-meta">
            <span>
              <MapPin size={15} /> {profile.location}
            </span>
            <span>
              <Code2 size={15} /> Web & mobile
            </span>
            <span>
              <Sparkles size={15} /> MERN · Next.js · Flutter
            </span>
          </div>
        </div>
        <motion.div className="hero-visual" initial={reduce ? false : { opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.35, duration: 0.8 }}>
          <div className="portrait-frame">
            <img src={profile.photo} alt="Portrait of Shayan Ahmed" />
            <div className="portrait-caption">
              <strong>Shayan Ahmed</strong>
              <span>Software Engineer · React Native · MERN</span>
            </div>
          </div>
          <div className="float-chip chip-a">Appic Sol · 2026</div>
          <div className="float-chip chip-b">CGPA 3.64 · COMSATS</div>
        </motion.div>
      </section>

      <div className="marquee-wrap">
        <div className="marquee">
          {[0, 1].map((copy) => (
            <div key={copy} style={{ display: 'flex' }}>
              {marquee.map((item) => (
                <span key={`${copy}-${item}`}>
                  <i /> {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="container">
        <div className="stats">
          {stats.map((stat, index) => (
            <Reveal className="stat" delay={index * 0.08} key={stat.label}>
              <strong>
                <CountUp className="stat-value" value={stat.value} decimals={stat.decimals} />
                {stat.suffix}
              </strong>
              <span>{stat.label}</span>
            </Reveal>
          ))}
        </div>

        <Reveal className="section">
          <SectionHead title="Selected work" desc="Real products from the CV — tutoring operations, cloud automation, commerce and hotel systems." href="/projects/" label="All projects" />
          <div className="work-grid featured">
            {projects.slice(0, 3).map((project) => (
              <ProjectCard key={project.slug} project={project} featured />
            ))}
          </div>
        </Reveal>

        <Reveal className="section">
          <SectionHead title="A clearer picture" href="/about/" label="About me" />
          <div className="bento">
            <div className="bento-card bento-main">
              <div className="kicker">Profile</div>
              <h3>Building interfaces that hold up in production.</h3>
              <p>{profile.summary}</p>
              <Link className="text-link" href="/about/">
                Read the full story <ArrowRight size={16} />
              </Link>
            </div>
            <Link href="/stack/" className="bento-card">
              <Code2 color="#e2b15a" />
              <h3>Stack</h3>
              <div className="chips">
                {['React', 'Next.js', 'Node.js', 'React Native', 'TypeScript'].map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </Link>
            <Link href="/experience/" className="bento-card">
              <BriefcaseBusiness color="#e2b15a" />
              <h3>Experience</h3>
              <p>
                {experience[0].role} at {experience[0].company}.
              </p>
            </Link>
            <Link href="/projects/taskhive/" className="bento-card">
              <Smartphone color="#e2b15a" />
              <h3>Mobile</h3>
              <p>React Native at work, Flutter on TaskHive.</p>
            </Link>
            <Link href="/achievements/" className="bento-card">
              <Sparkles color="#e2b15a" />
              <h3>Hackathons</h3>
              <p>Independent MERN and full-stack builds under time pressure.</p>
            </Link>
          </div>
        </Reveal>

        <Stagger className="section">
          <SectionHead title="Recent roles" href="/experience/" label="Full timeline" />
          {experience.map((job) => (
            <StaggerItem className="timeline-item" key={job.company}>
              <time>{job.period}</time>
              <div>
                <h3>{job.role}</h3>
                <p>
                  {job.company} · {job.type}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
        <ContactCTA />
      </div>
    </>
  );
}
