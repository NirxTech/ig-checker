import { describe, expect, it } from 'vitest';
import {
  buildCsvContent,
  buildExportFilename,
  buildTxtContent,
  escapeCsvField,
} from '../exportUtils';
import type { AnalyzedAccount } from '../../types/instagram';

describe('exportUtils', () => {
  it('neutralizes spreadsheet formula injection prefixes and escapes RFC 4180 quotes/commas', () => {
    expect(escapeCsvField('=CMD()')).toBe("'=CMD()");
    expect(escapeCsvField('+1+2')).toBe("'+1+2");
    expect(escapeCsvField('-2+3')).toBe("'-2+3");
    expect(escapeCsvField('@SUM(A1:A2)')).toBe("'@SUM(A1:A2)");
    expect(escapeCsvField('hello, "world"')).toBe('"hello, ""world"""');
    expect(escapeCsvField('normal_user')).toBe('normal_user');
  });

  it('builds valid CSV and TXT outputs matching selected category', () => {
    const accounts: AnalyzedAccount[] = [
      {
        username: 'alpha.dev',
        normalized: 'alpha.dev',
        profileUrl: 'https://www.instagram.com/alpha.dev/',
        relation: 'not_following_back',
      },
      {
        username: 'beta_user',
        normalized: 'beta_user',
        profileUrl: 'https://www.instagram.com/beta_user/',
        relation: 'not_following_back',
      },
    ];

    const csv = buildCsvContent(accounts, 'not_following_back');
    const lines = csv.split('\r\n');
    expect(lines[0]).toBe('username,profile_url,relationship,category');
    expect(lines[1]).toBe('alpha.dev,https://www.instagram.com/alpha.dev/,not_following_back,not_following_back');
    expect(lines.length).toBe(3);

    const txt = buildTxtContent(accounts);
    expect(txt).toBe('@alpha.dev\n@beta_user');
  });

  it('builds meaningful deterministic filenames', () => {
    const fixedDate = new Date(2026, 11, 28);
    expect(buildExportFilename('not_following_back', 'csv', 'real', fixedDate)).toBe(
      'follback-not_following_back-2026-12-28.csv',
    );
    expect(buildExportFilename('mutual', 'txt', 'demo', fixedDate)).toBe(
      'follback-demo-mutual-2026-12-28.txt',
    );
  });
});
