import { useState } from 'react';
import { motion } from 'framer-motion';
import { Info } from 'lucide-react';
import {
  SKILL_CATEGORIES,
  SkillTier,
  TIER_DESCRIPTIONS,
  TIER_ORDER,
} from '../data/skills';
import { PROFILE } from '../data/profile';
import { SkillCard } from '../components/SkillCard';
import { Reveal } from '../components/Reveal';
import { PageMeta } from '../components/PageMeta';

export function SkillsPage() {
  const [activeTier, setActiveTier] = useState<SkillTier | 'All'>('All');

  const filters: (SkillTier | 'All')[] = ['All', ...TIER_ORDER];

  return (
    <>
      <PageMeta
        title={`Skills — ${PROFILE.name}`}
        description="Categorized technical skills dashboard covering Python, Django, DRF, FastAPI, PostgreSQL, MongoDB, JWT/RBAC, RAG/LLM, NLP, AWS basics, and tools currently being learned."
      />

      <div className="mx-auto max-w-7xl px-6 pt-32 pb-8 lg:px-8">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--accent-cyan-text)]">
            Technical Dashboard
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Skills & <span className="accent-gradient-text">Capabilities</span>
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
            Organized across 8 core engineering categories with honest proficiency tiers
            instead of arbitrary percentages.
          </p>
        </Reveal>

        {/* Tier Legend */}
        <Reveal delay={0.06} className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {TIER_ORDER.map((tier) => (
            <div
              key={tier}
              className="surface-card rounded-2xl p-4"
            >
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-cyan-text)]">
                {tier}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                {TIER_DESCRIPTIONS[tier]}
              </p>
            </div>
          ))}
        </Reveal>

        {/* Interactive Tier Filter */}
        <div className="mt-10 flex flex-wrap items-center gap-2">
          {filters.map((tier) => {
            const active = activeTier === tier;
            return (
              <button
                key={tier}
                type="button"
                onClick={() => setActiveTier(tier)}
                className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'text-[var(--bg-canvas)]'
                    : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="skill-tier-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-[var(--ink-primary)]"
                  />
                )}
                {tier}
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => (
            <Reveal key={category.id} delay={(idx % 3) * 0.05}>
              <SkillCard category={category} activeTier={activeTier} />
            </Reveal>
          ))}
        </div>

        {/* Honesty note for Docker / Celery / Redis */}
        <Reveal className="mt-12">
          <div className="flex items-start gap-3 rounded-3xl border border-[var(--accent-magenta)]/25 bg-[var(--accent-magenta-soft)] p-6">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-magenta-text)]" />
            <div>
              <h2 className="font-display text-base font-bold">
                Note on &ldquo;Currently Exploring&rdquo; Tools
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                While tools like <strong>Docker</strong>, <strong>Celery</strong>, and{' '}
                <strong>Redis</strong> appear in repository setup files, I am currently still
                learning them and do not claim hands-on proficiency yet.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </>
  );
}
