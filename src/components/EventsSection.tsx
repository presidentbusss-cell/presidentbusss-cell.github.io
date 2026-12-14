import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, domAnimation, LazyMotion, m } from 'motion/react';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  List,
  MapPin,
  MoveHorizontal,
  X,
} from 'lucide-react';
import EdgeBlurMarqueeHero, {
  type EdgeBlurMarqueeImage,
} from '@/components/ui/edge-blur-marquee-hero';
import { InkButton } from '@/components/ui/elias-author-hero';
import type { EventItem, Locale, PortfolioContent } from '@/data/portfolio';

interface EventsSectionProps {
  locale: Locale;
  events: PortfolioContent['events'];
  baseUrl?: string;
}

type FilterKey = 'all' | 'delegation' | 'conference' | 'outreach';
const EASE = [0.16, 1, 0.3, 1] as const;

function useSiteTheme(): 'light' | 'dark' {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const read = () =>
      document.documentElement.getAttribute('data-theme') === 'dark'
        ? 'dark'
        : 'light';
    setTheme(read());
    const observer = new MutationObserver(() => setTheme(read()));
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });
    return () => observer.disconnect();
  }, []);

  return theme;
}

export default function EventsSection({
  locale,
  events,
  baseUrl = '/',
}: EventsSectionProps) {
  const theme = useSiteTheme();
  const [filter, setFilter] = useState<FilterKey>('all');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoveredCard, setHoveredCard] = useState<EventItem | null>(null);
  const [showIndex, setShowIndex] = useState(false);

  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const isRtl = locale === 'ar';

  const eventMap = useMemo(() => {
    const map = new Map<string, EventItem>();
    events.items.forEach((ev) => map.set(ev.id, ev));
    return map;
  }, [events.items]);

  const counts = useMemo(
    () => ({
      all: events.items.length,
      delegation: events.items.filter((e) => e.category === 'delegation').length,
      conference: events.items.filter((e) => e.category === 'conference').length,
      outreach: events.items.filter((e) => e.category === 'outreach').length,
    }),
    [events.items]
  );

  const filteredEvents = useMemo(() => {
    if (filter === 'all') return events.items;
    return events.items.filter((ev) => ev.category === filter);
  }, [filter, events.items]);

  const selectedEvent = useMemo(
    () => (selectedId ? eventMap.get(selectedId) ?? null : null),
    [selectedId, eventMap]
  );

  const handleFilterChange = useCallback(
    (next: FilterKey) => {
      setFilter(next);
      if (selectedId && next !== 'all') {
        const current = eventMap.get(selectedId);
        if (current && current.category !== next) {
          const firstMatch = events.items.find((ev) => ev.category === next);
          setSelectedId(firstMatch ? firstMatch.id : null);
        }
      }
    },
    [selectedId, eventMap, events.items]
  );

  useEffect(() => {
    if (!selectedId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedId(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedId]);

  const rowImages: EdgeBlurMarqueeImage[][] = useMemo(() => {
    const accentMain = theme === 'light' ? '#1b4dff' : '#4b7bff';
    const accentOutreach = theme === 'light' ? '#0f8a79' : '#2dd4bf';
    const toCard = (ev: EventItem): EdgeBlurMarqueeImage => ({
      id: ev.id,
      src: `${normalizedBase}images/events/${ev.image}`,
      alt: `${ev.title} — ${ev.venue}`,
      badge: ev.date,
      venue: ev.city,
      role: ev.role,
      title: ev.title,
      accent: ev.category === 'outreach' ? accentOutreach : accentMain,
      dimmed: filter !== 'all' && ev.category !== filter,
      active: selectedId === ev.id,
    });
    const r0: EdgeBlurMarqueeImage[] = [];
    const r1: EdgeBlurMarqueeImage[] = [];
    const r2: EdgeBlurMarqueeImage[] = [];
    events.items.forEach((ev, idx) => {
      const card = toCard(ev);
      if (idx % 3 === 0) r0.push(card);
      else if (idx % 3 === 1) r1.push(card);
      else r2.push(card);
    });
    return [r0, r1, r2];
  }, [events.items, normalizedBase, filter, selectedId, theme]);

  const handleCardClick = useCallback(
    (item: EdgeBlurMarqueeImage) => {
      if (!item.id) return;
      const ev = eventMap.get(item.id);
      if (!ev) return;
      if (filter !== 'all' && ev.category !== filter) {
        setFilter('all');
      }
      setSelectedId((prev) => (prev === ev.id ? null : ev.id));
    },
    [eventMap, filter]
  );

  const handleCardHover = useCallback(
    (item: EdgeBlurMarqueeImage | null) => {
      if (!item?.id) {
        setHoveredCard(null);
        return;
      }
      setHoveredCard(eventMap.get(item.id) ?? null);
    },
    [eventMap]
  );

  const stepSelected = useCallback(
    (delta: number) => {
      if (!filteredEvents.length) return;
      const idx = selectedId
        ? filteredEvents.findIndex((ev) => ev.id === selectedId)
        : -1;
      const nextIdx =
        idx < 0
          ? 0
          : (idx + delta + filteredEvents.length) % filteredEvents.length;
      setSelectedId(filteredEvents[nextIdx].id);
    },
    [filteredEvents, selectedId]
  );

  const activeIndexInFiltered = selectedEvent
    ? Math.max(
        0,
        filteredEvents.findIndex((ev) => ev.id === selectedEvent.id)
      )
    : 0;

  const PrevIcon = isRtl ? ChevronRight : ChevronLeft;
  const NextIcon = isRtl ? ChevronLeft : ChevronRight;

  return (
    <LazyMotion features={domAnimation}>
      <section
        id="events"
        className="scroll-mt-12 border-y border-[var(--ea-hairline)] bg-[var(--ea-page)] text-[var(--ea-ink)]"
      >
        {/* Unified Full-Viewport Theme-Synced WebGL Events Experience */}
        <div className="relative h-[92svh] min-h-[700px] max-h-[940px] w-full overflow-hidden">
          <EdgeBlurMarqueeHero
            rowImages={rowImages}
            locale={locale}
            theme={theme}
            rows={3}
            directions={['ltr', 'rtl', 'ltr']}
            speed={selectedEvent ? 9 : 28}
            draggable={true}
            dragMode="row"
            hoverPause={false}
            cardWidth={348}
            cardHeight={254}
            phoneCardWidth={210}
            phoneCardHeight={156}
            cardGap={24}
            rowGap={22}
            radius={20}
            sharp={50}
            curve={90}
            depth={72}
            blur={18}
            stretch={136}
            smear={54}
            rainbow={76}
            wobble={16}
            sideFade={4}
            edgeFade={7}
            backdrop={true}
            backdropShape="rect"
            backdropWidth={selectedEvent ? 48 : 54}
            backdropHeight={selectedEvent ? 56 : 54}
            backdropSoftness={selectedEvent ? 26 : 22}
            backdropOpacity={selectedEvent ? 90 : 95}
            backdropBlur={16}
            background="var(--ea-page)"
            backdropColor="var(--ea-page)"
            headline={events.heading}
            headlineAs="h2"
            contentWidth={selectedEvent ? 580 : 660}
            onCardClick={handleCardClick}
            onCardHover={handleCardHover}
            focusCardId={selectedId}
            topOverlay={
              <div
                dir={isRtl ? 'rtl' : 'ltr'}
                className="pt-5 pb-8 sm:pt-7"
                style={{
                  background:
                    'linear-gradient(to bottom, var(--ea-page) 0%, color-mix(in srgb, var(--ea-page) 78%, transparent) 56%, transparent 100%)',
                }}
              >
                <div className="editorial-wrap flex items-center justify-between gap-4">
                  {/* Live WebGL Category Filter Pills (single clean elevation: border only) */}
                  <div
                    data-marquee-interactive="true"
                    className="pointer-events-auto no-scrollbar flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-[var(--ea-hairline)] bg-[var(--ea-sheet)]/94 p-1 backdrop-blur-md"
                    role="tablist"
                    aria-label={events.heading}
                  >
                    {(
                      ['all', 'delegation', 'conference', 'outreach'] as FilterKey[]
                    ).map((key) => {
                      const active = filter === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => handleFilterChange(key)}
                          className={`relative shrink-0 cursor-pointer rounded-full border-0 px-3.5 py-1.5 text-[0.8rem] font-semibold transition-colors duration-200 sm:px-4 ${
                            active
                              ? 'text-[#f3f5f9]'
                              : 'bg-transparent text-[var(--ea-muted)] hover:text-[var(--ea-ink)]'
                          }`}
                        >
                          {active && (
                            <m.span
                              layoutId={`events-tunnel-filter-${locale}`}
                              transition={{
                                type: 'spring',
                                stiffness: 380,
                                damping: 32,
                              }}
                              className="absolute inset-0 rounded-full bg-[var(--ea-accent)]"
                            />
                          )}
                          <span className="relative z-10 inline-flex items-center gap-1.5 whitespace-nowrap">
                            <span>{events.filters[key]}</span>
                            <span
                              className={`tnum text-[0.7rem] ${
                                active ? 'opacity-90' : 'opacity-65'
                              }`}
                            >
                              {String(counts[key]).padStart(2, '0')}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Subtle hovered card preview readout on wide viewports */}
                  <AnimatePresence mode="wait">
                    {hoveredCard && hoveredCard.id !== selectedId && (
                      <m.span
                        key={hoveredCard.id}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.2 }}
                        className="pointer-events-none hidden items-center gap-2 rounded-full border border-[var(--ea-hairline)] bg-[var(--ea-sheet)]/94 px-3.5 py-1.5 text-[0.78rem] text-[var(--ea-ink)] backdrop-blur-md lg:inline-flex"
                      >
                        <span className="font-editorial-mono tnum text-[0.72rem] font-semibold text-[var(--ea-accent)]">
                          {hoveredCard.date}
                        </span>
                        <span className="max-w-[260px] truncate font-medium">
                          {hoveredCard.title}
                        </span>
                      </m.span>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            }
            bottomOverlay={
              <div
                dir={isRtl ? 'rtl' : 'ltr'}
                className="pt-8 pb-4 sm:pb-5"
                style={{
                  background:
                    'linear-gradient(to top, var(--ea-page) 0%, color-mix(in srgb, var(--ea-page) 82%, transparent) 58%, transparent 100%)',
                }}
              >
                <div className="editorial-wrap flex items-center gap-2.5">
                  {/* Clickable Horizontal Press-Pass Scrubber */}
                  <div
                    data-marquee-interactive="true"
                    className="pointer-events-auto no-scrollbar flex min-w-0 flex-1 items-center gap-2 overflow-x-auto py-1"
                    role="list"
                    aria-label={events.logHeading}
                  >
                    {filteredEvents.map((ev, i) => {
                      const isActive = selectedId === ev.id;
                      return (
                        <button
                          key={ev.id}
                          type="button"
                          onClick={() =>
                            setSelectedId((prev) =>
                              prev === ev.id ? null : ev.id
                            )
                          }
                          className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border px-3.5 py-1.5 text-[0.78rem] font-semibold whitespace-nowrap transition-colors duration-200 backdrop-blur-md ${
                            isActive
                              ? 'border-[var(--ea-accent)] bg-[var(--ea-accent)] text-[#f3f5f9]'
                              : 'border-[var(--ea-hairline)] bg-[var(--ea-sheet)]/94 text-[var(--ea-ink)] hover:border-[var(--ea-accent)]/55 hover:text-[var(--ea-accent)]'
                          }`}
                        >
                          <span
                            className={`tnum font-editorial-mono text-[0.68rem] ${
                              isActive
                                ? 'text-[#dbe7ff]'
                                : 'text-[var(--ea-accent)]'
                            }`}
                          >
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          <span>{ev.shortLabel}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Optional Full Index Drawer Trigger */}
                  <button
                    type="button"
                    data-marquee-interactive="true"
                    aria-expanded={showIndex}
                    onClick={() => setShowIndex((v) => !v)}
                    className="pointer-events-auto inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border border-[var(--ea-border-strong)]/60 bg-[var(--ea-sheet)]/94 px-3.5 py-1.5 text-[0.78rem] font-semibold text-[var(--ea-ink)] backdrop-blur-md transition-colors hover:border-[var(--ea-accent)] hover:text-[var(--ea-accent)] sm:px-4"
                  >
                    <List
                      className="h-3.5 w-3.5 text-[var(--ea-accent)]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="hidden sm:inline">
                      {showIndex
                        ? events.indexToggleClose
                        : events.indexToggleOpen}
                    </span>
                    <ChevronDown
                      strokeWidth={1.75}
                      aria-hidden="true"
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        showIndex ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </div>
              </div>
            }
          >
            {/* Center Morphing Stage: Overview Title <-> Clicked Verified Event Press-Pass Dossier */}
            <div dir={isRtl ? 'rtl' : 'ltr'} className="w-full">
              <AnimatePresence mode="wait">
                {!selectedEvent ? (
                  <m.div
                    key="overview"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3, ease: EASE }}
                    className="flex flex-col items-center text-center"
                  >
                    <h2
                      className={`font-editorial-display m-0 text-balance text-[var(--ea-ink)] ${
                        isRtl
                          ? 'text-[clamp(1.65rem,3.3vw,2.85rem)] font-extrabold leading-[1.24]'
                          : 'text-[clamp(1.75rem,3.6vw,3.1rem)] font-black leading-[0.99] tracking-[-0.028em] uppercase'
                      }`}
                    >
                      {events.heading}
                    </h2>

                    <p className="mt-3.5 mb-0 max-w-[48ch] text-pretty text-[0.94rem] font-normal text-[var(--ea-muted)] sm:text-[1.02rem]">
                      {events.intro}
                    </p>

                    <div
                      data-marquee-interactive="true"
                      className="mt-5 flex flex-wrap items-center justify-center gap-3"
                    >
                      <InkButton
                        label={events.marqueeCta}
                        icon="right"
                        onClick={() => {
                          if (filteredEvents[0]) {
                            setSelectedId(filteredEvents[0].id);
                          }
                        }}
                        className="bg-[var(--ea-sheet)]/90 backdrop-blur-md"
                      />
                      <span className="inline-flex items-center gap-2 rounded-full border border-[var(--ea-hairline)] bg-[var(--ea-sheet)]/90 px-3.5 py-2 text-[0.78rem] font-medium text-[var(--ea-muted)] backdrop-blur-md">
                        <MoveHorizontal
                          className="h-3.5 w-3.5 text-[var(--ea-accent)]"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <span>{events.marqueeHint}</span>
                      </span>
                    </div>
                  </m.div>
                ) : (
                  <m.article
                    key={selectedEvent.id}
                    data-marquee-interactive="true"
                    initial={{ opacity: 0, y: 14, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.98 }}
                    transition={{ duration: 0.3, ease: EASE }}
                    className={`mx-auto w-full max-w-[560px] rounded-2xl bg-[var(--ea-sheet)]/96 p-5 text-start backdrop-blur-xl sm:p-6 ${
                      theme === 'dark'
                        ? 'border border-[var(--ea-accent)]/40'
                        : 'shadow-[0_28px_64px_-20px_rgba(10,15,29,0.28)]'
                    }`}
                  >
                    {/* Header row: thumbnail + metadata + close */}
                    <div className="flex items-start justify-between gap-4 border-b border-[var(--ea-hairline)] pb-4">
                      <div className="flex min-w-0 items-center gap-3.5">
                        <img
                          src={`${normalizedBase}images/events/${selectedEvent.image}`}
                          alt={selectedEvent.title}
                          className="h-14 w-19 shrink-0 rounded-lg object-cover"
                        />
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2 text-[0.78rem]">
                            <span className="font-editorial-mono tnum rounded-full bg-[var(--ea-accent)]/12 px-2.5 py-0.5 font-semibold text-[var(--ea-accent)]">
                              {selectedEvent.date}
                            </span>
                            <span className="inline-flex items-center gap-1 text-[var(--ea-muted)]">
                              <MapPin
                                className="h-3.5 w-3.5 shrink-0"
                                strokeWidth={1.75}
                                aria-hidden="true"
                              />
                              <span className="truncate">{selectedEvent.city}</span>
                            </span>
                          </div>
                          <div className="mt-1.5 text-[0.84rem] font-semibold text-[var(--ea-accent-2)]">
                            {selectedEvent.role}
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedId(null)}
                        aria-label={events.closeLabel}
                        className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--ea-hairline)] bg-[var(--ea-paper)] text-[var(--ea-muted)] transition-colors hover:border-[var(--ea-accent)] hover:text-[var(--ea-ink)]"
                      >
                        <X className="h-4 w-4" strokeWidth={1.75} />
                      </button>
                    </div>

                    {/* Title & verified summary */}
                    <h3 className="font-editorial-display mt-4 mb-0 text-[1.25rem] font-black leading-snug text-[var(--ea-ink)] sm:text-[1.45rem]">
                      {selectedEvent.title}
                    </h3>

                    <p className="mt-2.5 mb-0 text-[0.94rem] font-normal leading-relaxed text-[var(--ea-muted)]">
                      {selectedEvent.summary}
                    </p>

                    {/* Footer: Venue + Prev / Next stepper */}
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--ea-hairline)] pt-4">
                      <span className="min-w-0 truncate text-[0.8125rem] font-medium text-[var(--ea-muted)]">
                        {selectedEvent.venue}
                      </span>

                      <div className="flex shrink-0 items-center gap-1.5">
                        <span className="font-editorial-mono tnum me-1.5 text-[0.74rem] text-[var(--ea-muted)]">
                          {String(activeIndexInFiltered + 1).padStart(2, '0')} /{' '}
                          {String(filteredEvents.length).padStart(2, '0')}
                        </span>
                        <button
                          type="button"
                          onClick={() => stepSelected(-1)}
                          aria-label={events.prevLabel}
                          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--ea-hairline)] bg-[var(--ea-paper)] text-[var(--ea-ink)] transition-colors hover:border-[var(--ea-accent)] hover:bg-[var(--ea-accent)] hover:text-[#f3f5f9]"
                        >
                          <PrevIcon className="h-4 w-4" strokeWidth={1.75} />
                        </button>
                        <button
                          type="button"
                          onClick={() => stepSelected(1)}
                          aria-label={events.nextLabel}
                          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--ea-hairline)] bg-[var(--ea-paper)] text-[var(--ea-ink)] transition-colors hover:border-[var(--ea-accent)] hover:bg-[var(--ea-accent)] hover:text-[#f3f5f9]"
                        >
                          <NextIcon className="h-4 w-4" strokeWidth={1.75} />
                        </button>
                      </div>
                    </div>
                  </m.article>
                )}
              </AnimatePresence>
            </div>
          </EdgeBlurMarqueeHero>
        </div>

        {/* Collapsible Compact Press-Pass Index (On-Demand Only — Hairline Ledger) */}
        <AnimatePresence initial={false}>
          {showIndex && (
            <m.div
              id="events-log"
              key="events-index-drawer"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="overflow-hidden border-t border-[var(--ea-hairline)] bg-[var(--ea-paper)]/70"
            >
              <div className="editorial-wrap py-10 sm:py-14">
                <div className="mb-4 flex items-baseline justify-between gap-4 border-b border-[var(--ea-hairline)] pb-4">
                  <h3 className="font-editorial-display m-0 text-[1.25rem] font-black text-[var(--ea-ink)]">
                    {events.logHeading}
                  </h3>
                  <span className="font-editorial-mono tnum text-[0.8rem] font-semibold text-[var(--ea-accent)]">
                    {String(filteredEvents.length).padStart(2, '0')} ·{' '}
                    {events.logCountLabel}
                  </span>
                </div>

                <div className="grid grid-cols-1 divide-y divide-[var(--ea-hairline)] md:grid-cols-2 md:gap-x-10">
                  {filteredEvents.map((ev, idx) => {
                    const isSelected = selectedId === ev.id;
                    return (
                      <button
                        key={ev.id}
                        type="button"
                        onClick={() => {
                          setSelectedId(ev.id);
                          document
                            .getElementById('events')
                            ?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className={`flex cursor-pointer items-center gap-4 border-0 py-4 text-start transition-colors ${
                          isSelected
                            ? 'bg-[var(--ea-sheet)] px-3'
                            : 'bg-transparent hover:bg-[var(--ea-sheet)]/60'
                        }`}
                      >
                        <img
                          src={`${normalizedBase}images/events/${ev.image}`}
                          alt={ev.title}
                          className="h-13 w-18 shrink-0 rounded-lg object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2 text-[0.75rem]">
                            <span className="font-editorial-mono tnum font-semibold text-[var(--ea-accent)]">
                              {String(idx + 1).padStart(2, '0')} · {ev.date}
                            </span>
                            <span className="truncate text-[var(--ea-muted)]">
                              {ev.city}
                            </span>
                          </div>
                          <div className="mt-0.5 truncate text-[0.95rem] font-bold text-[var(--ea-ink)]">
                            {ev.title}
                          </div>
                          <div className="mt-0.5 truncate text-[0.8rem] font-medium text-[var(--ea-accent-2)]">
                            {ev.role} · {ev.venue}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </section>
    </LazyMotion>
  );
}
