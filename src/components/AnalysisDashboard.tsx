import { useEffect, useState } from 'react';
import {
  AlertCircle,
  RotateCcw,
  Trash2,
  UserCheck,
  UserMinus,
  UserPlus,
  Users,
} from 'lucide-react';
import type { Language, TranslationBundle } from '../i18n/translations';
import type { AnalysisResult } from '../types/instagram';
import { useAnimatedNumber } from '../hooks/useAnimatedNumber';
import { AccountListExplorer } from './AccountListExplorer';
import { Reveal } from './Reveal';

interface AnalysisDashboardProps {
  t: TranslationBundle;
  language: Language;
  analysis: AnalysisResult;
  onExitDemo: () => void;
  onReset: () => void;
  onNotify: (tone: 'success' | 'error' | 'info', text: string) => void;
}

interface DonutSlice {
  id: string;
  label: string;
  count: number;
  percent: number;
  colorVar: string;
  swatchClass: string;
}

function InteractiveDonutCard({
  title,
  question,
  denominatorLabel,
  emptyLabel,
  total,
  slices,
  locale,
  srCaption,
  hoverHint,
}: {
  title: string;
  question: string;
  denominatorLabel: string;
  emptyLabel: string;
  total: number;
  slices: [DonutSlice, DonutSlice];
  locale: string;
  srCaption: string;
  hoverHint: string;
}) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setMounted(true), 80);
    return () => window.clearTimeout(timer);
  }, []);

  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const primarySlice = slices[0];
  const secondarySlice = slices[1];

  const primaryLength = total > 0 && mounted ? (primarySlice.count / total) * circumference : 0;
  const secondaryLength = total > 0 && mounted ? (secondarySlice.count / total) * circumference : 0;
  const activeSlice = slices.find((s) => s.id === hoveredId) ?? primarySlice;

  return (
    <div className="product-card flex h-full flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="text-base font-bold text-[var(--ink-primary)] sm:text-lg">{title}</h3>
          <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">{question}</p>
        </div>
        <span className="shrink-0 rounded-md bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--ink-muted)] tabular-nums">
          {denominatorLabel}
        </span>
      </div>

      {total === 0 ? (
        <p className="my-10 text-center text-sm text-[var(--ink-muted)]">{emptyLabel}</p>
      ) : (
        <div className="mt-6 flex flex-col items-center gap-5 sm:flex-row">
          <div className="relative h-40 w-40 shrink-0">
            <svg
              viewBox="0 0 144 144"
              className="h-full w-full -rotate-90"
              role="img"
              aria-label={`${primarySlice.label}: ${primarySlice.percent}%, ${secondarySlice.label}: ${secondarySlice.percent}%`}
            >
              <circle
                cx="72"
                cy="72"
                r={radius}
                fill="none"
                stroke="var(--bg-subtle)"
                strokeWidth="15"
              />
              <circle
                cx="72"
                cy="72"
                r={radius}
                fill="none"
                stroke={secondarySlice.colorVar}
                strokeWidth={hoveredId === secondarySlice.id ? 19 : 15}
                strokeDasharray={`${secondaryLength} ${circumference}`}
                strokeDashoffset={-primaryLength}
                opacity={hoveredId && hoveredId !== secondarySlice.id ? 0.32 : 1}
                className="chart-donut-arc cursor-pointer"
                onMouseEnter={() => setHoveredId(secondarySlice.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() =>
                  setHoveredId((prev) => (prev === secondarySlice.id ? null : secondarySlice.id))
                }
              />
              <circle
                cx="72"
                cy="72"
                r={radius}
                fill="none"
                stroke={primarySlice.colorVar}
                strokeWidth={hoveredId === primarySlice.id ? 19 : 15}
                strokeDasharray={`${primaryLength} ${circumference}`}
                strokeDashoffset={0}
                opacity={hoveredId && hoveredId !== primarySlice.id ? 0.32 : 1}
                className="chart-donut-arc cursor-pointer"
                onMouseEnter={() => setHoveredId(primarySlice.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() =>
                  setHoveredId((prev) => (prev === primarySlice.id ? null : primarySlice.id))
                }
              />
            </svg>

            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-3 text-center">
              <span className="text-2xl font-bold text-[var(--ink-primary)] tabular-nums">
                {activeSlice.percent}%
              </span>
              <span className="mt-0.5 line-clamp-1 text-xs font-medium text-[var(--ink-muted)]">
                {activeSlice.label}
              </span>
            </div>
          </div>

          <div className="w-full space-y-2.5">
            {slices.map((slice) => {
              const isHighlighted = hoveredId === slice.id;
              return (
                <button
                  key={slice.id}
                  type="button"
                  onMouseEnter={() => setHoveredId(slice.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onFocus={() => setHoveredId(slice.id)}
                  onBlur={() => setHoveredId(null)}
                  onClick={() => setHoveredId((prev) => (prev === slice.id ? null : slice.id))}
                  className={`flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-colors duration-250 ${
                    isHighlighted
                      ? 'border-[var(--accent-primary)] bg-[var(--bg-accent-soft)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 hover:bg-[var(--bg-subtle)]'
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2 text-xs font-semibold text-[var(--ink-primary)] sm:text-sm">
                    <span aria-hidden="true" className={`h-3 w-3 shrink-0 rounded-sm ${slice.swatchClass}`} />
                    <span className="truncate">{slice.label}</span>
                  </span>
                  <span className="shrink-0 text-xs font-semibold text-[var(--ink-primary)] tabular-nums">
                    {slice.count.toLocaleString(locale)} ({slice.percent}%)
                  </span>
                </button>
              );
            })}
            <p className="pt-0.5 text-xs text-[var(--ink-muted)]">{hoverHint}</p>
          </div>
        </div>
      )}

      <div className="sr-only">
        <table>
          <caption>{srCaption}</caption>
          <tbody>
            {slices.map((slice) => (
              <tr key={slice.id}>
                <th>{slice.label}</th>
                <td>
                  {slice.count} ({slice.percent}%)
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ComparisonBarCard({
  t,
  locale,
  mutualCount,
  notFollowingBackCount,
  notFollowedBackCount,
  totalUniqueAccounts,
}: {
  t: TranslationBundle;
  locale: string;
  mutualCount: number;
  notFollowingBackCount: number;
  notFollowedBackCount: number;
  totalUniqueAccounts: number;
}) {
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setMounted(true), 120);
    return () => window.clearTimeout(timer);
  }, []);

  const maxCount = Math.max(mutualCount, notFollowingBackCount, notFollowedBackCount, 1);

  const rows = [
    {
      key: 'mutual',
      label: t.dashboard.charts.mutualLabel,
      count: mutualCount,
      sharePercent:
        totalUniqueAccounts > 0 ? Math.round((mutualCount / totalUniqueAccounts) * 1000) / 10 : 0,
      barWidth: mounted ? (mutualCount / maxCount) * 100 : 0,
      colorClass: 'bg-[var(--chart-mutual)]',
    },
    {
      key: 'not_following_back',
      label: t.dashboard.charts.notFollowingBackLabel,
      count: notFollowingBackCount,
      sharePercent:
        totalUniqueAccounts > 0
          ? Math.round((notFollowingBackCount / totalUniqueAccounts) * 1000) / 10
          : 0,
      barWidth: mounted ? (notFollowingBackCount / maxCount) * 100 : 0,
      colorClass: 'bg-[var(--chart-not-back)]',
    },
    {
      key: 'not_followed_back',
      label: t.dashboard.charts.notFollowedBackLabel,
      count: notFollowedBackCount,
      sharePercent:
        totalUniqueAccounts > 0
          ? Math.round((notFollowedBackCount / totalUniqueAccounts) * 1000) / 10
          : 0,
      barWidth: mounted ? (notFollowedBackCount / maxCount) * 100 : 0,
      colorClass: 'bg-[var(--chart-followers-only)]',
    },
  ];

  return (
    <div className="product-card rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 className="text-base font-bold text-[var(--ink-primary)] sm:text-lg">
            {t.dashboard.charts.comparisonTitle}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
            {t.dashboard.charts.comparisonQuestion}
          </p>
        </div>
        <span className="shrink-0 rounded-md bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--ink-muted)] tabular-nums">
          {t.dashboard.charts.ofTotalUnique(totalUniqueAccounts)}
        </span>
      </div>

      {totalUniqueAccounts === 0 ? (
        <p className="my-8 text-center text-sm text-[var(--ink-muted)]">
          {t.dashboard.charts.noAccountData}
        </p>
      ) : (
        <div className="mt-5 space-y-4">
          {rows.map((row, idx) => {
            const dimmed = hoveredKey !== null && hoveredKey !== row.key;
            return (
              <div
                key={row.key}
                onMouseEnter={() => setHoveredKey(row.key)}
                onMouseLeave={() => setHoveredKey(null)}
                onClick={() => setHoveredKey((prev) => (prev === row.key ? null : row.key))}
                className={`cursor-pointer space-y-1.5 transition-opacity duration-250 ${
                  dimmed ? 'opacity-40' : 'opacity-100'
                }`}
              >
                <div className="flex items-center justify-between gap-3 text-xs sm:text-sm">
                  <span className="flex items-center gap-2 font-semibold text-[var(--ink-primary)]">
                    <span aria-hidden="true" className={`h-3 w-3 shrink-0 rounded-sm ${row.colorClass}`} />
                    <span>{row.label}</span>
                  </span>
                  <span className="text-xs font-semibold text-[var(--ink-primary)] tabular-nums">
                    {row.count.toLocaleString(locale)} · {row.sharePercent}%
                  </span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                  <div
                    className={`chart-bar-fill h-full rounded-full ${row.colorClass}`}
                    style={{
                      width: `${row.barWidth}%`,
                      transitionDelay: `${idx * 120}ms`,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="sr-only">
        <table>
          <caption>{t.dashboard.charts.srTableCaptionComparison}</caption>
          <tbody>
            {rows.map((row) => (
              <tr key={row.key}>
                <th>{row.label}</th>
                <td>
                  {row.count} ({row.sharePercent}%)
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function MetricCell({
  label,
  sublabel,
  value,
  locale,
  icon,
  delayMs,
}: {
  label: string;
  sublabel: string;
  value: number;
  locale: string;
  icon: React.ReactNode;
  delayMs: number;
}) {
  const animated = useAnimatedNumber(value, 1100);

  return (
    <div
      style={{ animationDelay: `${delayMs}ms` }}
      className="animate-kpi-enter product-card flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-5"
    >
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-semibold text-[var(--ink-muted)]">{label}</p>
        <span className="shrink-0">{icon}</span>
      </div>
      <p className="mt-3 text-3xl font-bold text-[var(--ink-primary)] tabular-nums">
        {animated.toLocaleString(locale)}
      </p>
      <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">{sublabel}</p>
    </div>
  );
}

export function AnalysisDashboard({
  t,
  language,
  analysis,
  onExitDemo,
  onReset,
  onNotify,
}: AnalysisDashboardProps) {
  const [confirmingReset, setConfirmingReset] = useState(false);
  const locale = language === 'id' ? 'id-ID' : 'en-US';
  const { metrics, diagnostics } = analysis;

  const animatedNotBack = useAnimatedNumber(metrics.notFollowingBackCount, 1150);

  return (
    <section
      id="hasil-analisis"
      aria-labelledby="dashboard-heading"
      className="animate-dashboard-enter scroll-mt-24 space-y-6"
    >
      {analysis.mode === 'demo' && (
        <div
          role="status"
          data-sample="true"
          className="flex flex-col justify-between gap-3 rounded-2xl border border-[#A8C8FF] bg-[var(--bg-accent-soft)] p-4 sm:flex-row sm:items-center dark:border-[#88A8FF]/35"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-primary)]" strokeWidth={2} aria-hidden="true" />
            <div>
              <p className="text-sm font-bold text-[var(--ink-primary)]">
                {t.dashboard.demoBannerTitle}
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                {t.dashboard.demoBannerText}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onExitDemo}
            className="btn-press inline-flex min-h-11 shrink-0 items-center justify-center rounded-xl bg-[#3157D5] px-4 text-xs font-semibold text-white hover:bg-[#2546B8] sm:text-sm dark:bg-[#88A8FF] dark:text-[#0F1724]"
          >
            {t.dashboard.exitDemoButton}
          </button>
        </div>
      )}

      {/* Dashboard Header */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h2
            id="dashboard-heading"
            className="text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl"
          >
            {t.dashboard.heading}
          </h2>
          <p className="mt-1 text-xs font-medium text-[var(--ink-muted)] tabular-nums">
            {t.dashboard.processedSummary(
              diagnostics.followerFileCount,
              diagnostics.followerDuplicatesRemoved + diagnostics.followingDuplicatesRemoved,
              diagnostics.durationMs,
            )}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setConfirmingReset(true)}
          className="btn-press inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-red-300 bg-red-50 px-4 text-sm font-semibold text-red-700 hover:bg-red-100 dark:border-red-900 dark:bg-red-950/50 dark:text-red-300 dark:hover:bg-red-950"
        >
          <RotateCcw className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
          <span>{t.dashboard.resetButton}</span>
        </button>
      </div>

      {confirmingReset && (
        <div
          role="alertdialog"
          aria-labelledby="reset-confirm-title"
          aria-describedby="reset-confirm-body"
          className="animate-row-enter flex flex-col justify-between gap-4 rounded-2xl border border-red-300 bg-red-50 p-4 sm:flex-row sm:items-center dark:border-red-800 dark:bg-red-950/60"
        >
          <div>
            <p id="reset-confirm-title" className="text-sm font-bold text-red-950 dark:text-red-100">
              {t.dashboard.resetConfirmTitle}
            </p>
            <p id="reset-confirm-body" className="mt-0.5 text-xs text-red-900 dark:text-red-200">
              {t.dashboard.resetConfirmBody}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setConfirmingReset(false)}
              className="btn-press inline-flex min-h-10 items-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 text-xs font-semibold text-[var(--ink-primary)]"
            >
              {t.dashboard.resetCancelAction}
            </button>
            <button
              type="button"
              onClick={() => {
                setConfirmingReset(false);
                onReset();
              }}
              className="btn-press inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-red-700 px-3.5 text-xs font-semibold text-white hover:bg-red-800"
            >
              <Trash2 className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
              <span>{t.dashboard.resetConfirmAction}</span>
            </button>
          </div>
        </div>
      )}

      {/* Asymmetric Metric Hierarchy */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="animate-kpi-enter product-card flex flex-col justify-between rounded-2xl border border-red-200/90 bg-[var(--bg-surface)] p-6 lg:col-span-4 dark:border-red-900/70">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-red-700 dark:text-red-400">
                {t.dashboard.cards.notFollowingBack}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                {t.dashboard.cards.notFollowingBackSub}
              </p>
            </div>
            <UserMinus className="h-5 w-5 shrink-0 text-red-600 dark:text-red-400" strokeWidth={1.9} aria-hidden="true" />
          </div>

          <div className="mt-6">
            <p className="text-5xl font-bold tracking-tight text-[var(--ink-primary)] tabular-nums">
              {animatedNotBack.toLocaleString(locale)}
            </p>
            <p className="mt-2.5 inline-flex rounded-md bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-700 tabular-nums dark:bg-red-950/60 dark:text-red-300">
              {t.dashboard.cards.notFollowingBackRatio(metrics.notFollowingBackPercent)}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3.5 lg:col-span-8">
          <MetricCell
            label={t.dashboard.cards.mutual}
            sublabel={t.dashboard.cards.mutualSub}
            value={metrics.mutualCount}
            locale={locale}
            delayMs={100}
            icon={<Users className="h-4 w-4 text-[var(--accent-primary)]" strokeWidth={1.9} aria-hidden="true" />}
          />
          <MetricCell
            label={t.dashboard.cards.notFollowedBack}
            sublabel={t.dashboard.cards.notFollowedBackSub}
            value={metrics.notFollowedBackCount}
            locale={locale}
            delayMs={200}
            icon={<UserPlus className="h-4 w-4 text-emerald-700 dark:text-emerald-400" strokeWidth={1.9} aria-hidden="true" />}
          />
          <MetricCell
            label={t.dashboard.cards.followers}
            sublabel={t.dashboard.cards.followersSub}
            value={metrics.totalFollowers}
            locale={locale}
            delayMs={300}
            icon={<Users className="h-4 w-4 text-[var(--ink-muted)]" strokeWidth={1.9} aria-hidden="true" />}
          />
          <MetricCell
            label={t.dashboard.cards.following}
            sublabel={t.dashboard.cards.followingSub}
            value={metrics.totalFollowing}
            locale={locale}
            delayMs={400}
            icon={<UserCheck className="h-4 w-4 text-[var(--ink-muted)]" strokeWidth={1.9} aria-hidden="true" />}
          />
        </div>
      </div>

      {/* Charts A & B with viewport-aware smooth zoom-in reveal */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Reveal variant="zoom-in" delayMs={60}>
          <InteractiveDonutCard
            title={t.dashboard.charts.followingTitle}
            question={t.dashboard.charts.followingQuestion}
            denominatorLabel={t.dashboard.charts.followingDenominator(metrics.totalFollowing)}
            emptyLabel={t.dashboard.charts.noFollowingData}
            total={metrics.totalFollowing}
            locale={locale}
            hoverHint={t.dashboard.charts.hoverHint}
            srCaption={t.dashboard.charts.srTableCaptionFollowing}
            slices={[
              {
                id: 'mutual-following',
                label: t.dashboard.charts.mutualLabel,
                count: metrics.mutualCount,
                percent: metrics.mutualOfFollowingPercent,
                colorVar: 'var(--chart-mutual)',
                swatchClass: 'bg-[var(--chart-mutual)]',
              },
              {
                id: 'not-following-back',
                label: t.dashboard.charts.notFollowingBackLabel,
                count: metrics.notFollowingBackCount,
                percent: metrics.notFollowingBackPercent,
                colorVar: 'var(--chart-not-back)',
                swatchClass: 'bg-[var(--chart-not-back)]',
              },
            ]}
          />
        </Reveal>

        <Reveal variant="zoom-in" delayMs={180}>
          <InteractiveDonutCard
            title={t.dashboard.charts.followersTitle}
            question={t.dashboard.charts.followersQuestion}
            denominatorLabel={t.dashboard.charts.followersDenominator(metrics.totalFollowers)}
            emptyLabel={t.dashboard.charts.noFollowersData}
            total={metrics.totalFollowers}
            locale={locale}
            hoverHint={t.dashboard.charts.hoverHint}
            srCaption={t.dashboard.charts.srTableCaptionFollowers}
            slices={[
              {
                id: 'mutual-followers',
                label: t.dashboard.charts.mutualLabel,
                count: metrics.mutualCount,
                percent: metrics.mutualOfFollowersPercent,
                colorVar: 'var(--chart-mutual)',
                swatchClass: 'bg-[var(--chart-mutual)]',
              },
              {
                id: 'followers-only',
                label: t.dashboard.charts.notFollowedBackLabel,
                count: metrics.notFollowedBackCount,
                percent: metrics.followersOnlyOfFollowersPercent,
                colorVar: 'var(--chart-followers-only)',
                swatchClass: 'bg-[var(--chart-followers-only)]',
              },
            ]}
          />
        </Reveal>
      </div>

      {/* Chart C: Relationship Comparison Horizontal Bar Chart */}
      <Reveal variant="fade-up" delayMs={80}>
        <ComparisonBarCard
          t={t}
          locale={locale}
          mutualCount={metrics.mutualCount}
          notFollowingBackCount={metrics.notFollowingBackCount}
          notFollowedBackCount={metrics.notFollowedBackCount}
          totalUniqueAccounts={metrics.totalUniqueAccounts}
        />
      </Reveal>

      {/* Account Explorer */}
      <Reveal variant="fade-up" delayMs={100}>
        <AccountListExplorer
          t={t}
          language={language}
          analysis={analysis}
          onNotify={onNotify}
        />
      </Reveal>
    </section>
  );
}
