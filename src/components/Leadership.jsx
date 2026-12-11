import { motion } from 'framer-motion';
import { Users } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import { leadership } from '../data/portfolio.js';

export default function Leadership() {
  return (
    <section id="leadership" className="section">
      <SectionHeading eyebrow="06 — Leadership" title="Beyond Coding" />
      <motion.article
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
        className="card relative overflow-hidden p-8 md:p-10"
      >
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent-blue/15 blur-3xl" />
        <div className="relative flex flex-col gap-6 md:flex-row md:items-center">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-blue/25 to-accent-violet/25 text-accent-blue">
            <Users size={26} aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-xl font-bold">{leadership.title} – {leadership.org}</h3>
            <p className="mt-3 max-w-3xl leading-relaxed text-slate-400">{leadership.description}</p>
          </div>
        </div>
      </motion.article>
    </section>
  );
}
