import { useEffect, useRef } from 'react';
import {
  ArrowUpRight,
  AtSign,
  CheckCircle2,
  Code2,
  Coffee,
  FolderGit2,
  Globe,
  ShieldCheck,
  X,
} from 'lucide-react';
import type { TranslationBundle } from '../i18n/translations';
import { FollbackLogo } from './FollbackLogo';

interface AboutPanelProps {
  isOpen: boolean;
  t: TranslationBundle;
  onClose: () => void;
}

const DEVELOPER_LINKS = [
  { key: 'portfolio' as const, href: 'https://porto-zahran.pages.dev', Icon: Globe },
  { key: 'github' as const, href: 'https://github.com/NirxTech', Icon: Code2 },
  { key: 'instagram' as const, href: 'https://www.instagram.com/_aseptampan/', Icon: AtSign },
  { key: 'repository' as const, href: 'https://github.com/NirxTech/ig-checker', Icon: FolderGit2 },
];

const SAWERIA_URL = 'https://saweria.co/NirxTech';

export function AboutPanel({ isOpen, t, onClose }: AboutPanelProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === 'Tab' && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])',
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
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="animate-backdrop fixed inset-0 z-50 flex items-end justify-end bg-[#0F1724]/60 sm:items-stretch"
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="about-panel-title"
        aria-describedby="about-panel-subtitle"
        className="animate-sheet-mobile sm:animate-drawer-desktop flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-2xl border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-2xl sm:max-h-dvh sm:max-w-lg sm:rounded-none sm:border-t-0 sm:border-l"
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-3 border-b border-[var(--border-hairline)] px-5 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <FollbackLogo variant="mark" />
            <div>
              <h2 id="about-panel-title" className="text-lg font-bold text-[var(--ink-primary)]">
                {t.about.panelTitle}
              </h2>
              <p id="about-panel-subtitle" className="text-xs text-[var(--ink-muted)]">
                {t.about.panelSubtitle}
              </p>
            </div>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={t.about.closePanel}
            className="btn-press inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-subtle)] text-[var(--ink-primary)] hover:bg-[var(--border-hairline)]"
          >
            <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable content with staggered reveal */}
        <div className="flex-1 space-y-6 overflow-y-auto overscroll-contain px-5 py-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] sm:px-6">
          <div className="animate-row-enter flex items-center gap-3.5" style={{ animationDelay: '70ms' }}>
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[#182233] p-2.5 dark:bg-[#0F1724]">
              <img
                src="/brand/zahran-mark.svg"
                alt="Zahran mark"
                width={28}
                height={28}
                className="h-7 w-7 object-contain"
              />
            </div>
            <div>
              <p className="text-base font-bold text-[var(--ink-primary)]">Muhammad Zahran</p>
              <p className="text-xs text-[var(--ink-muted)] sm:text-sm">
                {t.about.role} · {t.about.university}
              </p>
            </div>
          </div>

          <blockquote
            className="animate-row-enter space-y-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 text-sm leading-relaxed text-[var(--ink-primary)] sm:p-5"
            style={{ animationDelay: '150ms' }}
          >
            {t.about.storyParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
            <footer className="pt-1 text-sm font-semibold text-[var(--ink-secondary)]">
              <span>— </span>
              <a
                href="https://www.instagram.com/_aseptampan/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram @_aseptampan"
                className="link-underline text-[var(--accent-primary)] transition-colors duration-200 hover:text-[var(--accent-primary-hover)]"
              >
                {t.about.storyHandle}
              </a>
            </footer>
          </blockquote>

          <div className="animate-row-enter" style={{ animationDelay: '230ms' }}>
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              {t.about.linksTitle}
            </p>
            <div className="mt-2.5 grid grid-cols-1 gap-2 min-[420px]:grid-cols-2">
              {DEVELOPER_LINKS.map(({ key, href, Icon }) => (
                <a
                  key={key}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-press group flex min-h-11 items-center justify-between gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 text-sm font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                >
                  <span className="inline-flex min-w-0 items-center gap-2">
                    <Icon className="h-4 w-4 shrink-0 opacity-80" strokeWidth={1.9} aria-hidden="true" />
                    <span className="truncate">{t.about[key]}</span>
                  </span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 shrink-0 opacity-60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Voluntary Saweria Support */}
          <div
            className="animate-row-enter rounded-xl border border-[#A8C8FF]/80 bg-[var(--bg-accent-soft)] p-4 sm:p-5 dark:border-[#88A8FF]/35"
            style={{ animationDelay: '310ms' }}
          >
            <div className="flex items-start gap-3">
              <Coffee
                className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-primary)]"
                strokeWidth={2}
                aria-hidden="true"
              />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold text-[var(--ink-primary)]">{t.about.saweriaTitle}</p>
                <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
                  {t.about.saweriaText}
                </p>
                <a
                  href={SAWERIA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-press group mt-3.5 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#3157D5] px-4 text-sm font-semibold text-white hover:bg-[#2546B8] dark:bg-[#88A8FF] dark:text-[#0F1724] dark:hover:bg-[#A5BEFF]"
                >
                  <Coffee className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  <span>{t.about.saweriaButton}</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 opacity-80 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </a>
                <p className="mt-2 text-xs text-[var(--ink-muted)]">{t.about.saweriaNote}</p>
              </div>
            </div>
          </div>

          {/* Privacy Architecture */}
          <div
            className="animate-row-enter border-t border-[var(--border-hairline)] pt-5"
            style={{ animationDelay: '390ms' }}
          >
            <div className="flex items-center gap-2">
              <ShieldCheck
                className="h-5 w-5 shrink-0 text-emerald-700 dark:text-emerald-400"
                strokeWidth={2}
                aria-hidden="true"
              />
              <h3 className="text-base font-bold text-[var(--ink-primary)]">
                {t.about.privacyTitle}
              </h3>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[var(--ink-muted)] sm:text-sm">
              {t.about.privacyLead}
            </p>
            <ul className="mt-3.5 space-y-2.5">
              {t.about.privacyPoints.map((point, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--ink-primary)] sm:text-sm"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="rounded-xl bg-[var(--bg-subtle)] p-3.5 text-xs leading-relaxed text-[var(--ink-muted)]">
            {t.faq.disclaimer}
          </p>
        </div>
      </div>
    </div>
  );
}
