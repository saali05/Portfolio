import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost' | 'accent';

interface ActionButtonProps {
  children: ReactNode;
  to?: string;
  href?: string;
  download?: string | boolean;
  onClick?: () => void;
  variant?: Variant;
  size?: 'sm' | 'md' | 'lg';
  showArrow?: boolean;
  external?: boolean;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-[var(--ink-primary)] text-[var(--bg-canvas)] hover:opacity-92 shadow-sm',
  secondary:
    'bg-[var(--bg-surface)] text-[var(--ink-primary)] border border-[var(--border-strong)] hover:border-[var(--accent-cyan)]',
  accent:
    'text-white bg-gradient-to-r from-[#0891b2] via-[#4f46e5] to-[#db1f7c] hover:brightness-110 shadow-[0_14px_34px_-14px_rgba(219,31,124,0.55)]',
  ghost:
    'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-elevated)]',
};

const sizeClasses = {
  sm: 'text-xs px-3.5 py-2 gap-2',
  md: 'text-sm px-5 py-2.5 gap-2.5',
  lg: 'text-sm sm:text-[15px] px-6 py-3.5 gap-3',
};

export function ActionButton({
  children,
  to,
  href,
  download,
  onClick,
  variant = 'primary',
  size = 'md',
  showArrow = false,
  external = false,
  className = '',
  type = 'button',
  disabled = false,
}: ActionButtonProps) {
  const base = `group inline-flex items-center justify-center rounded-full font-semibold tracking-tight transition-all duration-300 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  const inner = (
    <>
      <span>{children}</span>
      {showArrow && (
        <span
          className={`inline-flex items-center justify-center rounded-full transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
            size === 'sm' ? 'h-5 w-5' : 'h-6 w-6'
          } ${
            variant === 'primary'
              ? 'bg-[var(--bg-canvas)]/15'
              : variant === 'accent'
                ? 'bg-white/20'
                : 'bg-[var(--bg-elevated)]'
          }`}
        >
          <ArrowUpRight className={size === 'sm' ? 'h-3 w-3' : 'h-3.5 w-3.5'} />
        </span>
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={base}>
        {inner}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        download={download}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={base}
      >
        {inner}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={base}>
      {inner}
    </button>
  );
}
