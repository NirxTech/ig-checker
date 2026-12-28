import { AtSign, Code2, Coffee, Globe } from 'lucide-react';
import type { TranslationBundle } from '../i18n/translations';
import { FollbackLogo } from './FollbackLogo';
import { Reveal } from './Reveal';

interface FooterProps {
  t: TranslationBundle;
  onOpenAbout: () => void;
}

export function Footer({ t, onOpenAbout }: FooterProps) {
  return (
    <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] py-10 pb-[calc(2.5rem+env(safe-area-inset-bottom))]">
      <Reveal variant="fade-up" className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-md space-y-2.5">
          <a
            href="#beranda"
            aria-label="follback, Instagram Follower Analyzer"
            className="follback-brand inline-flex rounded-lg"
          >
            <FollbackLogo variant="full" />
          </a>
          <p className="text-xs leading-relaxed text-[var(--ink-muted)] sm:text-sm">
            {t.footer.tagline}
          </p>
          <p className="text-xs text-[var(--ink-muted)]">{t.footer.disclaimer}</p>
        </div>

        <div className="flex flex-col items-start gap-3 text-sm md:items-end">
          <nav
            aria-label="Footer links"
            className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold text-[var(--ink-secondary)] sm:gap-x-5 sm:text-sm"
          >
            <button
              type="button"
              onClick={onOpenAbout}
              className="link-underline btn-press inline-flex min-h-10 items-center transition-colors duration-200 hover:text-[var(--accent-primary)]"
            >
              {t.footer.aboutLink}
            </button>
            <a
              href="https://porto-zahran.pages.dev"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.footer.portfolioAriaLabel}
              className="link-underline btn-press group inline-flex min-h-10 items-center gap-1.5 transition-colors duration-200 hover:text-[var(--accent-primary)]"
            >
              <Globe
                className="h-4 w-4 shrink-0 transition-transform duration-250 ease-out group-hover:-translate-y-0.5 group-hover:scale-105"
                strokeWidth={1.9}
                aria-hidden="true"
              />
              <span>{t.about.portfolio}</span>
            </a>
            <a
              href="https://www.instagram.com/_aseptampan/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.footer.instagramAriaLabel}
              className="link-underline btn-press group inline-flex min-h-10 items-center gap-1.5 transition-colors duration-200 hover:text-[var(--accent-primary)]"
            >
              <AtSign
                className="h-4 w-4 shrink-0 transition-transform duration-250 ease-out group-hover:-translate-y-0.5 group-hover:scale-105"
                strokeWidth={1.9}
                aria-hidden="true"
              />
              <span>{t.about.instagram}</span>
            </a>
            <a
              href="https://github.com/NirxTech"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.footer.githubAriaLabel}
              className="link-underline btn-press group inline-flex min-h-10 items-center gap-1.5 transition-colors duration-200 hover:text-[var(--accent-primary)]"
            >
              <Code2
                className="h-4 w-4 shrink-0 transition-transform duration-250 ease-out group-hover:-translate-y-0.5 group-hover:scale-105"
                strokeWidth={1.9}
                aria-hidden="true"
              />
              <span>{t.about.github}</span>
            </a>
            <a
              href="https://saweria.co/NirxTech"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.footer.saweriaAriaLabel}
              className="link-underline btn-press group inline-flex min-h-10 items-center gap-1.5 text-[var(--accent-primary)] transition-colors duration-200 hover:text-[var(--accent-primary-hover)]"
            >
              <Coffee
                className="h-4 w-4 shrink-0 transition-transform duration-250 ease-out group-hover:-translate-y-0.5 group-hover:scale-105"
                strokeWidth={1.9}
                aria-hidden="true"
              />
              <span>{t.about.saweriaButton}</span>
            </a>
          </nav>
          <p className="text-xs text-[var(--ink-muted)]">{t.footer.madeBy}</p>
        </div>
      </Reveal>
    </footer>
  );
}
