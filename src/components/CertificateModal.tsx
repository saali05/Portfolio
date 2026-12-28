import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, ExternalLink, X, Award } from 'lucide-react';
import { CertificateInfo } from '../data/experience';

interface CertificateModalProps {
  certificate: CertificateInfo | null;
  onClose: () => void;
}

export function CertificateModal({ certificate, onClose }: CertificateModalProps) {
  useEffect(() => {
    if (!certificate) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [certificate, onClose]);

  return (
    <AnimatePresence>
      {certificate && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#060811]/75 p-4 backdrop-blur-sm sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] px-6 py-4">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-cyan-soft)] text-[var(--accent-cyan-text)]">
                  <Award className="h-4 w-4" />
                </span>
                <div>
                  <h3
                    id="certificate-modal-title"
                    className="font-display text-base font-bold leading-snug sm:text-lg"
                  >
                    {certificate.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                    {certificate.issuer}
                    {certificate.reference ? ` · Ref: ${certificate.reference}` : ''}
                    {certificate.issuedDate ? ` · Issued ${certificate.issuedDate}` : ''}
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                aria-label="Close certificate preview"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-magenta)] hover:text-[var(--ink-primary)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Preview */}
            <div className="flex-1 overflow-auto bg-[var(--bg-elevated)] p-4 sm:p-6">
              <div className="mx-auto overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-white shadow-md">
                <img
                  src={certificate.previewUrl}
                  alt={certificate.title}
                  className="mx-auto h-auto w-full object-contain"
                />
              </div>
            </div>

            {/* Footer actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] px-6 py-4">
              <a
                href={certificate.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Open original PDF</span>
              </a>
              <a
                href={certificate.pdfUrl}
                download={certificate.fileName}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--ink-primary)] px-5 py-2.5 text-xs font-semibold text-[var(--bg-canvas)] transition-opacity hover:opacity-90"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download PDF</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
