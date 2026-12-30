'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Download, Menu, X } from 'lucide-react';
import { useEffect, useState, type ReactNode } from 'react';
import { nav, profile } from '../lib/data';
import { useSafeReducedMotion } from './motion';

function isActive(path: string, href: string) {
  if (href === '/') return path === '/';
  return path.startsWith(href.replace(/\/$/, ''));
}

export function SiteShell({ children }: { children: ReactNode }) {
  const path = usePathname();
  const reduce = useSafeReducedMotion();
  const [mobile, setMobile] = useState(false);
  const [progress, setProgress] = useState(0);
  const [hidden, setHidden] = useState(false);
  const [intro, setIntro] = useState(true);
  const [glow, setGlow] = useState({ x: -400, y: -400 });

  useEffect(() => {
    setMobile(false);
  }, [path]);

  useEffect(() => {
    if (sessionStorage.getItem('sa-intro') === '1' || reduce) {
      setIntro(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setIntro(false);
      sessionStorage.setItem('sa-intro', '1');
    }, 1500);
    return () => window.clearTimeout(timer);
  }, [reduce]);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setProgress(max > 0 ? doc.scrollTop / max : 0);
      const y = window.scrollY;
      setHidden(y > last && y > 80);
      last = y;
    };
    const onMove = (event: MouseEvent) => setGlow({ x: event.clientX, y: event.clientY });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return (
    <div className="site-shell">
      <a className="skip" href="#content">
        Skip to content
      </a>
      <div className="cursor-glow" style={{ left: glow.x, top: glow.y }} aria-hidden="true" />
      <div className="progress" style={{ width: `${progress * 100}%` }} />
      <AnimatePresence>
        {intro && (
          <motion.div className="intro" initial={{ opacity: 1 }} exit={{ y: '-100%' }} transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}>
            <motion.div className="intro-mark" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              SA
            </motion.div>
            <motion.div className="intro-bar" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.2 }} />
          </motion.div>
        )}
      </AnimatePresence>
      <header className={`header${hidden ? ' hidden' : ''}`}>
        <div className="nav-wrap">
          <Link className="logo" href="/">
            <span className="logo-mark">SA</span>
            <span>Shayan</span>
          </Link>
          <nav className="nav-links" aria-label="Main navigation">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className={isActive(path, item.href) ? 'active' : ''}>
                {item.name}
              </Link>
            ))}
          </nav>
          <div className="nav-actions">
            <a className="btn btn-outline nav-cv" href={profile.cv} download>
              <Download size={16} /> CV
            </a>
            <Link className="btn btn-primary nav-cv" href="/contact/">
              Let’s talk
            </Link>
            <button className="menu-btn" aria-label={mobile ? 'Close menu' : 'Open menu'} onClick={() => setMobile((value) => !value)}>
              {mobile ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
        <nav className={`mobile-panel${mobile ? ' open' : ''}`} aria-label="Mobile navigation">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className={isActive(path, item.href) ? 'active' : ''}>
              {item.name}
            </Link>
          ))}
          <a href={profile.cv} download>
            Download CV
          </a>
        </nav>
      </header>
      <motion.main
        id="content"
        key={path}
        initial={reduce ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.main>
      <footer>
        <div className="footer-inner">
          <div>
            <Link href="/" className="logo">
              <span className="logo-mark">SA</span>
              Shayan Ahmed
            </Link>
            <p style={{ marginTop: 10 }}>{profile.title}</p>
          </div>
          <div className="footer-links">
            <Link href="/projects/">Work</Link>
            <Link href="/about/">About</Link>
            <Link href="/achievements/">Achievements</Link>
            <Link href="/contact/">Contact</Link>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn <ArrowUpRight size={14} />
            </a>
          </div>
          <span>© {new Date().getFullYear()} Shayan Ahmed</span>
        </div>
        <div className="giant-name" aria-hidden="true">
          SHAYAN
        </div>
      </footer>
    </div>
  );
}
