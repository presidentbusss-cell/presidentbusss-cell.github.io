import { useState, type FormEvent } from 'react';
import { AnimatePresence, domAnimation, LazyMotion, m } from 'motion/react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import type { Locale, PortfolioContent } from '@/data/portfolio';
import { InkButton } from '@/components/ui/elias-author-hero';
import { siteConfig } from '@/config/site';

interface ContactStudioProps {
  locale: Locale;
  contact: PortfolioContent['contact'];
  baseUrl: string;
}

const EASE = [0.16, 1, 0.3, 1] as const;

export default function ContactStudio({
  locale,
  contact,
  baseUrl,
}: ContactStudioProps) {
  const [dossierId, setDossierId] = useState<'resume' | 'cv'>('resume');
  const [copied, setCopied] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(contact.topics[0]);
  const [message, setMessage] = useState('');
  const [botField, setBotField] = useState('');
  const [status, setStatus] = useState<
    'idle' | 'submitting' | 'success' | 'fallback' | 'error' | 'validation'
  >('idle');

  const activeDossier =
    contact.dossiers.find((d) => d.id === dossierId) ?? contact.dossiers[0];

  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const pdfHref = `${normalizedBase}${activeDossier.filePath}`;

  const formReady =
    name.trim().length > 0 &&
    email.trim().includes('@') &&
    message.trim().length >= 4;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${siteConfig.email}`;
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (botField.trim()) return;

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();
    if (!cleanName || !cleanEmail.includes('@') || cleanMessage.length < 4) {
      setStatus('validation');
      return;
    }

    if (!siteConfig.pageclipApiKey) {
      const subject = encodeURIComponent(`[${topic}] ${cleanName}`);
      const body = encodeURIComponent(
        `${cleanMessage}\n\nFrom: ${cleanName} (${cleanEmail})`
      );
      setStatus('fallback');
      window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus('submitting');
    try {
      const endpoint = `https://send.pageclip.co/${siteConfig.pageclipApiKey}/${siteConfig.pageclipFormName}`;
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          topic,
          message: cleanMessage,
          locale,
        }),
      });
      if (!res.ok) throw new Error('Pageclip request failed');
      setStatus('success');
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('error');
    }
  };

  const directChannels = [
    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/ahmed-mohamed-5458b637a',
      href: siteConfig.links.linkedin,
    },
    {
      label: locale === 'ar' ? 'منصة سند العلمية' : 'SANAD Scientific Society',
      value: 'sanad-buc.help',
      href: siteConfig.links.sanad,
    },
    {
      label: 'Instagram',
      value: '@_i_ahmed_1_mohamed_i_',
      href: siteConfig.links.instagram,
    },
    ...(siteConfig.links.github
      ? [
          {
            label: 'GitHub',
            value: siteConfig.links.github.replace(/^https?:\/\//, ''),
            href: siteConfig.links.github,
          },
        ]
      : []),
  ];

  return (
    <LazyMotion features={domAnimation}>
      <section
        id="contact"
        className="scroll-mt-12 border-t border-[var(--ea-hairline)] bg-[var(--ea-paper)]/75 py-24 sm:py-32"
      >
        <div className="editorial-wrap">
          <div className="max-w-3xl">
            <h2 className="editorial-heading m-0 text-[var(--ea-ink)]">
              {contact.heading}
            </h2>
            <p className="mt-4 mb-0 max-w-[64ch] text-[1.0625rem] font-normal text-[var(--ea-muted)]">
              {contact.intro}
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="space-y-8 lg:col-span-5">
              <div className="editorial-paper-sheet rounded-2xl p-7 sm:p-8">
                <h3 className="font-editorial-display m-0 text-[1.2rem] font-black tracking-[-0.02em] text-[var(--ea-ink)]">
                  {contact.dossierHeading}
                </h3>

                <div
                  className="mt-4 inline-flex flex-wrap items-center gap-1 rounded-full border border-[var(--ea-hairline)] bg-[var(--ea-paper)] p-1"
                  role="tablist"
                  aria-label={contact.dossierHeading}
                >
                  {contact.dossiers.map((doc) => {
                    const active = dossierId === doc.id;
                    return (
                      <button
                        key={doc.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setDossierId(doc.id)}
                        className={`relative cursor-pointer rounded-full border-0 px-3.5 py-1.5 text-[0.8125rem] font-semibold transition-colors duration-200 ${
                          active
                            ? 'text-[var(--ea-page)]'
                            : 'bg-transparent text-[var(--ea-muted)] hover:text-[var(--ea-ink)]'
                        }`}
                      >
                        {active && (
                          <m.span
                            layoutId={`dossier-pill-${locale}`}
                            transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                            className="absolute inset-0 rounded-full bg-[var(--ea-ink)]"
                          />
                        )}
                        <span className="relative z-10">{doc.label}</span>
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait">
                  <m.div
                    key={activeDossier.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25, ease: EASE }}
                    className="mt-6"
                  >
                    <p className="m-0 text-[0.985rem] font-normal text-[var(--ea-muted)]">
                      {activeDossier.subtitle}
                    </p>

                    <ul className="mt-4 mb-0 list-disc space-y-2 ps-5 text-[0.9375rem] text-[var(--ea-muted)]">
                      {activeDossier.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>

                    <div className="mt-7">
                      <InkButton
                        label={contact.downloadButton}
                        href={pdfHref}
                        download={activeDossier.filename}
                        icon="up-right"
                      />
                    </div>
                  </m.div>
                </AnimatePresence>
              </div>

              <div className="border-t border-[var(--ea-hairline)] pt-6">
                <h3 className="font-editorial-display m-0 text-[1.1rem] font-black tracking-[-0.02em] text-[var(--ea-ink)]">
                  {contact.directLinksHeading}
                </h3>

                <div className="mt-4 divide-y divide-[var(--ea-hairline)]">
                  <div className="flex flex-wrap items-center justify-between gap-3 py-3.5">
                    <div className="min-w-0">
                      <div className="text-[0.8125rem] text-[var(--ea-muted)]">
                        {locale === 'ar' ? 'البريد الإلكتروني' : 'Email'}
                      </div>
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="font-editorial-mono break-all text-[0.9rem] font-medium text-[var(--ea-ink)] no-underline hover:text-[var(--ea-accent)] sm:text-[0.95rem]"
                      >
                        {siteConfig.email}
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-[var(--ea-border-strong)] bg-[var(--ea-sheet)] px-3.5 py-1.5 text-[0.8125rem] font-semibold text-[var(--ea-ink)] transition-colors duration-200 hover:border-[var(--ea-accent)] hover:text-[var(--ea-accent)]"
                    >
                      {copied ? (
                        <>
                          <Check
                            className="h-3.5 w-3.5 text-[var(--ea-success)]"
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                          <span>{contact.copiedEmail}</span>
                        </>
                      ) : (
                        <>
                          <Copy
                            className="h-3.5 w-3.5"
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                          <span>{contact.copyEmail}</span>
                        </>
                      )}
                    </button>
                  </div>

                  {directChannels.map((channel) => (
                    <a
                      key={channel.label}
                      href={channel.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-4 py-3.5 text-[var(--ea-ink)] no-underline transition-colors duration-200 hover:text-[var(--ea-accent)]"
                    >
                      <div className="min-w-0">
                        <div className="text-[0.8125rem] text-[var(--ea-muted)]">
                          {channel.label}
                        </div>
                        <div className="truncate text-[1rem] font-medium">
                          {channel.value}
                        </div>
                      </div>
                      <ArrowUpRight
                        strokeWidth={1.75}
                        className="h-4 w-4 shrink-0 text-[var(--ea-muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--ea-accent)]"
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="editorial-paper-sheet relative rounded-2xl p-7 sm:p-10 lg:col-span-7"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-editorial-display m-0 text-[1.5rem] font-black tracking-[-0.02em] text-[var(--ea-ink)]">
                  {contact.formHeading}
                </h3>

                <span
                  aria-hidden="true"
                  className={`grid h-15 w-15 shrink-0 place-items-center rounded-full border-2 border-[var(--ea-accent)] text-center text-[0.65rem] font-bold tracking-[0.12em] uppercase transition-[transform,opacity,background-color,color] duration-300 ${
                    status === 'success' || status === 'fallback'
                      ? 'rotate-0 scale-95 bg-[var(--ea-accent)] text-[#f6f4f0] opacity-100'
                      : formReady
                        ? 'rotate-12 bg-transparent text-[var(--ea-accent)] opacity-100'
                        : 'rotate-12 bg-transparent text-[var(--ea-accent)] opacity-40'
                  }`}
                >
                  {locale === 'ar' ? 'إرسال' : 'POST'}
                </span>
              </div>

              <input
                type="text"
                name="_gotcha"
                tabIndex={-1}
                autoComplete="off"
                value={botField}
                onChange={(e) => setBotField(e.target.value)}
                className="hidden"
                aria-hidden="true"
              />

              <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[0.84rem] font-semibold text-[var(--ea-ink)]"
                  >
                    {contact.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={contact.namePlaceholder}
                    className="mt-2 w-full rounded-none border-0 border-b border-[var(--ea-border-strong)] bg-transparent px-0 py-2.5 text-[1rem] text-[var(--ea-ink)] placeholder:text-[var(--ea-muted)]/85 focus:border-[var(--ea-accent)] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[0.84rem] font-semibold text-[var(--ea-ink)]"
                  >
                    {contact.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={contact.emailPlaceholder}
                    className="mt-2 w-full rounded-none border-0 border-b border-[var(--ea-border-strong)] bg-transparent px-0 py-2.5 text-[1rem] text-[var(--ea-ink)] placeholder:text-[var(--ea-muted)]/85 focus:border-[var(--ea-accent)] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-6">
                <label
                  htmlFor="contact-topic"
                  className="block text-[0.84rem] font-semibold text-[var(--ea-ink)]"
                >
                  {contact.topicLabel}
                </label>
                <select
                  id="contact-topic"
                  name="topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="mt-2 w-full rounded-none border-0 border-b border-[var(--ea-border-strong)] bg-[var(--ea-sheet)] px-0 py-2.5 text-[1rem] text-[var(--ea-ink)] focus:border-[var(--ea-accent)] focus:outline-none"
                >
                  {contact.topics.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mt-6">
                <label
                  htmlFor="contact-message"
                  className="block text-[0.84rem] font-semibold text-[var(--ea-ink)]"
                >
                  {contact.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={contact.messagePlaceholder}
                  className="mt-2 w-full resize-y rounded-none border-0 border-b border-[var(--ea-border-strong)] bg-transparent px-0 py-2.5 text-[1rem] leading-relaxed text-[var(--ea-ink)] placeholder:text-[var(--ea-muted)]/85 focus:border-[var(--ea-accent)] focus:outline-none"
                />
              </div>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <InkButton
                  type="submit"
                  disabled={status === 'submitting'}
                  label={
                    status === 'submitting'
                      ? contact.submittingLabel
                      : contact.submitLabel
                  }
                  icon="right"
                />

                <span className="text-[0.875rem] text-[var(--ea-muted)]">
                  {siteConfig.location[locale]}
                </span>
              </div>

              {status === 'success' && (
                <p role="status" className="mt-5 mb-0 text-[0.9375rem] font-medium text-[var(--ea-success)]">
                  {contact.successMessage}
                </p>
              )}
              {status === 'fallback' && (
                <p role="status" className="mt-5 mb-0 text-[0.9375rem] font-medium text-[var(--ea-success)]">
                  {contact.fallbackSuccessMessage}
                </p>
              )}
              {status === 'validation' && (
                <p role="alert" className="mt-5 mb-0 text-[0.9375rem] font-medium text-[var(--ea-error)]">
                  {contact.validationError}
                </p>
              )}
              {status === 'error' && (
                <p role="alert" className="mt-5 mb-0 text-[0.9375rem] font-medium text-[var(--ea-error)]">
                  {contact.errorMessage}
                </p>
              )}
            </form>
          </div>
        </div>
      </section>
    </LazyMotion>
  );
}
