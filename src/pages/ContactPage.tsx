import { useState } from 'react';
import {
  Check,
  Copy,
  Eye,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Globe,
  ShieldCheck,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import { ContactForm } from '../components/ContactForm';
import { Reveal } from '../components/Reveal';
import { PageMeta } from '../components/PageMeta';

export function ContactPage() {
  const [revealPhone, setRevealPhone] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // clipboard fallback omitted
    }
  };

  return (
    <>
      <PageMeta
        title={`Contact — ${PROFILE.name}`}
        description={`Contact ${PROFILE.displayName} for Python Backend Developer, Django Developer, and Backend Software Developer opportunities worldwide.`}
      />

      <div className="mx-auto max-w-7xl px-6 pt-32 pb-8 lg:px-8">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--accent-cyan-text)]">
            Get in Touch
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Let&apos;s build something{' '}
            <span className="accent-gradient-text">reliable together</span>.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
            Open to Python Backend Developer, Python Developer, Django Developer, and Backend
            Software Developer roles worldwide. Reach out via the form below, email, or WhatsApp.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Contact Channels */}
          <Reveal className="lg:col-span-5 space-y-4">
            {/* Email */}
            <div className="surface-card surface-card-hover rounded-3xl p-6">
              <div className="flex items-start justify-between gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--accent-cyan-soft)] text-[var(--accent-cyan-text)]">
                  <Mail className="h-5 w-5" />
                </span>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] px-3 py-1 text-[11px] font-semibold text-[var(--ink-secondary)] hover:border-[var(--accent-cyan)] hover:text-[var(--ink-primary)] cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-500" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      Copy
                    </>
                  )}
                </button>
              </div>
              <p className="mt-4 font-mono text-[10px] uppercase tracking-widest text-[var(--ink-muted)]">
                Email
              </p>
              <a
                href={`mailto:${PROFILE.email}`}
                className="mt-1 block break-all font-display text-lg font-bold text-[var(--ink-primary)] hover:text-[var(--accent-cyan-text)] transition-colors"
              >
                {PROFILE.email}
              </a>
            </div>

            {/* WhatsApp (spam-safe click-to-reveal + direct WhatsApp button) */}
            <div className="surface-card surface-card-hover rounded-3xl p-6">
              <div className="flex items-start justify-between gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--accent-magenta-soft)] text-[var(--accent-magenta-text)]">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-[10px] text-[var(--ink-muted)]">
                  <ShieldCheck className="h-3 w-3 text-[var(--accent-cyan-text)]" />
                  Spam-protected
                </span>
              </div>
              <p className="mt-4 font-mono text-[10px] uppercase tracking-widest text-[var(--ink-muted)]">
                WhatsApp
              </p>
              {revealPhone ? (
                <p className="mt-1 font-display text-lg font-bold text-[var(--ink-primary)]">
                  {PROFILE.whatsappDisplay}
                </p>
              ) : (
                <button
                  type="button"
                  onClick={() => setRevealPhone(true)}
                  className="mt-1.5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-magenta-text)] hover:underline cursor-pointer"
                >
                  <Eye className="h-4 w-4" />
                  <span>Click to reveal WhatsApp number</span>
                </button>
              )}
              <div className="mt-4">
                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--ink-primary)] px-4 py-2 text-xs font-semibold text-[var(--bg-canvas)] transition-opacity hover:opacity-90"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Social Profiles */}
            <div className="surface-card rounded-3xl p-6 space-y-3">
              <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--ink-muted)]">
                Profiles & Availability
              </p>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70 px-4 py-3 text-sm font-semibold transition-colors hover:border-[var(--accent-cyan)]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Linkedin className="h-4 w-4 text-[var(--accent-cyan-text)]" />
                  LinkedIn
                </span>
                <span className="font-mono text-xs text-[var(--ink-muted)]">
                  /in/{PROFILE.linkedinHandle}
                </span>
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70 px-4 py-3 text-sm font-semibold transition-colors hover:border-[var(--accent-cyan)]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Github className="h-4 w-4 text-[var(--accent-magenta-text)]" />
                  GitHub
                </span>
                <span className="font-mono text-xs text-[var(--ink-muted)]">
                  @{PROFILE.githubHandle}
                </span>
              </a>
              <div className="flex items-center gap-2.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 px-4 py-3 text-xs text-[var(--ink-secondary)]">
                <Globe className="h-4 w-4 shrink-0 text-[var(--accent-cyan-text)]" />
                <span>{PROFILE.availabilityNote}</span>
              </div>
            </div>
          </Reveal>

          {/* Working Contact Form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </>
  );
}
