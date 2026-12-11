import { motion } from 'framer-motion';
import { GraduationCap, Sparkles, Trophy } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import { about } from '../data/portfolio.js';

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  show: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.12, duration: 0.5 } }),
};

export default function About() {
  const { education, interests, achievements, paragraph } = about;
  const cards = [
    {
      title: 'Education',
      Icon: GraduationCap,
      body: (
        <>
          <p className="font-semibold text-white">{education.degree}</p>
          <p className="mt-1 text-slate-400">{education.school}</p>
          <p className="mt-3 font-mono text-xs text-slate-500">{education.period} | {education.cgpa}</p>
        </>
      ),
    },
    {
      title: 'Areas of Interest',
      Icon: Sparkles,
      body: (
        <ul className="space-y-2 text-slate-300">
          {interests.map((i) => <li key={i} className="flex gap-2"><span className="text-accent-blue">▹</span>{i}</li>)}
        </ul>
      ),
    },
    {
      title: 'Achievements',
      Icon: Trophy,
      body: (
        <ul className="space-y-2 text-slate-300">
          {achievements.map((a) => <li key={a} className="flex gap-2"><span className="text-accent-violet">▹</span>{a}</li>)}
        </ul>
      ),
    },
  ];

  return (
    <section id="about" className="section">
      <SectionHeading eyebrow="01 — About" title="A Little About Me" />
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="mb-14 max-w-3xl text-lg leading-relaxed text-slate-400"
      >
        {paragraph}
      </motion.p>
      <div className="grid gap-6 md:grid-cols-3">
        {cards.map(({ title, Icon, body }, i) => (
          <motion.article
            key={title}
            custom={i}
            variants={cardVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
            className="card p-7"
          >
            <Icon className="mb-5 text-accent-blue" size={22} aria-hidden="true" />
            <h3 className="mb-4 text-lg font-semibold">{title}</h3>
            {body}
          </motion.article>
        ))}
      </div>
    </section>
  );
}
