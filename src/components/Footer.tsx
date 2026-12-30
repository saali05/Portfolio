import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { SocialLinks } from './SocialLinks';

const FOOTER_LINKS = [
  { label: 'About', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Experience', to: '/experience' },
  { label: 'Education', to: '/education' },
  { label: 'Skills', to: '/skills' },
  { label: 'Resume', to: '/resume' },
  { label: 'Contact', to: '/contact' },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/70">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent-cyan-text)]">
              {PROFILE.primaryTitle}
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-3xl">
              {PROFILE.name}
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--ink-secondary)]">
              {PROFILE.tagline}
            </p>
            <div className="mt-6">
              <SocialLinks />
            </div>
          </div>

          <div className="lg:col-span-4">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">
              Navigation
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-2.5 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">
              Get in touch
            </h3>
            <div className="mt-4 flex flex-col gap-3 text-sm">
              <a
                href={`mailto:${PROFILE.email}`}
                className="group inline-flex items-center gap-1.5 font-medium text-[var(--ink-primary)] hover:text-[var(--accent-cyan-text)] transition-colors break-all"
              >
                <span>{PROFILE.email}</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href={PROFILE.phoneHref}
                className="group inline-flex items-center gap-1.5 font-medium text-[var(--ink-secondary)] hover:text-[var(--accent-cyan-text)] transition-colors"
              >
                <span>Phone: {PROFILE.whatsappDisplay}</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 font-medium text-[var(--ink-secondary)] hover:text-[var(--accent-magenta-text)] transition-colors"
              >
                <span>WhatsApp: {PROFILE.whatsappDisplay}</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <p className="pt-1 text-xs text-[var(--ink-muted)]">
                {PROFILE.availabilityNote}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--ink-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {PROFILE.name}. Built with React, TypeScript & Tailwind CSS.</p>
          <p className="font-mono text-[11px]">
            Django · FastAPI · REST APIs · PostgreSQL · RAG
          </p>
        </div>
      </div>
    </footer>
  );
}
