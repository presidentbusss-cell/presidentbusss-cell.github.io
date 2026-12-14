import { useState } from 'react';
import { AnimatePresence, domAnimation, LazyMotion, m } from 'motion/react';
import type { Locale, PortfolioContent } from '@/data/portfolio';

interface CredentialsSectionProps {
  locale: Locale;
  credentials: PortfolioContent['credentials'];
}

type TabKey = 'certs' | 'education' | 'skills';
const EASE = [0.16, 1, 0.3, 1] as const;

export default function CredentialsSection({
  locale,
  credentials,
}: CredentialsSectionProps) {
  const [activeTab, setActiveTab] = useState<TabKey>('certs');

  return (
    <LazyMotion features={domAnimation}>
      <section
        id="credentials"
        className="scroll-mt-12 border-t border-[var(--ea-hairline)] bg-[var(--ea-paper)]/70 py-24 sm:py-32"
      >
        <div className="editorial-wrap">
          <div className="flex flex-col justify-between gap-8 border-b border-[var(--ea-hairline)] pb-10 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <h2 className="editorial-heading m-0 text-[var(--ea-ink)]">
                {credentials.heading}
              </h2>
              <p className="mt-4 mb-0 max-w-[64ch] text-[1.0625rem] font-normal text-[var(--ea-muted)]">
                {credentials.intro}
              </p>
            </div>

            <div
              className="inline-flex shrink-0 flex-wrap items-center gap-1 self-start rounded-full border border-[var(--ea-hairline)] bg-[var(--ea-sheet)] p-1 lg:self-auto"
              role="tablist"
              aria-label={credentials.heading}
            >
              {(['certs', 'education', 'skills'] as TabKey[]).map((key) => {
                const active = activeTab === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(key)}
                    className={`relative cursor-pointer rounded-full border-0 px-4 py-2 text-[0.875rem] font-semibold transition-colors duration-200 ${
                      active
                        ? 'text-[var(--ea-page)]'
                        : 'bg-transparent text-[var(--ea-muted)] hover:text-[var(--ea-ink)]'
                    }`}
                  >
                    {active && (
                      <m.span
                        layoutId={`cred-pill-${locale}`}
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[var(--ea-ink)]"
                      />
                    )}
                    <span className="relative z-10">
                      {credentials.tabs[key]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            {activeTab === 'certs' && (
              <m.ol
                key="certs"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: EASE }}
                className="mt-6 mb-0 list-none divide-y divide-[var(--ea-hairline)] border-b border-[var(--ea-hairline)] p-0"
              >
                {credentials.certifications.map((cert) => (
                  <li
                    key={cert.id}
                    className="grid grid-cols-1 gap-4 py-8 lg:grid-cols-12 lg:gap-8"
                  >
                    <div className="lg:col-span-4">
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <span className="font-editorial-mono tnum text-[0.84rem] font-semibold text-[var(--ea-accent)]">
                          {cert.code}
                        </span>
                        <span className="font-editorial-mono tnum text-[0.84rem] text-[var(--ea-muted)]">
                          {cert.year}
                        </span>
                      </div>
                      <div className="mt-2 text-[0.875rem] font-medium text-[var(--ea-muted)]">
                        {cert.format}
                      </div>
                    </div>

                    <div className="lg:col-span-8">
                      <h3 className="font-editorial-display m-0 text-[1.3rem] font-black leading-snug text-[var(--ea-ink)] sm:text-[1.45rem]">
                        {cert.title}
                      </h3>
                      <div className="mt-1.5 text-[0.95rem] font-semibold text-[var(--ea-ink)]/85">
                        {cert.issuer}
                      </div>
                      <p className="mt-3 mb-0 max-w-[68ch] text-[0.975rem] font-normal text-[var(--ea-muted)]">
                        {cert.detail}
                      </p>
                      <div className="mt-3.5 text-[0.875rem] font-semibold text-[var(--ea-accent-2)]">
                        {cert.distinction}
                      </div>
                    </div>
                  </li>
                ))}
              </m.ol>
            )}

            {activeTab === 'education' && (
              <m.ol
                key="education"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: EASE }}
                className="mt-6 mb-0 list-none divide-y divide-[var(--ea-hairline)] border-b border-[var(--ea-hairline)] p-0"
              >
                {credentials.education.map((edu) => (
                  <li
                    key={edu.id}
                    className="grid grid-cols-1 gap-3 py-8 sm:grid-cols-12 sm:gap-8"
                  >
                    <div className="sm:col-span-4">
                      <div className="font-editorial-mono tnum text-[0.875rem] font-semibold text-[var(--ea-accent)]">
                        {edu.period}
                      </div>
                      <div className="mt-1.5 text-[0.875rem] text-[var(--ea-muted)]">
                        {edu.location}
                      </div>
                    </div>

                    <div className="sm:col-span-8">
                      <h3 className="font-editorial-display m-0 text-[1.35rem] font-black text-[var(--ea-ink)]">
                        {edu.degree}
                      </h3>
                      <div className="mt-1.5 text-[1rem] font-semibold text-[var(--ea-ink)]/85">
                        {edu.institution}
                      </div>
                      <p className="mt-3 mb-0 max-w-[66ch] text-[0.975rem] font-normal text-[var(--ea-muted)]">
                        {edu.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </m.ol>
            )}

            {activeTab === 'skills' && (
              <m.div
                key="skills"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: EASE }}
                className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12"
              >
                <div className="lg:col-span-7">
                  <h3 className="font-editorial-display m-0 text-[1.25rem] font-black tracking-[-0.02em] text-[var(--ea-ink)]">
                    {credentials.competenciesHeading}
                  </h3>
                  <div className="mt-5 divide-y divide-[var(--ea-hairline)] border-y border-[var(--ea-hairline)]">
                    {credentials.competencyGroups.map((group) => (
                      <div key={group.title} className="py-5">
                        <div className="text-[1.0625rem] font-bold text-[var(--ea-ink)]">
                          {group.title}
                        </div>
                        <p className="mt-1.5 mb-0 max-w-[66ch] text-[0.975rem] font-normal text-[var(--ea-muted)]">
                          {group.items}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="editorial-paper-sheet rounded-2xl p-7 sm:p-8 lg:col-span-5">
                  <h3 className="font-editorial-display m-0 text-[1.25rem] font-black tracking-[-0.02em] text-[var(--ea-ink)]">
                    {credentials.languagesHeading}
                  </h3>
                  <dl className="mt-5 mb-0 divide-y divide-[var(--ea-hairline)] border-y border-[var(--ea-hairline)]">
                    {credentials.languages.map((lang) => (
                      <div
                        key={lang.name}
                        className="flex items-baseline justify-between gap-4 py-4"
                      >
                        <dt className="text-[1.0625rem] font-bold text-[var(--ea-ink)]">
                          {lang.name}
                        </dt>
                        <dd className="m-0 text-[0.9rem] font-semibold text-[var(--ea-accent)]">
                          {lang.level}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </LazyMotion>
  );
}
