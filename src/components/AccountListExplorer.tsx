import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDownAZ,
  ArrowUpRight,
  ArrowUpZA,
  Check,
  Copy,
  Download,
  Search,
  X,
} from 'lucide-react';
import type { Language, TranslationBundle } from '../i18n/translations';
import type { AnalysisResult, AnalyzedAccount, ResultCategory, SortDirection } from '../types/instagram';
import { filterAndSortAccounts } from '../lib/relationshipAnalyzer';
import {
  buildCsvContent,
  buildExportFilename,
  buildTxtContent,
  triggerLocalDownload,
} from '../lib/exportUtils';

interface AccountListExplorerProps {
  t: TranslationBundle;
  language: Language;
  analysis: AnalysisResult;
  onNotify: (tone: 'success' | 'error' | 'info', text: string) => void;
}

const PAGE_SIZE = 50;

const CATEGORY_ORDER: ResultCategory[] = [
  'not_following_back',
  'mutual',
  'not_followed_back',
  'all_followers',
  'all_following',
];

function getInitials(username: string): string {
  const cleaned = username.replace(/^[^a-zA-Z0-9]+/, '');
  if (!cleaned) return 'IG';
  return cleaned.slice(0, 2).toUpperCase();
}

function getAvatarTone(relation: AnalyzedAccount['relation']): string {
  switch (relation) {
    case 'mutual':
      return 'bg-[var(--bg-accent-soft)] text-[var(--accent-soft-ink)]';
    case 'not_following_back':
      return 'bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-300';
    case 'not_followed_back':
      return 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300';
  }
}

function getBadgeTone(relation: AnalyzedAccount['relation']): string {
  switch (relation) {
    case 'mutual':
      return 'border-[#A8C8FF]/70 bg-[var(--bg-accent-soft)] text-[var(--accent-soft-ink)] dark:border-[#88A8FF]/35';
    case 'not_following_back':
      return 'border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950/60 dark:text-red-300';
    case 'not_followed_back':
      return 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300';
  }
}

