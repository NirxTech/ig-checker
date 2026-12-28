import { BookOpen, CalendarRange, FileArchive, FileJson, SlidersHorizontal } from 'lucide-react';
import type { TranslationBundle } from '../i18n/translations';
import { Reveal } from './Reveal';
import { useInViewReveal } from '../hooks/useInViewReveal';

interface GuideSectionProps {
  t: TranslationBundle;
  onOpenGuide: () => void;
}

const HIGHLIGHT_ICONS = [SlidersHorizontal, CalendarRange, FileJson, FileArchive];

export function GuideSection({ t, onOpenGuide }: GuideSectionProps) {
  const { ref: lineRef, visible: lineVisible } = useInViewReveal();
  const highlights = [
    t.guide.steps[6], // Step 7
    t.guide.steps[7], // Step 8
    t.guide.steps[8], // Step 9 (JSON)
    t.guide.steps[12], // Step 13 (Extract ZIP)
  ].filter(Boolean);

  return (
    <section
      id="panduan"
      aria-labelledby="guide-section-heading"
      className="scroll-mt-20 border-y border-[var(--border-hairline)] bg-[var(--bg-surface)] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <Reveal variant="slide-left" className="lg:col-span-5">
            <h2
              id="guide-section-heading"
              className="text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl"
            >
              {t.guide.sectionTitle}
            </h2>

            {/* Progressive line draw accent triggered on scroll */}
            <div ref={lineRef} className="mt-4 h-[2px] w-16 overflow-hidden rounded-full bg-[var(--bg-subtle)]">
              <div
                data-visible={lineVisible ? 'true' : 'false'}
                className="line-draw-bar h-full w-full bg-[var(--accent-primary)]"
              />
            </div>

            <p className="mt-4 max-w-prose text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
              {t.guide.sectionSubtitle}
            </p>
            <button
              type="button"
              onClick={onOpenGuide}
              className="btn-press mt-6 inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#3157D5] px-5 text-sm font-semibold text-white hover:bg-[#2546B8] dark:bg-[#88A8FF] dark:text-[#0F1724] dark:hover:bg-[#A5BEFF]"
            >
              <BookOpen className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              <span>{t.guide.openModalButton}</span>
            </button>
          </Reveal>

          <ol className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-7">
            {highlights.map((step, idx) => {
              if (!step) return null;
              const isJsonStep = step.number === 9;
              const StepIcon = HIGHLIGHT_ICONS[idx] ?? FileJson;
              return (
                <li key={step.number}>
                  <Reveal variant="zoom-in" delayMs={idx * 110} className="h-full">
                    <div
                      className={`product-card h-full rounded-2xl border p-4 sm:p-5 ${
                        isJsonStep
                          ? 'border-amber-300 bg-amber-50/75 dark:border-amber-700/70 dark:bg-amber-950/35'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <StepIcon
                          className={`h-5 w-5 shrink-0 ${
                            isJsonStep
                              ? 'text-amber-700 dark:text-amber-300'
                              : 'text-[var(--accent-primary)]'
                          }`}
                          strokeWidth={1.9}
                          aria-hidden="true"
                        />
                        <h3 className="text-sm font-semibold text-[var(--ink-primary)] sm:text-base">
                          {step.title}
                        </h3>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[var(--ink-muted)] sm:text-sm">
                        {step.summary}
                      </p>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
