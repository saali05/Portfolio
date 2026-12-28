import {
  Cloud,
  Code2,
  Database,
  Layout,
  Server,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { SkillCategory, SkillTier } from '../data/skills';

const ICON_MAP = {
  code: Code2,
  server: Server,
  database: Database,
  shield: ShieldCheck,
  sparkles: Sparkles,
  cloud: Cloud,
  wrench: Wrench,
  layout: Layout,
};

const TIER_STYLES: Record<SkillTier, string> = {
  'Core Focus':
    'bg-[var(--ink-primary)] text-[var(--bg-canvas)] border-transparent',
  'Hands-On':
    'bg-[var(--accent-cyan-soft)] text-[var(--accent-cyan-text)] border-[var(--accent-cyan)]/30',
  Familiar:
    'bg-[var(--bg-elevated)] text-[var(--ink-secondary)] border-[var(--border-subtle)]',
  'Currently Exploring':
    'bg-[var(--accent-magenta-soft)] text-[var(--accent-magenta-text)] border-[var(--accent-magenta)]/30 border-dashed',
};

interface SkillCardProps {
  category: SkillCategory;
  activeTier?: SkillTier | 'All';
}

export function SkillCard({ category, activeTier = 'All' }: SkillCardProps) {
  const Icon = ICON_MAP[category.iconKey];
  const visibleSkills =
    activeTier === 'All'
      ? category.skills
      : category.skills.filter((s) => s.tier === activeTier);

  if (visibleSkills.length === 0) return null;

  return (
    <div className="surface-card surface-card-hover flex h-full flex-col rounded-3xl p-6">
      <div className="flex items-start justify-between gap-3">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--accent-cyan-soft)] text-[var(--accent-cyan-text)]">
          <Icon className="h-5 w-5" />
        </span>
        <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--ink-muted)]">
          {visibleSkills.length} {visibleSkills.length === 1 ? 'skill' : 'skills'}
        </span>
      </div>

      <h3 className="mt-4 font-display text-lg font-bold tracking-tight">
        {category.title}
      </h3>
      <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
        {category.description}
      </p>

      <div className="mt-5 flex flex-col gap-2.5">
        {visibleSkills.map((skill) => (
          <div
            key={skill.name}
            className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70 px-3.5 py-2.5"
          >
            <div>
              <p className="text-sm font-semibold text-[var(--ink-primary)]">
                {skill.name}
              </p>
              {skill.context && (
                <p className="text-[11px] text-[var(--ink-muted)]">
                  {skill.context}
                </p>
              )}
            </div>
            <span
              className={`shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold ${TIER_STYLES[skill.tier]}`}
            >
              {skill.tier}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