export function AccountListExplorer({
  t,
  language,
  analysis,
  onNotify,
}: AccountListExplorerProps) {
  const [activeCategory, setActiveCategory] = useState<ResultCategory>('not_following_back');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const [copiedUsername, setCopiedUsername] = useState<string | null>(null);

  const tablistRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Record<ResultCategory, HTMLButtonElement | null>>({
    not_following_back: null,
    mutual: null,
    not_followed_back: null,
    all_followers: null,
    all_following: null,
  });
  const [pillStyle, setPillStyle] = useState<{
    left: number;
    top: number;
    width: number;
    height: number;
    ready: boolean;
  }>({ left: 0, top: 0, width: 0, height: 0, ready: false });

  useLayoutEffect(() => {
    const syncIndicator = () => {
      const container = tablistRef.current;
      const activeEl = tabRefs.current[activeCategory];
      if (!container || !activeEl) return;
      setPillStyle({
        left: activeEl.offsetLeft,
        top: activeEl.offsetTop,
        width: activeEl.offsetWidth,
        height: activeEl.offsetHeight,
        ready: activeEl.offsetWidth > 0,
      });
    };

    syncIndicator();
    window.addEventListener('resize', syncIndicator);
    return () => window.removeEventListener('resize', syncIndicator);
  }, [activeCategory, language, analysis]);

  const locale = language === 'id' ? 'id-ID' : 'en-US';
  const categoryList = analysis.categories[activeCategory];

  const filteredList = useMemo(
    () => filterAndSortAccounts(categoryList, searchQuery, sortDirection),
    [categoryList, searchQuery, sortDirection],
  );

  const totalPages = Math.max(1, Math.ceil(filteredList.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);

  const pageItems = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredList.slice(start, start + PAGE_SIZE);
  }, [filteredList, safePage]);

  const handleCategoryChange = (next: ResultCategory) => {
    setActiveCategory(next);
    setCurrentPage(1);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handleCopySingle = async (username: string) => {
    try {
      await navigator.clipboard.writeText(username);
      setCopiedUsername(username);
      onNotify('success', t.toasts.copiedUsername(username));
      window.setTimeout(() => {
        setCopiedUsername((prev) => (prev === username ? null : prev));
      }, 1800);
    } catch {
      onNotify('error', t.toasts.copyFailed);
    }
  };

  const handleCopyList = async () => {
    if (filteredList.length === 0) return;
    try {
      await navigator.clipboard.writeText(buildTxtContent(filteredList));
      onNotify('success', t.toasts.copiedList(filteredList.length));
    } catch {
      onNotify('error', t.toasts.copyFailed);
    }
  };

  const handleExportCsv = () => {
    if (filteredList.length === 0) return;
    const content = buildCsvContent(filteredList, activeCategory);
    const filename = buildExportFilename(activeCategory, 'csv', analysis.mode);
    triggerLocalDownload(content, filename, 'text/csv;charset=utf-8');
    onNotify('success', t.toasts.exportedCsv(filename));
  };

  const handleExportTxt = () => {
    if (filteredList.length === 0) return;
    const content = buildTxtContent(filteredList);
    const filename = buildExportFilename(activeCategory, 'txt', analysis.mode);
    triggerLocalDownload(content, filename, 'text/plain;charset=utf-8');
    onNotify('success', t.toasts.exportedTxt(filename));
  };

  const showRelationBadge = activeCategory === 'all_followers' || activeCategory === 'all_following';

  return (
    <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
      {/* Animated Sliding Cobalt Category Tabs */}
      <div className="border-b border-[var(--border-hairline)] px-4 pt-3.5 pb-3 sm:px-5">
        <div
          ref={tablistRef}
          role="tablist"
          aria-label="Account result categories"
          className="relative flex flex-wrap gap-1.5"
        >
          {pillStyle.ready && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute rounded-xl bg-[#3157D5] transition-[transform,width,height] duration-380 ease-out dark:bg-[#88A8FF]"
              style={{
                width: `${pillStyle.width}px`,
                height: `${pillStyle.height}px`,
                transform: `translate(${pillStyle.left}px, ${pillStyle.top}px)`,
              }}
            />
          )}

          {CATEGORY_ORDER.map((category) => {
            const selected = category === activeCategory;
            const count = analysis.categories[category].length;
            return (
              <button
                key={category}
                ref={(el) => {
                  tabRefs.current[category] = el;
                }}
                type="button"
                role="tab"
                id={`tab-${category}`}
                aria-selected={selected}
                aria-controls={`panel-${category}`}
                onClick={() => handleCategoryChange(category)}
                className={`btn-press relative z-10 inline-flex min-h-11 items-center gap-2 rounded-xl px-3.5 text-sm font-semibold transition-colors duration-250 ${
                  selected
                    ? 'text-white dark:text-[#0F1724]'
                    : 'bg-[var(--bg-subtle)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                <span>{t.dashboard.tabs[category]}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 text-xs font-semibold tabular-nums ${
                    selected
                      ? 'bg-white/20 text-white dark:bg-[#0F1724]/15 dark:text-[#0F1724]'
                      : 'bg-[var(--bg-surface)] text-[var(--ink-primary)]'
                  }`}
                >
                  {count.toLocaleString(locale)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Search, Sort, Export Toolbar */}
      <div className="flex flex-col gap-3 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 p-4 sm:px-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <label htmlFor="account-search-input" className="sr-only">
              {t.dashboard.toolbar.searchLabel}
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]"
              strokeWidth={1.9}
              aria-hidden="true"
            />
            <input
              id="account-search-input"
              type="search"
              value={searchQuery}
              onChange={(event) => handleSearchChange(event.target.value)}
              placeholder={t.dashboard.toolbar.searchPlaceholder}
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="search"
              className="min-h-11 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] pr-10 pl-10 text-sm text-[var(--ink-primary)] transition-colors duration-200 placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-primary)]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => handleSearchChange('')}
                aria-label={t.dashboard.toolbar.clearSearch}
                className="absolute top-1/2 right-1.5 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
              >
                <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'))}
            aria-label={sortDirection === 'asc' ? t.dashboard.toolbar.sortDesc : t.dashboard.toolbar.sortAsc}
            className="btn-press inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 text-sm font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-primary)]"
          >
            {sortDirection === 'asc' ? (
              <ArrowDownAZ className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
            ) : (
              <ArrowUpZA className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
            )}
            <span>{sortDirection === 'asc' ? 'A - Z' : 'Z - A'}</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={filteredList.length === 0}
            onClick={handleCopyList}
            className="btn-press inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-primary)] disabled:opacity-45 sm:text-sm"
          >
            <Copy className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
            <span>{t.dashboard.toolbar.copyList}</span>
          </button>

          <button
            type="button"
            disabled={filteredList.length === 0}
            onClick={handleExportCsv}
            className="btn-press inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-primary)] disabled:opacity-45 sm:text-sm"
          >
            <Download className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
            <span>{t.dashboard.toolbar.exportCsv}</span>
          </button>

          <button
            type="button"
            disabled={filteredList.length === 0}
            onClick={handleExportTxt}
            className="btn-press inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-primary)] disabled:opacity-45 sm:text-sm"
          >
            <Download className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
            <span>{t.dashboard.toolbar.exportTxt}</span>
          </button>
        </div>
      </div>

      {/* Results Panel */}
      <div
        key={`${activeCategory}-${safePage}`}
        role="tabpanel"
        id={`panel-${activeCategory}`}
        aria-labelledby={`tab-${activeCategory}`}
        className="p-4 sm:p-5"
      >
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-[var(--ink-muted)]">
          <span className="tabular-nums">
            {t.dashboard.toolbar.showingCount(filteredList.length, categoryList.length)}
          </span>
          {totalPages > 1 && (
            <span className="tabular-nums">
              {t.dashboard.list.paginationInfo(safePage, totalPages)}
            </span>
          )}
        </div>

        {filteredList.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-canvas)]/70 px-5 py-10 text-center">
            <p className="text-base font-bold text-[var(--ink-primary)]">
              {searchQuery
                ? t.dashboard.list.emptySearchTitle
                : t.dashboard.list.emptyCategoryTitle[activeCategory]}
            </p>
            <p className="mx-auto mt-1 max-w-md text-sm text-[var(--ink-muted)]">
              {searchQuery
                ? t.dashboard.list.emptySearchBody(searchQuery)
                : t.dashboard.list.emptyCategoryBody[activeCategory]}
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-[var(--border-hairline)] overflow-hidden rounded-xl border border-[var(--border-hairline)]">
            {pageItems.map((account, idx) => {
              const isCopied = copiedUsername === account.username;
              const rowDelay = idx < 12 ? `${idx * 45}ms` : undefined;
              return (
                <li
                  key={account.normalized}
                  style={rowDelay ? { animationDelay: rowDelay } : undefined}
                  className={`${
                    idx < 12 ? 'animate-row-enter ' : ''
                  }flex flex-col gap-3 px-4 py-3 transition-colors duration-200 hover:bg-[var(--bg-canvas)] sm:flex-row sm:items-center sm:justify-between`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      aria-hidden="true"
                      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold ${getAvatarTone(
                        account.relation,
                      )}`}
                    >
                      {getInitials(account.username)}
                    </span>

                    <div className="min-w-0">
                      <p
                        title={`@${account.username}`}
                        className="truncate text-sm font-semibold text-[var(--ink-primary)]"
                      >
                        @{account.username}
                      </p>
                      {showRelationBadge && (
                        <span
                          className={`mt-1 inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium whitespace-nowrap ${getBadgeTone(
                            account.relation,
                          )}`}
                        >
                          {t.dashboard.list.relationLabels[account.relation]}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2 sm:justify-end">
                    <button
                      type="button"
                      onClick={() => handleCopySingle(account.username)}
                      aria-label={`${t.dashboard.list.copyUsername} ${account.username}`}
                      className="btn-press inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-primary)]"
                    >
                      {isCopied ? (
                        <>
                          <Check className="animate-validation-pop h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" strokeWidth={2.4} aria-hidden="true" />
                          <span>{t.dashboard.list.copied}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" strokeWidth={1.9} aria-hidden="true" />
                          <span>{t.dashboard.list.copyUsername}</span>
                        </>
                      )}
                    </button>

                    {account.profileUrl ? (
                      <a
                        href={account.profileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-press group inline-flex min-h-10 items-center gap-1 rounded-lg bg-[var(--bg-accent-soft)] px-3 text-xs font-semibold text-[var(--accent-soft-ink)] hover:bg-[#3157D5] hover:text-white dark:hover:bg-[#88A8FF] dark:hover:text-[#0F1724]"
                      >
                        <span>{t.dashboard.list.openProfile}</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                      </a>
                    ) : (
                      <span className="text-xs text-[var(--ink-muted)]">
                        {t.dashboard.list.invalidUsernameUrl}
                      </span>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        {totalPages > 1 && (
          <div className="mt-4 flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              className="btn-press inline-flex min-h-11 items-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 text-sm font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)] disabled:opacity-45"
            >
              {t.dashboard.list.prevPage}
            </button>
            <span className="text-sm font-medium text-[var(--ink-muted)] tabular-nums">
              {t.dashboard.list.paginationInfo(safePage, totalPages)}
            </span>
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
              className="btn-press inline-flex min-h-11 items-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 text-sm font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)] disabled:opacity-45"
            >
              {t.dashboard.list.nextPage}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
