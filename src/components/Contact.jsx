import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, MapPin } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import { profile } from '../data/portfolio.js';

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-blue/10 to-accent-violet/15" />
      <div className="section relative text-center">
        <SectionHeading eyebrow="07 — Contact" title="Let's Build Something Together" align="center" />
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl text-lg leading-relaxed text-slate-400"
        >
          I'm always interested in connecting with developers, exploring opportunities, and working on exciting projects.
        </motion.p>

        <div className="mt-10 flex flex-col items-center gap-3 text-slate-300">
          <a href={`mailto:${profile.email}`} className="font-mono text-lg text-white hover:text-accent-blue">{profile.email}</a>
          <p className="flex items-center gap-2 text-sm text-slate-500"><MapPin size={15} aria-hidden="true" />{profile.location}</p>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a href={`mailto:${profile.email}`} className="btn-primary"><Mail size={16} /> Send Me an Email</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn-ghost"><Linkedin size={16} /> Connect on LinkedIn</a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-ghost"><Github size={16} /> View GitHub</a>
        </div>
      </div>
    </section>
  );
}
