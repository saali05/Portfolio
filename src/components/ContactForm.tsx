import { FormEvent, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Mail, MessageCircle, Send } from 'lucide-react';
import { PROFILE } from '../data/profile';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string; // honeypot spam protection
}

const INITIAL: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '',
};

type FormErrors = Partial<Record<'name' | 'email' | 'subject' | 'message', string>>;

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errors.subject = 'Please add a short subject line.';
  }
  if (!values.message.trim() || values.message.trim().length < 15) {
    errors.message = 'Please write at least 15 characters so I can respond usefully.';
  }
  return errors;
}

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(INITIAL);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState<string>('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    // Honeypot check — bots fill hidden fields
    if (values.website.trim() !== '') {
      setStatus('success');
      setFeedback('Thank you for reaching out!');
      setValues(INITIAL);
      return;
    }

    setStatus('submitting');
    setFeedback('');

    const payload = {
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
      website: values.website,
    };

    try {
      // 1. Direct browser submission for Web3Forms (Web3Forms blocks server-side proxies on free plans)
      const clientKey = (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined)?.trim();
      if (clientKey) {
        const w3 = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: clientKey,
            subject: `[Portfolio] ${payload.subject}`,
            from_name: payload.name,
            replyto: payload.email,
            email: payload.email,
            message: payload.message,
            botcheck: payload.website,
          }),
        });
        const w3Text = await w3.text();
        let w3Data: { success?: boolean; message?: string } | null = null;
        try {
          w3Data = JSON.parse(w3Text);
        } catch {
          w3Data = null;
        }
        if (w3.ok && w3Data?.success) {
          setStatus('success');
          setFeedback(
            'Message sent successfully! I will get back to you as soon as possible.'
          );
          setValues(INITIAL);
          return;
        }
        setStatus('error');
        setFeedback(
          w3Data?.message ||
            `Form service returned an error (HTTP ${w3.status}). Please email me directly or message on WhatsApp below.`
        );
        return;
      }

      // 2. Server-side path: Vercel Serverless Function (/api/contact — ideal for Resend API)
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const contentType = res.headers.get('content-type') || '';
      if (res.ok && contentType.includes('application/json')) {
        const data = await res.json();
        if (data.success) {
          setStatus('success');
          setFeedback(
            data.message ||
              'Message sent successfully. I will get back to you as soon as possible.'
          );
          setValues(INITIAL);
          return;
        }
      }

      let errorDetail =
        'The contact endpoint is not configured yet. Please reach me directly via Email or WhatsApp below.';
      if (contentType.includes('application/json')) {
        const data = await res.json().catch(() => null);
        if (data?.error) errorDetail = data.error;
      }
      setStatus('error');
      setFeedback(errorDetail);
    } catch {
      setStatus('error');
      setFeedback(
        'Could not reach the mail server right now. Please email me directly or message me on WhatsApp below.'
      );
    }
  };

  const mailtoFallback = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    values.subject || 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(
    `Hi Muhammad Salim,\n\n${values.message}\n\n— ${values.name} (${values.email})`
  )}`;

  const fieldBase =
    'w-full rounded-2xl border bg-[var(--bg-canvas)] px-4 py-3 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--accent-cyan)]/40';

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="surface-card rounded-3xl p-6 sm:p-8 space-y-5"
    >
      <div>
        <h2 className="font-display text-2xl font-bold tracking-tight">
          Send a Message
        </h2>
        <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
          For backend engineering opportunities, technical discussions, or collaborations.
        </p>
      </div>

      {/* Honeypot (hidden from humans) */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => setValues({ ...values, website: e.target.value })}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-1.5 block text-xs font-semibold">
            Name
          </label>
          <input
            id="contact-name"
            type="text"
            value={values.name}
            onChange={(e) => {
              setValues({ ...values, name: e.target.value });
              if (errors.name) setErrors({ ...errors, name: undefined });
            }}
            placeholder="Your full name"
            className={`${fieldBase} ${
              errors.name ? 'border-[var(--accent-magenta)]' : 'border-[var(--border-subtle)]'
            }`}
          />
          {errors.name && (
            <p className="mt-1.5 text-xs text-[var(--accent-magenta-text)]">{errors.name}</p>
          )}
        </div>

        <div>
          <label htmlFor="contact-email" className="mb-1.5 block text-xs font-semibold">
            Email
          </label>
          <input
            id="contact-email"
            type="email"
            value={values.email}
            onChange={(e) => {
              setValues({ ...values, email: e.target.value });
              if (errors.email) setErrors({ ...errors, email: undefined });
            }}
            placeholder="you@company.com"
            className={`${fieldBase} ${
              errors.email ? 'border-[var(--accent-magenta)]' : 'border-[var(--border-subtle)]'
            }`}
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-[var(--accent-magenta-text)]">{errors.email}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-semibold">
          Subject
        </label>
        <input
          id="contact-subject"
          type="text"
          value={values.subject}
          onChange={(e) => {
            setValues({ ...values, subject: e.target.value });
            if (errors.subject) setErrors({ ...errors, subject: undefined });
          }}
          placeholder="Python Backend Developer opportunity"
          className={`${fieldBase} ${
            errors.subject ? 'border-[var(--accent-magenta)]' : 'border-[var(--border-subtle)]'
          }`}
        />
        {errors.subject && (
          <p className="mt-1.5 text-xs text-[var(--accent-magenta-text)]">{errors.subject}</p>
        )}
      </div>

      <div>
        <label htmlFor="contact-message" className="mb-1.5 block text-xs font-semibold">
          Message
        </label>
        <textarea
          id="contact-message"
          rows={5}
          value={values.message}
          onChange={(e) => {
            setValues({ ...values, message: e.target.value });
            if (errors.message) setErrors({ ...errors, message: undefined });
          }}
          placeholder="Share details about the role, team, or project..."
          className={`${fieldBase} resize-y ${
            errors.message ? 'border-[var(--accent-magenta)]' : 'border-[var(--border-subtle)]'
          }`}
        />
        {errors.message && (
          <p className="mt-1.5 text-xs text-[var(--accent-magenta-text)]">{errors.message}</p>
        )}
      </div>

      {status === 'success' && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-700 dark:text-emerald-300"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      {status === 'error' && (
        <div
          role="alert"
          className="space-y-3 rounded-2xl border border-[var(--accent-magenta)]/30 bg-[var(--accent-magenta-soft)] px-4 py-3.5 text-sm text-[var(--ink-primary)]"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-magenta-text)]" />
            <span className="text-xs leading-relaxed sm:text-sm">{feedback}</span>
          </div>
          <div className="flex flex-wrap gap-2 pl-6">
            <a
              href={mailtoFallback}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold hover:border-[var(--accent-cyan)]"
            >
              <Mail className="h-3.5 w-3.5" />
              Open Email Draft
            </a>
            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold hover:border-[var(--accent-cyan)]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Message on WhatsApp
            </a>
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <p className="text-[11px] text-[var(--ink-muted)]">
          Protected with honeypot spam filtering & server-side validation.
        </p>
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0891b2] via-[#4f46e5] to-[#db1f7c] px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_30px_-14px_rgba(219,31,124,0.55)] transition-all hover:brightness-110 disabled:opacity-60 cursor-pointer"
        >
          {status === 'submitting' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              <span>Send Message</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
