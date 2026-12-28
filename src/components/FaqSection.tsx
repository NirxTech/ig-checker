import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { TranslationBundle } from '../i18n/translations';
import { Reveal } from './Reveal';

interface FaqSectionProps {
  t: TranslationBundle;
}

export function FaqSection({ t }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(t.faq.items[0]?.id ?? null);

  return (
    <section
      id="faq"
      aria-labelledby="faq-section-heading"
      className="mx-auto max-w-4xl scroll-mt-20 px-4 py-14 sm:px-6 sm:py-16"
    >
      <Reveal variant="clip-up" className="max-w-2xl">
        <h2
          id="faq-section-heading"
          className="text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl"
        >
          {t.faq.sectionTitle}
        </h2>
        <p className="mt-2 text-sm text-[var(--ink-muted)] sm:text-base">
          {t.faq.sectionSubtitle}
        </p>
      </Reveal>

      <Reveal variant="fade-up" delayMs={120}>
        <div className="mt-8 divide-y divide-[var(--border-hairline)] overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          {t.faq.items.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;
            return (
              <div
                key={item.id}
                className={`transition-colors duration-250 ${
                  isOpen ? 'bg-[var(--bg-accent-soft)]/45' : ''
                }`}
              >
                <h3 className="m-0">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId((prev) => (prev === item.id ? null : item.id))}
                    className={`flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold transition-colors hover:bg-[var(--bg-subtle)]/60 sm:text-base ${
                      isOpen ? 'text-[var(--accent-primary)]' : 'text-[var(--ink-primary)]'
                    }`}
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 transition-transform duration-350 ease-out ${
                        isOpen
                          ? 'rotate-180 text-[var(--accent-primary)]'
                          : 'text-[var(--ink-muted)]'
                      }`}
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  data-open={isOpen}
                  className="accordion-panel"
                >
                  <div className="accordion-inner">
                    <p className="px-5 pt-0.5 pb-4 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Reveal>

      <Reveal variant="fade-up" delayMs={180}>
        <div className="mt-6 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 text-xs leading-relaxed text-[var(--ink-muted)] sm:text-sm">
          <span className="font-semibold text-[var(--ink-primary)]">{t.faq.disclaimerLabel}: </span>
          {t.faq.disclaimer}
        </div>
      </Reveal>
    </section>
  );
}
