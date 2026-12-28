import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Moon, Sun, X, FileDown } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { PROFILE } from '../data/profile';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/experience', label: 'Experience' },
  { to: '/education', label: 'Education' },
  { to: '/skills', label: 'Skills' },
  { to: '/resume', label: 'Resume' },
  { to: '/contact', label: 'Contact' },
];

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isRouteActive = (to: string) => {
    if (to === '/') return location.pathname === '/';
    return location.pathname === to || location.pathname.startsWith(`${to}/`);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3.5 sm:px-6">
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-full px-3.5 py-2 transition-all duration-300 sm:px-5 ${
          scrolled
            ? 'glass-nav'
            : 'bg-[var(--bg-surface)]/65 backdrop-blur-md border border-[var(--border-subtle)]'
        }`}
      >
        {/* Brand */}
        <Link
          to="/"
          className="group flex items-center gap-2.5 pl-1 pr-2 text-sm font-bold tracking-tight"
        >
          <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-[var(--ink-primary)] text-[var(--bg-canvas)] font-display text-xs font-bold">
            MS
            <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-[var(--accent-cyan)] ring-2 ring-[var(--bg-surface)]" />
            <span className="absolute -bottom-0.5 -left-0.5 h-2 w-2 rounded-full bg-[var(--accent-magenta)] ring-2 ring-[var(--bg-surface)]" />
          </span>
          <span className="font-display text-[13px] tracking-wider uppercase hidden sm:inline">
            {PROFILE.shortBrand}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-0.5">
          {NAV_ITEMS.map((item) => {
            const active = isRouteActive(item.to);
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={`relative rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-200 ${
                  active
                    ? 'text-[var(--ink-primary)]'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="active-nav-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 -z-10 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)]"
                  />
                )}
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-cyan)] hover:text-[var(--ink-primary)] cursor-pointer"
          >
            {theme === 'light' ? (
              <Moon className="h-4 w-4" />
            ) : (
              <Sun className="h-4 w-4 text-[#22E5F5]" />
            )}
          </button>

          <a
            href={PROFILE.resumePath}
            download={PROFILE.resumeFileName}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[var(--ink-primary)] px-4 py-2 text-xs font-semibold text-[var(--bg-canvas)] transition-opacity hover:opacity-90"
          >
            <FileDown className="h-3.5 w-3.5" />
            <span>CV</span>
          </a>

          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={open}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-primary)] lg:hidden cursor-pointer"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Mobile navigation"
            className="glass-nav mx-auto mt-2.5 max-w-7xl rounded-3xl p-4 lg:hidden"
          >
            <div className="grid grid-cols-2 gap-1.5">
              {NAV_ITEMS.map((item) => {
                const active = isRouteActive(item.to);
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={`rounded-2xl px-4 py-3 text-sm font-medium transition-colors ${
                      active
                        ? 'bg-[var(--ink-primary)] text-[var(--bg-canvas)]'
                        : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {item.label}
                  </NavLink>
                );
              })}
            </div>
            <div className="mt-3 border-t border-[var(--border-subtle)] pt-3">
              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFileName}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0891b2] via-[#4f46e5] to-[#db1f7c] px-4 py-3 text-sm font-semibold text-white"
              >
                <FileDown className="h-4 w-4" />
                <span>Download Resume PDF</span>
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
