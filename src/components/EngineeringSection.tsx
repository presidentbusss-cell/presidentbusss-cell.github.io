import { useMemo, useState } from 'react';
import { AnimatePresence, domAnimation, LazyMotion, m } from 'motion/react';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import type { Locale, PortfolioContent } from '@/data/portfolio';
import { InkButton } from '@/components/ui/elias-author-hero';
import ProjectBlueprint from './ProjectBlueprint';

interface EngineeringSectionProps {
  locale: Locale;
  engineering: PortfolioContent['engineering'];
}

type FilterKey = 'all' | 'web_ai' | 'edtech';
const EASE = [0.16, 1, 0.3, 1] as const;

export default function EngineeringSection({
  locale,
  engineering,
}: EngineeringSectionProps) {
  const [filter, setFilter] = useState<FilterKey>('all');
  const [selectedId, setSelectedId] = useState<string>(
    engineering.projects[0].id
  );

  const visibleProjects = useMemo(() => {
    if (filter === 'all') return engineering.projects;
    return engineering.projects.filter((p) => p.category === filter);
  }, [filter, engineering.projects]);

  const activeProject =
    visibleProjects.find((p) => p.id === selectedId) ?? visibleProjects[0];

  const handleFilterChange = (next: FilterKey) => {
    setFilter(next);
    const matching =
      next === 'all'
        ? engineering.projects
        : engineering.projects.filter((p) => p.category === next);
    if (matching.length > 0 && !matching.some((p) => p.id === selectedId)) {
      setSelectedId(matching[0].id);
    }
  };

  const DirArrow = locale === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <LazyMotion features={domAnimation}>
      <section
        id="engineering"
        className="scroll-mt-12 bg-[var(--ea-page)] py-24 sm:py-32"
      >
        <div className="editorial-wrap">
          <div className="flex flex-col justify-between gap-8 border-b border-[var(--ea-hairline)] pb-10 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <h2 className="editorial-heading m-0 text-[var(--ea-ink)]">
                {engineering.heading}
              </h2>
              <p className="mt-4 mb-0 max-w-[64ch] text-[1.0625rem] font-normal text-[var(--ea-muted)]">
                {engineering.intro}
              </p>
            </div>

            <div
              className="inline-flex shrink-0 flex-wrap items-center gap-1 self-start rounded-full border border-[var(--ea-hairline)] bg-[var(--ea-paper)] p-1 lg:self-auto"
              role="tablist"
              aria-label={engineering.heading}
            >
              {(['all', 'web_ai', 'edtech'] as FilterKey[]).map((key) => {
                const active = filter === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleFilterChange(key)}
                    className={`relative cursor-pointer rounded-full border-0 px-4 py-2 text-[0.875rem] font-semibold transition-colors duration-200 ${
                      active
                        ? 'text-[var(--ea-page)]'
                        : 'bg-transparent text-[var(--ea-muted)] hover:text-[var(--ea-ink)]'
                    }`}
                  >
                    {active && (
                      <m.span
                        layoutId={`eng-pill-${locale}`}
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[var(--ea-ink)]"
                      />
                    )}
                    <span className="relative z-10">
                      {engineering.filters[key]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div
              className="space-y-1.5 lg:col-span-5"
              role="listbox"
              aria-label={engineering.heading}
            >
              {visibleProjects.map((item, idx) => {
                const isSelected = item.id === activeProject.id;
                const num = String(idx + 1).padStart(2, '0');
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => setSelectedId(item.id)}
                    className={`group block w-full cursor-pointer rounded-xl border px-5 py-5 text-start transition-colors duration-200 ${
                      isSelected
                        ? 'border-[var(--ea-accent)]/35 bg-[var(--ea-sheet)]'
                        : 'border-transparent bg-transparent hover:bg-[var(--ea-paper)]/65'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="flex items-baseline gap-3">
                        <span
                          className={`font-editorial-mono tnum text-[0.8125rem] font-medium ${
                            isSelected
                              ? 'text-[var(--ea-accent)]'
                              : 'text-[var(--ea-muted)]'
                          }`}
                        >
                          {num}
                        </span>
                        <span className="text-[1.05rem] font-bold text-[var(--ea-ink)]">
                          {item.title}
                        </span>
                      </span>
                      <DirArrow
                        aria-hidden="true"
                        strokeWidth={1.75}
                        className={`h-4 w-4 shrink-0 transition-all duration-200 ${
                          isSelected
                            ? 'translate-x-0 text-[var(--ea-accent)] opacity-100'
                            : 'text-[var(--ea-muted)] opacity-0 group-hover:opacity-70'
                        }`}
                      />
                    </div>
                    <div className="mt-1.5 flex items-baseline justify-between gap-3 ps-8 text-[0.875rem] text-[var(--ea-muted)]">
                      <span className="truncate">
                        {item.role} · {item.organization}
                      </span>
                      <span className="font-editorial-mono tnum shrink-0 text-[0.78rem]">
                        {item.period}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <m.article
                  key={activeProject.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.32, ease: EASE }}
                  className="editorial-paper-sheet overflow-hidden rounded-2xl"
                >
                  <div className="relative h-48 w-full border-b border-[var(--ea-hairline)] bg-[var(--ea-paper)]/75 px-6 py-4 sm:h-52">
                    <ProjectBlueprint variant={activeProject.blueprint} />
                    <span className="font-editorial-mono tnum absolute top-4 inset-inline-end-5 text-[0.75rem] text-[var(--ea-muted)]">
                      {activeProject.period}
                    </span>
                  </div>

                  <div className="p-6 sm:p-9">
                    <h3 className="font-editorial-display m-0 text-[1.45rem] font-black tracking-[-0.02em] text-[var(--ea-ink)] sm:text-[1.75rem]">
                      {activeProject.title}
                    </h3>

                    <div className="mt-2 text-[0.9375rem] font-semibold text-[var(--ea-accent)]">
                      {activeProject.role}
                      <span className="mx-2 text-[var(--ea-muted)]">·</span>
                      <span className="font-medium text-[var(--ea-muted)]">
                        {activeProject.organization}
                      </span>
                    </div>

                    <p className="mt-4 mb-0 max-w-[66ch] text-[1.03rem] font-normal text-[var(--ea-muted)]">
                      {activeProject.summary}
                    </p>

                    <dl className="mt-7 grid grid-cols-3 divide-x divide-[var(--ea-hairline)] border-y border-[var(--ea-hairline)] py-4 rtl:divide-x-reverse">
                      {activeProject.metrics.map((metric) => (
                        <div key={metric.label} className="px-3 first:ps-0 last:pe-0">
                          <dt className="text-[0.8125rem] font-medium text-[var(--ea-muted)]">
                            {metric.label}
                          </dt>
                          <dd className="font-editorial-display tnum m-0 mt-1 text-[1.1rem] font-black text-[var(--ea-ink)] sm:text-[1.25rem]">
                            {metric.value}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <div className="mt-7">
                      <h4 className="m-0 text-[0.875rem] font-bold text-[var(--ea-ink)]">
                        {engineering.outcomesLabel}
                      </h4>
                      <ul className="mt-3 mb-0 list-disc space-y-2.5 ps-5 text-[0.975rem] text-[var(--ea-muted)]">
                        {activeProject.highlights.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 flex flex-col gap-5 border-t border-[var(--ea-hairline)] pt-6 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <div className="text-[0.8125rem] font-semibold text-[var(--ea-ink)]">
                          {engineering.stackLabel}
                        </div>
                        <div className="font-editorial-mono mt-1 text-[0.84rem] text-[var(--ea-muted)]">
                          {activeProject.stack}
                        </div>
                      </div>

                      {activeProject.linkUrl && activeProject.linkLabel && (
                        <InkButton
                          label={activeProject.linkLabel}
                          href={activeProject.linkUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          icon="up-right"
                          className="shrink-0"
                        />
                      )}
                    </div>
                  </div>
                </m.article>
              </AnimatePresence>
            </div>
          </div>

          <div className="mt-16 border-t border-[var(--ea-hairline)] pt-10">
            <h3 className="font-editorial-display m-0 text-[1.2rem] font-black tracking-[-0.02em] text-[var(--ea-ink)]">
              {engineering.stackGroupsTitle}
            </h3>
            <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
              {engineering.stackGroups.map((group) => (
                <div
                  key={group.title}
                  className="border-t border-[var(--ea-hairline)] pt-4"
                >
                  <div className="text-[1rem] font-bold text-[var(--ea-ink)]">
                    {group.title}
                  </div>
                  <p className="mt-2 mb-0 text-[0.9375rem] font-normal text-[var(--ea-muted)]">
                    {group.items}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </LazyMotion>
  );
}
