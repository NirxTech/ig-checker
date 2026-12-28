import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CalendarRange,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  FileArchive,
  FileJson,
  FolderOpen,
  Mail,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Upload,
  UserCircle,
  X,
} from 'lucide-react';
import type { GuideStepContent, TranslationBundle } from '../i18n/translations';

interface InteractiveGuideModalProps {
  isOpen: boolean;
  t: TranslationBundle;
  onClose: () => void;
}

function StepIconBadge({ iconKey }: { iconKey: GuideStepContent['iconKey'] }) {
  const isCritical = iconKey === 'json_format';
  const isSecurity = iconKey === 'start_export';

  const containerTone = isCritical
    ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-200'
    : isSecurity
      ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
      : 'border-[var(--border-hairline)] bg-[var(--bg-accent-soft)] text-[var(--accent-primary)]';

  const iconMap: Record<GuideStepContent['iconKey'], React.ReactNode> = {
    profile: <UserCircle className="h-6 w-6" strokeWidth={1.9} />,
    accounts_center: <Settings className="h-6 w-6" strokeWidth={1.9} />,
    permissions: <FolderOpen className="h-6 w-6" strokeWidth={1.9} />,
    create_export: <Download className="h-6 w-6" strokeWidth={1.9} />,
    device: <Smartphone className="h-6 w-6" strokeWidth={1.9} />,
    email: <Mail className="h-6 w-6" strokeWidth={1.9} />,
    customize: <SlidersHorizontal className="h-6 w-6" strokeWidth={1.9} />,
    date_range: <CalendarRange className="h-6 w-6" strokeWidth={1.9} />,
    json_format: <FileJson className="h-6 w-6" strokeWidth={2} />,
    start_export: <ShieldCheck className="h-6 w-6" strokeWidth={1.9} />,
    wait: <Clock className="h-6 w-6" strokeWidth={1.9} />,
    download: <Download className="h-6 w-6" strokeWidth={1.9} />,
    extract: <FileArchive className="h-6 w-6" strokeWidth={1.9} />,
    select_files: <Upload className="h-6 w-6" strokeWidth={1.9} />,
    analyze: <CheckCircle2 className="h-6 w-6" strokeWidth={1.9} />,
  };

  return (
    <div
      aria-hidden="true"
      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${containerTone}`}
    >
      {iconMap[iconKey]}
    </div>
  );
}

export function InteractiveGuideModal({ isOpen, t, onClose }: InteractiveGuideModalProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [direction, setDirection] = useState<'forward' | 'backward'>('forward');
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const steps = t.guide.steps;
  const currentStep = steps[stepIndex] ?? steps[0];

  const goToStep = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(nextIdx, steps.length - 1));
    setDirection(clamped >= stepIndex ? 'forward' : 'backward');
    setStepIndex(clamped);
  };

  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === 'ArrowRight') {
        setDirection('forward');
        setStepIndex((prev) => Math.min(prev + 1, steps.length - 1));
      } else if (event.key === 'ArrowLeft') {
        setDirection('backward');
        setStepIndex((prev) => Math.max(prev - 1, 0));
      } else if (event.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (!first || !last) return;
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
      previouslyFocused?.focus();
    };
  }, [isOpen, onClose, steps.length]);

  if (!isOpen || !currentStep) {
    return null;
  }

  const progressPercent = Math.round(((stepIndex + 1) / steps.length) * 100);
  const isFirst = stepIndex === 0;
  const isLast = stepIndex === steps.length - 1;

  return (
    <div
      className="animate-backdrop fixed inset-0 z-50 flex items-end justify-center bg-[#0F1724]/60 sm:items-center sm:p-4"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="guide-modal-title"
        aria-describedby="guide-modal-subtitle"
        className="animate-sheet-mobile flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-2xl sm:max-h-[86dvh] sm:max-w-2xl sm:rounded-2xl"
      >
        <div className="flex items-start justify-between gap-3 border-b border-[var(--border-hairline)] px-5 py-4">
          <div className="min-w-0">
            <h2
              id="guide-modal-title"
              className="text-lg font-bold text-[var(--ink-primary)] sm:text-xl"
            >
              {t.guide.modalTitle}
            </h2>
            <p id="guide-modal-subtitle" className="mt-0.5 text-xs text-[var(--ink-muted)] sm:text-sm">
              {t.guide.stepOf(stepIndex + 1, steps.length)} · {t.guide.modalSubtitle}
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={t.guide.close}
            className="btn-press inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-subtle)] text-[var(--ink-primary)] hover:bg-[var(--border-hairline)]"
          >
            <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        <div className="border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-5 py-3">
          <div
            role="progressbar"
            aria-valuemin={1}
            aria-valuemax={steps.length}
            aria-valuenow={stepIndex + 1}
            aria-label={t.guide.stepOf(stepIndex + 1, steps.length)}
            className="h-2 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]"
          >
            <div
              className="h-full rounded-full bg-[var(--accent-primary)] transition-[width] duration-450 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div role="tablist" aria-label="Guide steps" className="mt-3 flex flex-wrap gap-1.5">
            {steps.map((step, idx) => {
              const active = idx === stepIndex;
              const visited = idx < stepIndex;
              const isJsonStep = step.number === 9;
              return (
                <button
                  key={step.number}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={t.guide.jumpToStep(step.number)}
                  onClick={() => goToStep(idx)}
                  className={`btn-press inline-flex h-8 min-w-8 items-center justify-center rounded-lg px-2 text-xs font-semibold tabular-nums ${
                    active
                      ? 'bg-[#3157D5] text-white dark:bg-[#88A8FF] dark:text-[#0F1724]'
                      : isJsonStep
                        ? 'border border-amber-400 bg-amber-50 text-amber-900 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-200'
                        : visited
                          ? 'bg-[var(--bg-accent-soft)] text-[var(--accent-primary)]'
                          : 'border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {step.number}
                </button>
              );
            })}
          </div>
        </div>

        <div
          key={currentStep.number}
          className={`${
            direction === 'forward' ? 'animate-step-forward' : 'animate-step-backward'
          } flex-1 overflow-y-auto overscroll-contain px-5 py-5`}
        >
          <div className="flex items-start gap-4">
            <StepIconBadge iconKey={currentStep.iconKey} />
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[var(--accent-primary)] tabular-nums">
                {t.guide.stepOf(currentStep.number, steps.length)}
              </p>
              <h3 className="mt-1 text-xl font-bold text-[var(--ink-primary)]">
                {currentStep.title}
              </h3>
              <p className="mt-1 text-sm text-[var(--ink-muted)]">{currentStep.summary}</p>
            </div>
          </div>

          <ol className="mt-5 space-y-2.5">
            {currentStep.details.map((line, index) => (
              <li
                key={index}
                className="flex items-start gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/75 p-3.5 text-sm leading-relaxed text-[var(--ink-primary)]"
              >
                <span
                  aria-hidden="true"
                  className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--bg-surface)] text-xs font-bold text-[var(--accent-primary)] tabular-nums"
                >
                  {index + 1}
                </span>
                <span>{line}</span>
              </li>
            ))}
          </ol>

          {currentStep.callout && (
            <div
              className={`mt-4 flex items-start gap-3 rounded-xl border p-4 text-sm ${
                currentStep.callout.tone === 'critical'
                  ? 'border-amber-300 bg-amber-50 text-amber-950 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-100'
                  : currentStep.callout.tone === 'security'
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-100'
                    : 'border-[var(--border-strong)] bg-[var(--bg-accent-soft)] text-[var(--ink-primary)]'
              }`}
            >
              {currentStep.callout.tone === 'critical' ? (
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700 dark:text-amber-300" strokeWidth={2} aria-hidden="true" />
              ) : currentStep.callout.tone === 'security' ? (
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700 dark:text-emerald-400" strokeWidth={2} aria-hidden="true" />
              ) : (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-primary)]" strokeWidth={2} aria-hidden="true" />
              )}
              <div>
                <p className="font-semibold">{currentStep.callout.label}</p>
                <p className="mt-0.5 leading-relaxed opacity-90">{currentStep.callout.text}</p>
              </div>
            </div>
          )}

          <p className="mt-5 text-xs leading-relaxed text-[var(--ink-muted)]">
            {t.guide.variationNote}
          </p>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-3.5 pb-[calc(0.875rem+env(safe-area-inset-bottom))]">
          <button
            type="button"
            disabled={isFirst}
            onClick={() => goToStep(stepIndex - 1)}
            className="btn-press inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 text-sm font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)] disabled:opacity-45"
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            <span>{t.guide.previous}</span>
          </button>

          {isLast ? (
            <button
              type="button"
              onClick={onClose}
              className="btn-press inline-flex min-h-11 items-center justify-center rounded-xl bg-[#3157D5] px-5 text-sm font-semibold text-white hover:bg-[#2546B8] dark:bg-[#88A8FF] dark:text-[#0F1724]"
            >
              {t.guide.finish}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => goToStep(stepIndex + 1)}
              className="btn-press inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-[#3157D5] px-5 text-sm font-semibold text-white hover:bg-[#2546B8] dark:bg-[#88A8FF] dark:text-[#0F1724]"
            >
              <span>{t.guide.next}</span>
              <ChevronRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
