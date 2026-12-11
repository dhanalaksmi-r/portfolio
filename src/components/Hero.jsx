import { motion } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { profile, heroFloatingTech } from '../data/portfolio.js';

const badgePositions = [
  'top-[6%] -left-2 sm:left-0',
  'top-[14%] -right-2 sm:right-2',
  'bottom-[20%] -left-2 sm:-left-4',
  'bottom-[8%] right-0 sm:right-4',
];

const codeLines = [
  { t: 'const developer = {', c: 'text-slate-400' },
  { t: "  name: 'Dhanalakshmi',", c: 'text-emerald-300' },
  { t: "  role: 'Aspiring Software Developer',", c: 'text-emerald-300' },
  { t: "  stack: ['React', 'Node.js', 'MongoDB'],", c: 'text-sky-300' },
  { t: "  focus: ['Full Stack', 'Cloud'],", c: 'text-sky-300' },
  { t: "  status: 'building',", c: 'text-violet-300' },
  { t: '};', c: 'text-slate-400' },
];

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20">
      {/* Background: grid, gradient orbs */}
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 h-[28rem] w-[28rem] rounded-full bg-accent-blue/25 blur-[120px]"
        animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-[24rem] w-[24rem] rounded-full bg-accent-violet/25 blur-[120px]"
        animate={{ x: [0, -30, 0], y: [0, -40, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative mx-auto grid w-full max-w-6xl gap-16 px-6 lg:grid-cols-2 lg:items-center">
        {/* Left */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="eyebrow"
          >
            Hello, I'm Dhanalakshmi 👋
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
          >
            Building{' '}
            <span className="bg-gradient-to-r from-accent-blue via-sky-400 to-accent-violet bg-clip-text text-transparent">
              Digital Experiences
            </span>{' '}
            Through Code.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg"
          >
            I'm a Computer Science and Engineering student passionate about Full Stack Development and Cloud Computing. I enjoy building scalable web applications, solving problems, and turning ideas into meaningful digital experiences.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <a href="#projects" className="btn-primary">
              Explore My Work <ArrowRight size={16} />
            </a>
            <a href={profile.resumePath} download className="btn-ghost">
              <Download size={16} /> Download Resume
            </a>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-10 flex items-center gap-3"
            aria-label="Social links"
          >
            {[
              { href: profile.github, label: 'GitHub profile', Icon: Github, external: true },
              { href: profile.linkedin, label: 'LinkedIn profile', Icon: Linkedin, external: true },
              { href: `mailto:${profile.email}`, label: 'Send email', Icon: Mail },
            ].map(({ href, label, Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:-translate-y-0.5 hover:border-accent-blue/60 hover:text-white"
                >
                  <Icon size={18} />
                </a>
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Right: developer panel (no photo) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto aspect-square w-full max-w-md"
          aria-hidden="true"
        >
          <div className="absolute inset-6 rounded-[2rem] bg-gradient-to-br from-accent-blue/30 via-transparent to-accent-violet/30 blur-2xl" />
          <div className="absolute inset-0 rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 shadow-2xl shadow-blue-500/10 backdrop-blur-xl">
            <div className="flex items-center gap-2 border-b border-white/10 pb-4">
              <span className="h-3 w-3 rounded-full bg-red-400/80" />
              <span className="h-3 w-3 rounded-full bg-yellow-300/80" />
              <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
              <span className="ml-3 font-mono text-xs text-slate-500">developer.js</span>
            </div>
            <pre className="mt-6 font-mono text-[13px] leading-7 sm:text-sm">
              {codeLines.map((line, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + i * 0.12 }}
                  className={`block ${line.c}`}
                >
                  {line.t}
                </motion.span>
              ))}
              <span className="inline-block h-4 w-2 animate-pulse bg-accent-blue align-middle" />
            </pre>
            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between font-mono text-xs text-slate-500">
              <span>{'> npm run dev'}</span>
              <span className="text-emerald-400">● ready</span>
            </div>
          </div>

          {heroFloatingTech.map((tech, i) => (
            <motion.div
              key={tech}
              className={`absolute ${badgePositions[i]} rounded-xl border border-white/15 bg-ink/80 px-4 py-2 font-mono text-sm text-white shadow-lg backdrop-blur-md`}
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4 + i * 0.5, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }}
            >
              <span className="mr-2 inline-block h-2 w-2 rounded-full bg-gradient-to-r from-accent-blue to-accent-violet" />
              {tech}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
