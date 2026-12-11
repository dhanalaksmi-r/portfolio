import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import { certifications } from '../data/portfolio.js';

export default function Certifications() {
  return (
    <section id="certifications" className="section">
      <SectionHeading eyebrow="05 — Learning" title="Certifications & Learning" />
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((c, i) => (
          <motion.li
            key={c.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ delay: (i % 3) * 0.1, duration: 0.5 }}
            className="card flex gap-4 p-6"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-violet/15 text-accent-violet">
              <Award size={22} aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-semibold leading-snug">{c.title}</h3>
              <p className="mt-1.5 font-mono text-xs text-slate-500">{c.issuer}</p>
            </div>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
