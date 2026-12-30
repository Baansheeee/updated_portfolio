'use client';

import { ArrowUpRight, Download, Linkedin, Mail, MapPin } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { profile } from '../lib/data';
import { Reveal } from './motion';
import { PageHead } from './ui';

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="container">
      <PageHead
        eyebrow="Contact"
        title={
          <>
            Let’s talk about
            <br />
            the next product.
          </>
        }
        desc="For roles, freelance work or collaboration, email is the fastest way to reach me."
      />
      <div className="contact-grid">
        <Reveal className="panel">
          <div className="kicker">Direct</div>
          <h2 style={{ fontSize: 36, marginBottom: 12 }}>Reach Shayan</h2>
          <p>I usually reply with availability, questions and a clear next step.</p>
          <div className="contact-list">
            <a href={`mailto:${profile.email}`}>
              <Mail size={18} /> {profile.email}
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={18} /> LinkedIn
            </a>
            <span>
              <MapPin size={18} /> {profile.location}
            </span>
            <a href={profile.cv} download>
              <Download size={18} /> Download CV
            </a>
          </div>
          <div className="note">The form opens your email app with the message filled in. Nothing is stored on this site.</div>
        </Reveal>
        <Reveal className="panel">
          <form className="contact-form" onSubmit={onSubmit}>
            <label>
              Name
              <input required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
            </label>
            <label>
              Email
              <input required type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
            </label>
            <label>
              Subject
              <input required value={form.subject} onChange={(event) => setForm({ ...form, subject: event.target.value })} />
            </label>
            <label>
              Message
              <textarea required rows={6} value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} />
            </label>
            <button className="btn btn-primary" type="submit">
              Open email draft <ArrowUpRight size={16} />
            </button>
          </form>
        </Reveal>
      </div>
    </div>
  );
}
