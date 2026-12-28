import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { BookOpen, Menu, Moon, Sun, X } from 'lucide-react';
import type { Language, TranslationBundle } from '../i18n/translations';
import type { ThemeMode } from '../hooks/useTheme';
import { FollbackLogo } from './FollbackLogo';

export type NavSection = 'home' | 'guide' | 'about' | 'faq';

interface HeaderProps {
  t: TranslationBundle;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  activeNav: NavSection;
  onSelectNav: (nav: NavSection) => void;
  onOpenAbout: () => void;
  onOpenGuide: () => void;
}

export function Header({
  t,
  language,
  onLanguageChange,
  theme,
  onToggleTheme,
  activeNav,
  onSelectNav,
  onOpenAbout,
  onOpenGuide,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const navContainerRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Record<NavSection, HTMLElement | null>>({
    home: null,
    guide: null,
    about: null,
    faq: null,
  });
  const [indicator, setIndicator] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });

  useEffect(() => {
    const updateScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 24) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, scrollTop / docHeight)));
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileMenuOpen]);

  useLayoutEffect(() => {
    const updateIndicator = () => {
      const container = navContainerRef.current;
      const activeEl = itemRefs.current[activeNav];
      if (!container || !activeEl) return;
      const containerRect = container.getBoundingClientRect();
      const itemRect = activeEl.getBoundingClientRect();
      setIndicator({
        left: itemRect.left - containerRect.left,
        width: itemRect.width,
        ready: itemRect.width > 0,
      });
    };

    updateIndicator();
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [activeNav, language]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 pt-[env(safe-area-inset-top)] backdrop-blur-[6px]">
        {/* Subtle Cobalt reading/scroll progress bar */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[var(--accent-primary)] transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />

        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-3.5 sm:gap-4 sm:px-6">
          {/* Left: Enlarged prominent follback brand within compact 64px header */}
          <a
            href="#beranda"
            onClick={() => onSelectNav('home')}
            aria-label="follback, Instagram Follower Analyzer"
            className="follback-brand inline-flex min-h-11 shrink-0 items-center rounded-lg py-0.5 pr-1 no-underline"
          >
            <span className="hidden sm:inline-flex">
              <FollbackLogo variant="full" />
            </span>
            <span className="inline-flex sm:hidden">
              <FollbackLogo variant="compact" />
            </span>
          </a>

          {/* Center: Desktop navigation with animated Cobalt indicator */}
          <nav aria-label="Main navigation" className="hidden md:block">
            <div ref={navContainerRef} className="relative flex items-center gap-1">
              {indicator.ready && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-1 h-[2.5px] rounded-full bg-[var(--accent-primary)] transition-[transform,width] duration-350 ease-out"
                  style={{
                    width: `${indicator.width}px`,
                    transform: `translateX(${indicator.left}px)`,
                  }}
                />
              )}

              <a
                ref={(el) => {
                  itemRefs.current.home = el;
                }}
                href="#beranda"
                onClick={() => onSelectNav('home')}
                className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors duration-200 ${
                  activeNav === 'home'
                    ? 'text-[var(--accent-primary)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {t.nav.home}
              </a>

              <a
                ref={(el) => {
                  itemRefs.current.guide = el;
                }}
                href="#panduan"
                onClick={() => onSelectNav('guide')}
                className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors duration-200 ${
                  activeNav === 'guide'
                    ? 'text-[var(--accent-primary)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {t.nav.guide}
              </a>

              <button
                ref={(el) => {
                  itemRefs.current.about = el;
                }}
                type="button"
                onClick={() => {
                  onSelectNav('about');
                  onOpenAbout();
                }}
                className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors duration-200 ${
                  activeNav === 'about'
                    ? 'text-[var(--accent-primary)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {t.nav.about}
              </button>

              <a
                ref={(el) => {
                  itemRefs.current.faq = el;
                }}
                href="#faq"
                onClick={() => onSelectNav('faq')}
                className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors duration-200 ${
                  activeNav === 'faq'
                    ? 'text-[var(--accent-primary)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {t.nav.faq}
              </a>
            </div>
          </nav>

          {/* Right: Language switcher, Theme switcher, Mobile Menu */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {/* Desktop/Tablet segmented ID / EN */}
            <div
              role="group"
              aria-label="Language switcher"
              className="hidden items-center gap-0.5 rounded-lg bg-[var(--bg-subtle)] p-0.5 sm:inline-flex"
            >
              <button
                type="button"
                onClick={() => onLanguageChange('id')}
                aria-pressed={language === 'id'}
                className={`btn-press min-h-9 min-w-9 rounded-md px-2.5 text-xs font-semibold ${
                  language === 'id'
                    ? 'bg-[#3157D5] text-white dark:bg-[#88A8FF] dark:text-[#0F1724]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => onLanguageChange('en')}
                aria-pressed={language === 'en'}
                className={`btn-press min-h-9 min-w-9 rounded-md px-2.5 text-xs font-semibold ${
                  language === 'en'
                    ? 'bg-[#3157D5] text-white dark:bg-[#88A8FF] dark:text-[#0F1724]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                EN
              </button>
            </div>

            {/* Compact mobile ID/EN toggle */}
            <button
              type="button"
              onClick={() => onLanguageChange(language === 'id' ? 'en' : 'id')}
              aria-label={language === 'id' ? 'Switch language to English' : 'Ganti bahasa ke Indonesia'}
              className="btn-press inline-flex h-11 min-w-10 items-center justify-center rounded-lg px-2 text-xs font-bold text-[var(--accent-primary)] hover:bg-[var(--bg-subtle)] sm:hidden"
            >
              {language.toUpperCase()}
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? t.nav.themeToLight : t.nav.themeToDark}
              className="btn-press group inline-flex h-11 w-11 items-center justify-center rounded-lg text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]"
            >
              <span className="inline-flex transition-transform duration-350 ease-out group-active:rotate-45">
                {theme === 'dark' ? (
                  <Sun className="h-[18px] w-[18px] text-[#A8C8FF]" strokeWidth={1.9} aria-hidden="true" />
                ) : (
                  <Moon className="h-[18px] w-[18px] text-[#3157D5]" strokeWidth={1.9} aria-hidden="true" />
                )}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-sheet"
              aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
              className="btn-press inline-flex h-11 items-center justify-center gap-1.5 rounded-lg bg-[var(--bg-subtle)] px-3 text-xs font-semibold text-[var(--ink-primary)] md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              )}
              <span>Menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Deliberate Mobile Navigation Bottom Sheet */}
      {mobileMenuOpen && (
        <div
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setMobileMenuOpen(false);
            }
          }}
          className="animate-backdrop fixed inset-0 z-50 flex items-end bg-[#0F1724]/55 md:hidden"
        >
          <nav
            id="mobile-nav-sheet"
            aria-label="Mobile navigation"
            className="animate-sheet-mobile w-full rounded-t-2xl border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 pt-3 pb-[calc(1.25rem+env(safe-area-inset-bottom))] shadow-2xl"
          >
            <div aria-hidden="true" className="mx-auto mb-3 h-1 w-10 rounded-full bg-[var(--border-strong)]" />

            <div className="mb-3 flex items-center justify-between px-1">
              <FollbackLogo variant="compact" />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label={t.nav.closeMenu}
                className="btn-press inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--bg-subtle)] text-[var(--ink-primary)]"
              >
                <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-col gap-1">
              <a
                href="#beranda"
                onClick={() => {
                  onSelectNav('home');
                  setMobileMenuOpen(false);
                }}
                className={`flex min-h-12 items-center rounded-xl px-3.5 text-sm font-semibold ${
                  activeNav === 'home'
                    ? 'bg-[var(--bg-accent-soft)] text-[var(--accent-primary)]'
                    : 'text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]'
                }`}
              >
                {t.nav.home}
              </a>
              <a
                href="#panduan"
                onClick={() => {
                  onSelectNav('guide');
                  setMobileMenuOpen(false);
                }}
                className={`flex min-h-12 items-center rounded-xl px-3.5 text-sm font-semibold ${
                  activeNav === 'guide'
                    ? 'bg-[var(--bg-accent-soft)] text-[var(--accent-primary)]'
                    : 'text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]'
                }`}
              >
                {t.nav.guide}
              </a>
              <button
                type="button"
                onClick={() => {
                  onSelectNav('about');
                  setMobileMenuOpen(false);
                  onOpenAbout();
                }}
                className={`flex min-h-12 items-center rounded-xl px-3.5 text-left text-sm font-semibold ${
                  activeNav === 'about'
                    ? 'bg-[var(--bg-accent-soft)] text-[var(--accent-primary)]'
                    : 'text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]'
                }`}
              >
                {t.nav.about}
              </button>
              <a
                href="#faq"
                onClick={() => {
                  onSelectNav('faq');
                  setMobileMenuOpen(false);
                }}
                className={`flex min-h-12 items-center rounded-xl px-3.5 text-sm font-semibold ${
                  activeNav === 'faq'
                    ? 'bg-[var(--bg-accent-soft)] text-[var(--accent-primary)]'
                    : 'text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]'
                }`}
              >
                {t.nav.faq}
              </a>
            </div>

            <div className="mt-4 border-t border-[var(--border-hairline)] pt-3.5">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenGuide();
                }}
                className="btn-press flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#3157D5] px-4 text-sm font-semibold text-white dark:bg-[#88A8FF] dark:text-[#0F1724]"
              >
                <BookOpen className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                <span>{t.hero.guideButton}</span>
              </button>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
