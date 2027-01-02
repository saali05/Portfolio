import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight, FileDown, MessageSquare, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { EXPERIENCES } from '../data/experience';
import { CORE_HIGHLIGHTS } from '../data/skills';
import { ActionButton } from '../components/Button';
import { SocialLinks } from '../components/SocialLinks';
import { ProjectCard } from '../components/ProjectCard';
import { Reveal } from '../components/Reveal';
import { PageMeta } from '../components/PageMeta';

export function HomePage() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);

  const featuredWide = PROJECTS.slice(0, 2); // WAC AI Assistant & Hospital AI Platform
  const featuredGrid = [PROJECTS[2], PROJECTS[4]]; // MedAI & Advanced Inventory OMS

  return (
    <>
      <PageMeta
        title={`${PROFILE.name} — ${PROFILE.primaryTitle}`}
        description={PROFILE.summaryCombined}
      />

      {/* FULL-BLEED CINEMATIC HERO */}
      <section
        ref={heroRef}
        className="relative flex min-h-[92vh] items-center overflow-hidden pt-24 pb-16 sm:pt-28"
      >
        {/* Spider-Gwen Full-Bleed Background Visual with Seamless Editorial Mask */}
        <motion.div
          style={{ y: imageY, scale: imageScale }}
          className="pointer-events-none absolute inset-0 z-0"
        >
          <img
            src={PROFILE.heroImage}
            alt="Stylized white, cyan, and magenta hooded character artwork setting the portfolio theme"
            className="h-full w-full object-cover object-[72%_20%] opacity-90 transition-opacity duration-500 dark:opacity-45 sm:object-[68%_18%]"
          />
          {/* Light mode silk-pearl editorial gradient mask */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#f5f6fa] via-[#f5f6fa]/92 to-[#f5f6fa]/18 dark:from-[#080b14] dark:via-[#080b14]/88 dark:to-[#080b14]/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#f5f6fa] via-transparent to-[#f5f6fa]/45 dark:from-[#080b14] dark:via-transparent dark:to-[#080b14]/55" />
          {/* Ambient theme glow orbs */}
          <div
            className="absolute -left-24 top-20 h-96 w-96 rounded-full blur-[110px]"
            style={{ background: 'var(--hero-glow-cyan)' }}
          />
          <div
            className="absolute right-[12%] bottom-10 h-80 w-80 rounded-full blur-[110px]"
            style={{ background: 'var(--hero-glow-magenta)' }}
          />
        </motion.div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl lg:max-w-[74%]">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)]/85 px-4 py-1.5 text-xs font-semibold backdrop-blur-md"
            >
              <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--accent-cyan)] shadow-[0_0_10px_var(--accent-cyan)]" />
              <span className="text-[var(--ink-primary)]">{PROFILE.primaryTitle}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 font-display font-bold leading-[1.06] tracking-tight"
            >
              <span className="block whitespace-nowrap text-[clamp(1.38rem,4.45vw,3.65rem)]">
                {PROFILE.name}
              </span>
              <span className="mt-2 block text-[clamp(1.1rem,2.3vw,1.95rem)] font-semibold tracking-tight accent-gradient-text">
                Django · FastAPI · REST APIs & AI Systems
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[var(--ink-secondary)] sm:text-[17px]"
            >
              {PROFILE.heroIntro}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 max-w-xl text-xs font-semibold text-[var(--accent-magenta-text)] sm:text-sm"
            >
              {PROFILE.availabilityNote}
            </motion.p>

            {/* Target Role Chips */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 flex flex-wrap gap-2"
            >
              {PROFILE.targetRoles.map((role) => (
                <span
                  key={role}
                  className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 px-3 py-1 font-mono text-[11px] font-medium text-[var(--ink-secondary)] backdrop-blur-sm"
                >
                  {role}
                </span>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <ActionButton to="/projects" variant="accent" size="lg" showArrow>
                View My Projects
              </ActionButton>
              <ActionButton
                href={PROFILE.resumePath}
                download={PROFILE.resumeFileName}
                variant="primary"
                size="lg"
              >
                <span className="inline-flex items-center gap-2">
                  <FileDown className="h-4 w-4" />
                  Download Resume
                </span>
              </ActionButton>
              <ActionButton to="/contact" variant="secondary" size="lg">
                <span className="inline-flex items-center gap-2">
                  <MessageSquare className="h-4 w-4" />
                  Contact Me
                </span>
              </ActionButton>
            </motion.div>

            {/* Social Row */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <SocialLinks variant="icon" />
              <span className="text-xs text-[var(--ink-muted)]">
                github.com/{PROFILE.githubHandle} · in/{PROFILE.linkedinHandle}
              </span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* TECHNOLOGY HIGHLIGHTS STRIP */}
      <section className="border-y border-[var(--border-subtle)] bg-[var(--bg-surface)]/75 py-8">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="shrink-0">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent-cyan-text)]">
                Technology Highlights
              </p>
              <p className="mt-1 text-xs text-[var(--ink-muted)]">
                Honest, repo-backed backend & AI stack
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {CORE_HIGHLIGHTS.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-1.5 font-mono text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-cyan)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="mx-auto max-w-7xl px-6 pt-20 lg:px-8">
        <Reveal>
          <div className="surface-card rounded-3xl p-6 sm:p-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--accent-cyan-text)]">
              Introduction
            </p>
            <div className="mt-5 grid gap-5 lg:grid-cols-3">
              {PROFILE.aboutStory.map((para) => (
                <p
                  key={para}
                  className="text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-[15px]"
                >
                  {para}
                </p>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-24">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--accent-magenta-text)]">
                Selected Work
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.75rem]">
                Featured Backend & AI Projects
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                Real architectures backed by public GitHub repositories — built solo with
                AI-assisted development tools, documented transparently without fake metrics.
              </p>
            </div>
            <ActionButton to="/projects" variant="secondary" showArrow>
              Explore All 6 Projects
            </ActionButton>
          </div>
        </Reveal>

        {/* Two flagship wide editorial cards */}
        <div className="mt-12 space-y-6">
          {featuredWide.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.08}>
              <ProjectCard project={project} featuredLayout />
            </Reveal>
          ))}
        </div>

        {/* Two core 2-column cards */}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {featuredGrid.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.08}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* BRIEF EXPERIENCE SECTION */}
      <section className="relative border-y border-[var(--border-subtle)] bg-[var(--bg-surface)]/55 py-20 lg:py-24">
        <div className="pointer-events-none absolute inset-0 subtle-grid opacity-50" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--accent-cyan-text)]">
                  Practical Exposure
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                  Internships & Guided Training
                </h2>
              </div>
              <ActionButton to="/experience" variant="secondary" showArrow>
                Full Experience Timeline
              </ActionButton>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {EXPERIENCES.map((exp, idx) => (
              <Reveal key={exp.id} delay={idx * 0.08}>
                <div className="surface-card surface-card-hover flex h-full flex-col rounded-3xl p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[var(--accent-cyan-soft)] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-cyan-text)]">
                      {exp.duration}
                    </span>
                    <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold tracking-tight">
                    {exp.role}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[var(--accent-magenta-text)]">
                    {exp.organization}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-[var(--ink-muted)]">
                    {exp.period}
                  </p>

                  <p className="mt-4 flex-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {exp.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--border-subtle)] pt-4">
                    {exp.technologies.slice(0, 4).map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-[var(--bg-elevated)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--ink-secondary)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING CTA BANNER */}
      <section className="mx-auto max-w-7xl px-6 pt-20 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-[var(--border-strong)] bg-gradient-to-br from-[#0b1020] via-[#12182d] to-[#1e1028] p-8 text-white sm:p-12 lg:p-16">
            <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#22e5f5]/20 blur-[90px]" />
            <div className="pointer-events-none absolute -bottom-24 left-12 h-80 w-80 rounded-full bg-[#f43f94]/20 blur-[90px]" />

            <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 font-mono text-[11px] uppercase tracking-wider text-cyan-200">
                  <Sparkles className="h-3.5 w-3.5" />
                  Open to Junior Backend Roles
                </span>
                <h2 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                  Looking for a{' '}
                  <span className="bg-gradient-to-r from-[#22e5f5] to-[#f43f94] bg-clip-text text-transparent">
                    Junior Python Backend Developer
                  </span>
                  ?
                </h2>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
                  {PROFILE.availabilityNote}. Review my Resume, explore repository architectures,
                  or reach out directly via email, phone, or WhatsApp.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-[#0b1020] transition-transform hover:scale-[1.02]"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  to="/resume"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                >
                  <span>View Resume</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
