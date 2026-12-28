import { Github, Linkedin, Mail, MessageCircle } from 'lucide-react';
import { PROFILE } from '../data/profile';

interface SocialLinksProps {
  variant?: 'icon' | 'pill';
  includeContact?: boolean;
  className?: string;
}

export function SocialLinks({
  variant = 'icon',
  includeContact = true,
  className = '',
}: SocialLinksProps) {
  const items = [
    {
      label: 'GitHub',
      href: PROFILE.githubUrl,
      icon: Github,
      external: true,
    },
    {
      label: 'LinkedIn',
      href: PROFILE.linkedinUrl,
      icon: Linkedin,
      external: true,
    },
    ...(includeContact
      ? [
          {
            label: 'WhatsApp',
            href: PROFILE.whatsappUrl,
            icon: MessageCircle,
            external: true,
          },
          {
            label: 'Email',
            href: `mailto:${PROFILE.email}`,
            icon: Mail,
            external: false,
          },
        ]
      : []),
  ];

  return (
    <div className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      {items.map(({ label, href, icon: Icon, external }) =>
        variant === 'pill' ? (
          <a
            key={label}
            href={href}
            target={external ? '_blank' : undefined}
            rel={external ? 'noopener noreferrer' : undefined}
            aria-label={label}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] transition-all duration-200 hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan-text)]"
          >
            <Icon className="h-3.5 w-3.5" />
            <span>{label}</span>
          </a>
        ) : (
          <a
            key={label}
            href={href}
            target={external ? '_blank' : undefined}
            rel={external ? 'noopener noreferrer' : undefined}
            aria-label={label}
            title={label}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan-text)]"
          >
            <Icon className="h-4 w-4" />
          </a>
        )
      )}
    </div>
  );
}
