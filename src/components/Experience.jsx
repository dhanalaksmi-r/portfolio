import { motion } from 'framer-motion';
import { Briefcase, MapPin, CalendarDays } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import { experience } from '../data/portfolio.js';

export default function Experience() {
  return (
    <section id="experience" className="section">
      <SectionHeading eyebrow="04 — Experience" title="Where I've Worked" />
      <div className="relative pl-8 md:pl-12">
        {/* Animated timeline line */}
        <motion.div
          aria-hidden="true"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="absolute left-2 top-2 bottom-2 w-px origin-top bg-gradient-to-b from-accent-blue via-accent-violet to-transparent md:left-4"
        />
        <motion.article
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <span aria-hidden="true" className="absolute -left-[26px] top-2 h-4 w-4 rounded-full border-2 border-accent-blue bg-ink shadow-[0_0_16px_rgba(59,130,246,0.7)] md:-left-[38px]" />
          <div className="card p-7 md:p-9">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold">{experience.company}</h3>
                <p className="mt-1 flex items-center gap-2 text-accent-blue">
                  <Briefcase size={16} aria-hidden="true" /> {experience.role}
                </p>
              </div>
              <div className="flex flex-col gap-2 text-sm text-slate-400 sm:items-end">
                <span className="flex items-center gap-2"><CalendarDays size={14} aria-hidden="true" />{experience.duration}</span>
                <span className="flex items-center gap-2"><MapPin size={14} aria-hidden="true" />{experience.location}</span>
              </div>
            </div>
            <p className="mt-6 leading-relaxed text-slate-300">{experience.description}</p>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
