import { useState } from 'react';
import { Award, Download, Eye } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION } from '../data/education';
import { CertificateInfo } from '../data/experience';
import { PROFILE } from '../data/profile';
import { EducationTimeline } from '../components/EducationTimeline';
import { CertificateModal } from '../components/CertificateModal';
import { Reveal } from '../components/Reveal';
import { PageMeta } from '../components/PageMeta';

export function EducationPage() {
  const [activeCert, setActiveCert] = useState<CertificateInfo | null>(null);

  return (
    <>
      <PageMeta
        title={`Education — ${PROFILE.name} | ${PROFILE.primaryTitle}`}
        description="Highest completed qualification: Bachelor of Computer Applications (BCA) — Big Data Analytics and Cloud Computing, Yenepoya (Deemed to be University), 2020–2023 — UAE MoFA attested degree."
      />

      <div className="mx-auto max-w-6xl px-6 pt-32 pb-8 lg:px-8">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--accent-magenta-text)]">
            Academic Background
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Education & <span className="accent-gradient-text">Certificates</span>
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
            Highest completed qualification: BCA (Big Data Analytics and Cloud Computing) from
            Yenepoya (Deemed to be University) — UAE MoFA attested degree — along with MCA
            Candidate coursework and internship completion credentials.
          </p>
        </Reveal>

        <div className="mt-14">
          <EducationTimeline items={EDUCATION} />
        </div>

        {/* Certifications & Training Gallery */}
        <section className="mt-20">
          <Reveal>
            <div className="flex items-center gap-2.5">
              <Award className="h-5 w-5 text-[var(--accent-cyan-text)]" />
              <h2 className="font-display text-3xl font-bold tracking-tight">
                Internship Certificates & Training
              </h2>
            </div>
            <p className="mt-2 text-sm text-[var(--ink-secondary)]">
              Click any certificate card to preview full-resolution or download the PDF.
            </p>
          </Reveal>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {CERTIFICATIONS.map((cert, idx) => (
              <Reveal key={cert.id} delay={idx * 0.08}>
                <article className="group surface-card surface-card-hover flex h-full flex-col overflow-hidden rounded-3xl p-4">
                  <button
                    type="button"
                    onClick={() => setActiveCert(cert)}
                    className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] cursor-pointer"
                  >
                    <img
                      src={cert.previewUrl}
                      alt={cert.title}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute inset-0 flex items-center justify-center bg-black/0 text-white opacity-0 transition-all duration-300 group-hover:bg-black/45 group-hover:opacity-100">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0b1020]">
                        <Eye className="h-3.5 w-3.5" />
                        Preview
                      </span>
                    </span>
                  </button>

                  <div className="flex flex-1 flex-col pt-4 px-1">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-magenta-text)]">
                      {cert.issuer}
                    </p>
                    <h3 className="mt-1.5 font-display text-base font-bold leading-snug">
                      {cert.title}
                    </h3>
                    <div className="mt-2 space-y-0.5 font-mono text-[10px] text-[var(--ink-muted)]">
                      {cert.reference && <p>Ref: {cert.reference}</p>}
                      {cert.issuedDate && <p>Issued: {cert.issuedDate}</p>}
                    </div>

                    <div className="mt-auto flex flex-wrap gap-2 pt-5">
                      <button
                        type="button"
                        onClick={() => setActiveCert(cert)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ink-primary)] px-3.5 py-2 text-xs font-semibold text-[var(--bg-canvas)] hover:opacity-90 cursor-pointer"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>View</span>
                      </button>
                      <a
                        href={cert.pdfUrl}
                        download={cert.fileName}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-3.5 py-2 text-xs font-semibold hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan-text)]"
                      >
                        <Download className="h-3.5 w-3.5" />
                        <span>Download</span>
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>
      </div>

      <CertificateModal certificate={activeCert} onClose={() => setActiveCert(null)} />
    </>
  );
}
