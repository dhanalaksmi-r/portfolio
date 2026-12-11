import { Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/portfolio.js';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 py-10 md:flex-row">
        <div className="text-center md:text-left">
          <p className="font-semibold">{profile.name}.</p>
          <p className="mt-1 text-sm text-slate-500">Designed & Built with passion and code.</p>
        </div>
        <ul className="flex items-center gap-3" aria-label="Footer links">
          <li><a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-slate-400 transition hover:text-white"><Github size={17} /></a></li>
          <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-slate-400 transition hover:text-white"><Linkedin size={17} /></a></li>
          <li><a href={`mailto:${profile.email}`} aria-label="Email" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-slate-400 transition hover:text-white"><Mail size={17} /></a></li>
        </ul>
        <p className="text-sm text-slate-600">© {year} {profile.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
