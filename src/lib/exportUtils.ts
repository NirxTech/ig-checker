import type { AnalyzedAccount, ResultCategory } from '../types/instagram';

const FORMULA_PREFIX_PATTERN = /^[=+\-@\t\r]/;

/**
 * Prevents spreadsheet formula injection (CSV Injection) and escapes RFC 4180 fields.
 */
export function escapeCsvField(value: string): string {
  const neutralized = FORMULA_PREFIX_PATTERN.test(value) ? `'${value}` : value;
  const needsQuotes = /[",\r\n]/.test(neutralized);
  const escaped = neutralized.replace(/"/g, '""');
  return needsQuotes ? `"${escaped}"` : escaped;
}

export function buildCsvContent(
  accounts: AnalyzedAccount[],
  category: ResultCategory,
): string {
  const headers = ['username', 'profile_url', 'relationship', 'category'];
  const rows = accounts.map((acc) =>
    [
      escapeCsvField(acc.username),
      escapeCsvField(acc.profileUrl ?? ''),
      escapeCsvField(acc.relation),
      escapeCsvField(category),
    ].join(','),
  );
  return [headers.join(','), ...rows].join('\r\n');
}

export function buildTxtContent(accounts: AnalyzedAccount[]): string {
  return accounts.map((acc) => `@${acc.username}`).join('\n');
}

export function buildExportFilename(
  category: ResultCategory,
  extension: 'csv' | 'txt',
  mode: 'real' | 'demo',
  now: Date = new Date(),
): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const prefix = mode === 'demo' ? 'follback-demo' : 'follback';
  return `${prefix}-${category}-${y}-${m}-${d}.${extension}`;
}

export function triggerLocalDownload(
  content: string,
  filename: string,
  mimeType: string,
): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.rel = 'noopener';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
