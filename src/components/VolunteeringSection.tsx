import { useState } from 'react';
import { AnimatePresence, domAnimation, LazyMotion, m } from 'motion/react';
import type { Locale, PortfolioContent } from '@/data/portfolio';
import { InkButton } from '@/components/ui/elias-author-hero';

interface VolunteeringSectionProps {
  locale: Locale;
  volunteering: PortfolioContent['volunteering'];
}

type SanadTabKey = 'divisions' | 'curriculum' | 'safeguarding';
const EASE = [0.16, 1, 0.3, 1] as const;

const ORG_LABELS: Record<'sanad' | 'busss' | 'house', string> = {
  sanad: 'SANAD',
  busss: 'BUSSS',
  house: 'HOUSE-BUC',
};

export default function VolunteeringSection({
  locale,
  volunteering,
}: VolunteeringSectionProps) {
  const [activeOrgId, setActiveOrgId] = useState<'sanad' | 'busss' | 'house'>(
    'sanad'
  );
  const [sanadTab, setSanadTab] = useState<SanadTabKey>('divisions');
  const [selectedCode, setSelectedCode] = useState<string>(
    volunteering.sanadDivisions[0].code
  );

  const activeOrg =
    volunteering.organizations.find((o) => o.id === activeOrgId) ??
    volunteering.organizations[0];

  const activeDivision =
    volunteering.sanadDivisions.find((d) => d.code === selectedCode) ??
    volunteering.sanadDivisions[0];

  return (
    <LazyMotion features={domAnimation}>
      <section
        id="volunteering"
        className="scroll-mt-12 bg-[var(--ea-page)] py-24 sm:py-32"
      >
        <div className="editorial-wrap">
          <div className="flex flex-col justify-between gap-8 border-b border-[var(--ea-hairline)] pb-10 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <h2 className="editorial-heading m-0 text-[var(--ea-ink)]">
                {volunteering.heading}
              </h2>
              <p className="mt-4 mb-0 max-w-[64ch] text-[1.0625rem] font-normal text-[var(--ea-muted)]">
                {volunteering.intro}
              </p>
            </div>

            <div
              className="inline-flex shrink-0 flex-wrap items-center gap-1 self-start rounded-full border border-[var(--ea-hairline)] bg-[var(--ea-paper)] p-1 lg:self-auto"
              role="tablist"
              aria-label={volunteering.heading}
            >
              {volunteering.organizations.map((org) => {
                const active = org.id === activeOrgId;
                return (
                  <button
                    key={org.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveOrgId(org.id)}
                    className={`relative cursor-pointer rounded-full border-0 px-4 py-2 text-[0.875rem] font-semibold transition-colors duration-200 ${
                      active
                        ? 'text-[var(--ea-page)]'
                        : 'bg-transparent text-[var(--ea-muted)] hover:text-[var(--ea-ink)]'
                    }`}
                  >
                    {active && (
                      <m.span
                        layoutId={`vol-org-${locale}`}
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[var(--ea-ink)]"
                      />
                    )}
                    <span className="relative z-10">{ORG_LABELS[org.id]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <m.div
              key={activeOrg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="mt-10"
            >
              {/* Open editorial profile directly on page canvas — zero nested double-cards */}
              <div>
                <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
                  <div className="max-w-3xl">
                    <h3 className="font-editorial-display m-0 text-[1.65rem] font-black tracking-[-0.02em] text-[var(--ea-ink)] sm:text-[2.1rem]">
                      {activeOrg.name}
                    </h3>
                    <div className="mt-2 flex flex-wrap items-baseline gap-x-2.5 gap-y-1 text-[0.95rem]">
                      <span className="font-semibold text-[var(--ea-accent)]">
                        {activeOrg.role}
                      </span>
                      <span className="text-[var(--ea-muted)]">·</span>
                      <span className="font-editorial-mono tnum text-[0.85rem] text-[var(--ea-muted)]">
                        {activeOrg.period}
                      </span>
                      <span className="text-[var(--ea-muted)]">·</span>
                      <span className="font-medium text-[var(--ea-muted)]">
                        {activeOrg.organization}
                      </span>
                    </div>
                    <p className="mt-4 mb-0 max-w-[68ch] text-[1.05rem] font-normal text-[var(--ea-muted)]">
                      {activeOrg.summary}
                    </p>
                  </div>

                  {activeOrg.linkUrl && activeOrg.linkLabel && (
                    <InkButton
                      label={activeOrg.linkLabel}
                      href={activeOrg.linkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      icon="up-right"
                      className="shrink-0 self-start"
                    />
                  )}
                </div>

                <dl className="mt-8 grid grid-cols-2 gap-y-6 border-y border-[var(--ea-hairline)] py-6 md:grid-cols-4 md:divide-x md:divide-[var(--ea-hairline)] rtl:md:divide-x-reverse">
                  {activeOrg.metrics.map((stat) => (
                    <div
                      key={stat.label}
                      className="md:px-6 md:first:ps-0 md:last:pe-0"
                    >
                      <dt className="text-[0.8125rem] font-medium text-[var(--ea-muted)]">
                        {stat.label}
                      </dt>
                      <dd className="font-editorial-display tnum m-0 mt-1 text-[1.65rem] font-black text-[var(--ea-ink)] sm:text-[2.05rem]">
                        {stat.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <ul className="mt-6 mb-0 max-w-[74ch] list-disc space-y-2.5 ps-5 text-[0.985rem] text-[var(--ea-muted)]">
                  {activeOrg.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              {activeOrg.id === 'sanad' && (
                <div className="mt-12 border-t border-[var(--ea-hairline)] pt-10">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div
                      className="inline-flex flex-wrap items-center gap-1 rounded-full border border-[var(--ea-hairline)] bg-[var(--ea-paper)] p-1"
                      role="tablist"
                      aria-label="SANAD architecture"
                    >
                      {(
                        ['divisions', 'curriculum', 'safeguarding'] as SanadTabKey[]
                      ).map((tab) => {
                        const active = sanadTab === tab;
                        return (
                          <button
                            key={tab}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            onClick={() => setSanadTab(tab)}
                            className={`relative cursor-pointer rounded-full border-0 px-4 py-2 text-[0.875rem] font-semibold transition-colors duration-200 ${
                              active
                                ? 'text-[#f3f5f9]'
                                : 'bg-transparent text-[var(--ea-muted)] hover:text-[var(--ea-ink)]'
                            }`}
                          >
                            {active && (
                              <m.span
                                layoutId={`sanad-sub-${locale}`}
                                transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                                className="absolute inset-0 rounded-full bg-[var(--ea-accent)]"
                              />
                            )}
                            <span className="relative z-10">
                              {volunteering.sanadSubTabs[tab]}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <span className="text-[0.875rem] text-[var(--ea-muted)]">
                      {volunteering.sanadFootnote}
                    </span>
                  </div>

                  <AnimatePresence mode="wait">
                    {sanadTab === 'divisions' && (
                      <m.div
                        key="divisions"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.28, ease: EASE }}
                        className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12"
                      >
                        <div className="lg:col-span-7">
                          <p className="mt-0 mb-5 max-w-[64ch] text-[0.975rem] font-normal text-[var(--ea-muted)]">
                            {volunteering.sanadDivisionsLead}
                          </p>

                          <div
                            className="grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-[var(--ea-hairline)] bg-[var(--ea-hairline)] sm:grid-cols-4"
                            role="radiogroup"
                            aria-label={volunteering.sanadSubTabs.divisions}
                          >
                            {volunteering.sanadDivisions.map((div) => {
                              const selected = div.code === activeDivision.code;
                              return (
                                <button
                                  key={div.code}
                                  type="button"
                                  role="radio"
                                  aria-checked={selected}
                                  onClick={() => setSelectedCode(div.code)}
                                  className={`flex min-h-22 cursor-pointer flex-col items-start justify-between border-0 p-4 text-start transition-colors duration-200 ${
                                    selected
                                      ? 'bg-[var(--ea-accent)] text-[#f3f5f9]'
                                      : 'bg-[var(--ea-sheet)] text-[var(--ea-ink)] hover:bg-[var(--ea-paper)]'
                                  }`}
                                >
                                  <span className="font-editorial-mono tnum text-[1rem] font-bold">
                                    {div.code}
                                  </span>
                                  <span
                                    className={`line-clamp-1 text-[0.8125rem] ${
                                      selected
                                        ? 'text-[#f3f5f9]/90'
                                        : 'text-[var(--ea-muted)]'
                                    }`}
                                  >
                                    {div.scope}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div className="lg:col-span-5">
                          <AnimatePresence mode="wait">
                            <m.div
                              key={activeDivision.code}
                              initial={{ opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -4 }}
                              transition={{ duration: 0.22, ease: EASE }}
                              className="editorial-paper-sheet flex h-full flex-col justify-between rounded-2xl p-7 sm:p-8"
                            >
                              <div>
                                <div className="flex items-baseline justify-between gap-3 border-b border-[var(--ea-hairline)] pb-4">
                                  <span className="font-editorial-mono text-[0.875rem] font-bold text-[var(--ea-accent)]">
                                    {activeDivision.code}
                                  </span>
                                  <span className="text-[0.84rem] font-medium text-[var(--ea-accent-2)]">
                                    {activeDivision.scope}
                                  </span>
                                </div>
                                <h4 className="font-editorial-display mt-5 mb-0 text-[1.35rem] font-black text-[var(--ea-ink)]">
                                  {activeDivision.name}
                                </h4>
                                <p className="mt-3.5 mb-0 text-[1.02rem] font-normal text-[var(--ea-muted)]">
                                  {activeDivision.focus}
                                </p>
                              </div>
                            </m.div>
                          </AnimatePresence>
                        </div>
                      </m.div>
                    )}

                    {sanadTab === 'curriculum' && (
                      <m.div
                        key="curriculum"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.28, ease: EASE }}
                        className="mt-8 grid grid-cols-1 divide-y divide-[var(--ea-hairline)] border-y border-[var(--ea-hairline)] md:grid-cols-3 md:divide-x md:divide-y-0 rtl:md:divide-x-reverse"
                      >
                        {volunteering.sanadCurriculumTracks.map((track) => (
                          <div
                            key={track.title}
                            className="py-7 md:px-7 md:first:ps-0 md:last:pe-0"
                          >
                            <div className="font-editorial-mono tnum text-[0.84rem] font-semibold text-[var(--ea-accent)]">
                              {track.count}
                            </div>
                            <h4 className="font-editorial-display mt-2.5 mb-0 text-[1.2rem] font-black text-[var(--ea-ink)]">
                              {track.title}
                            </h4>
                            <p className="mt-3 mb-0 text-[0.96rem] font-normal text-[var(--ea-muted)]">
                              {track.description}
                            </p>
                          </div>
                        ))}
                      </m.div>
                    )}

                    {sanadTab === 'safeguarding' && (
                      <m.div
                        key="safeguarding"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.28, ease: EASE }}
                        className="mt-8"
                      >
                        <h4 className="font-editorial-display m-0 text-[1.3rem] font-black text-[var(--ea-ink)]">
                          {volunteering.sanadSafeguardingTitle}
                        </h4>
                        <ol className="mt-5 mb-0 grid list-none grid-cols-1 divide-y divide-[var(--ea-hairline)] overflow-hidden rounded-2xl border border-[var(--ea-hairline)] bg-[var(--ea-sheet)] p-0 md:grid-cols-3 md:divide-x md:divide-y-0 rtl:md:divide-x-reverse">
                          {volunteering.sanadSafeguardingSteps.map(
                            (step, idx) => (
                              <li key={step.step} className="p-7">
                                <div className="font-editorial-mono tnum text-[0.78rem] font-semibold text-[var(--ea-accent)]">
                                  0{idx + 1} · {step.step}
                                </div>
                                <div className="font-editorial-display mt-2.5 text-[1.2rem] font-black text-[var(--ea-ink)]">
                                  {step.title}
                                </div>
                                <p className="mt-3 mb-0 text-[0.96rem] font-normal text-[var(--ea-muted)]">
                                  {step.description}
                                </p>
                              </li>
                            )
                          )}
                        </ol>
                      </m.div>
                    )}
                  </AnimatePresence>
                </div>
              )}
            </m.div>
          </AnimatePresence>
        </div>
      </section>
    </LazyMotion>
  );
}
