import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Zap } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import { projects } from '../data/portfolio.js';

// Distinct visual treatment per project: a flow-graph preview and a dashboard preview.
const themes = {
  flow: {
    glow: 'from-cyan-500/25 via-blue-600/10 to-transparent',
    accent: 'text-cyan-300 border-cyan-400/30 bg-cyan-400/10',
  },
  dashboard: {
    glow: 'from-violet-500/25 via-fuchsia-600/10 to-transparent',
    accent: 'text-violet-300 border-violet-400/30 bg-violet-400/10',
  },
};

function FlowPreview() {
  return (
    <svg viewBox="0 0 320 160" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="flowLine" x1="0" x2="1">
          <stop offset="0%" stopColor="#22d3ee" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>
      </defs>
      <path d="M50 80 C 110 80, 110 40, 160 40 S 220 120, 270 120" fill="none" stroke="url(#flowLine)" strokeWidth="2" strokeDasharray="6 6" />
      {[[50, 80], [160, 40], [270, 120]].map(([x, y]) => (
        <g key={x}>
          <rect x={x - 28} y={y - 14} width="56" height="28" rx="8" fill="#0b1020" stroke="#22d3ee" strokeOpacity="0.5" />
          <circle cx={x - 18} cy={y} r="3" fill="#22d3ee" />
        </g>
      ))}
    </svg>
  );
}

function DashboardPreview() {
  const bars = [40, 70, 55, 85, 60, 95, 75];
  return (
    <div className="flex h-full w-full flex-col justify-between gap-3">
      <div className="flex gap-2">
        {['Open', 'In progress', 'Resolved'].map((label, i) => (
          <div key={label} className="flex-1 rounded-lg border border-white/10 bg-ink/60 p-2">
            <p className="font-mono text-[10px] text-slate-500">{label}</p>
            <p className="text-lg font-semibold text-white">{[12, 7, 31][i]}</p>
          </div>
        ))}
      </div>
      <div className="flex flex-1 items-end gap-2 rounded-lg border border-white/10 bg-ink/60 p-3">
        {bars.map((h, i) => (
          <div key={i} className="flex-1 rounded-t bg-gradient-to-t from-violet-600 to-fuchsia-400/80" style={{ height: `${h}%` }} />
        ))}
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section">
      <SectionHeading eyebrow="03 — Projects" title="Things I've Built" />
      <div className="grid gap-8 lg:grid-cols-2">
        {projects.map((p, i) => {
          const theme = themes[p.visual];
          return (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="card group flex flex-col overflow-hidden p-0"
            >
              <div className={`relative h-56 overflow-hidden border-b border-white/10 bg-gradient-to-br ${theme.glow} p-6`}>
                <div className="absolute inset-0 grid-bg opacity-60" aria-hidden="true" />
                <div className="relative h-full transition duration-500 group-hover:scale-[1.02]">
                  {p.visual === 'flow' ? <FlowPreview /> : <DashboardPreview />}
                </div>
              </div>

              <div className="flex flex-1 flex-col p-7">
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className={`rounded-full border px-3 py-1 font-mono ${theme.accent}`}>{p.category}</span>
                  <span className="font-mono text-slate-500">{p.duration}</span>
                </div>

                <h3 className="mt-4 text-2xl font-bold tracking-tight">{p.name}</h3>
                <p className="mt-3 leading-relaxed text-slate-400">{p.description}</p>

                <ul className="mt-5 grid gap-2 text-sm text-slate-300 sm:grid-cols-2">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-blue" />
                      {f}
                    </li>
                  ))}
                </ul>

                {p.highlight && (
                  <p className="mt-5 flex items-center gap-2 rounded-xl border border-emerald-400/20 bg-emerald-400/5 px-4 py-3 text-sm font-medium text-emerald-300">
                    <Zap size={16} aria-hidden="true" /> {p.highlight}
                  </p>
                )}

                <ul className="mt-6 flex flex-wrap gap-2">
                  {p.tech.map((t) => <li key={t} className="chip">{t}</li>)}
                </ul>

                {(p.github || p.demo) && (
                  <div className="mt-auto flex flex-wrap gap-3 pt-7">
                    {p.github && (
                      <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn-ghost !px-4 !py-2 text-xs">
                        <Github size={15} /> GitHub
                      </a>
                    )}
                    {p.demo && (
                      <a href={p.demo} target="_blank" rel="noopener noreferrer" className="btn-primary !px-4 !py-2 text-xs">
                        Live Demo <ArrowUpRight size={15} />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
