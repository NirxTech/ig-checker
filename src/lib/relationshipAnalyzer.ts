import type {
  AccountEntry,
  AnalysisDiagnostics,
  AnalysisResult,
  AnalyzedAccount,
  ParsedFileSuccess,
  RelationshipMetrics,
  ResultCategory,
  SortDirection,
} from '../types/instagram';
import { mergeAccountEntries } from './instagramParser';

function safePercent(part: number, total: number): number {
  if (total <= 0) {
    return 0;
  }
  return Math.round((part / total) * 1000) / 10;
}

function compareUsernames(a: AnalyzedAccount, b: AnalyzedAccount): number {
  return a.normalized.localeCompare(b.normalized, 'en', { sensitivity: 'base' });
}

export function analyzeRelationships(params: {
  followerFiles: ParsedFileSuccess[];
  followingFiles: ParsedFileSuccess[];
  mode: 'real' | 'demo';
}): AnalysisResult {
  const startTime = performance.now();
  const { followerFiles, followingFiles, mode } = params;

  const mergedFollowers = mergeAccountEntries(followerFiles.map((f) => f.entries));
  const mergedFollowing = mergeAccountEntries(followingFiles.map((f) => f.entries));

  const followersMap = new Map<string, AccountEntry>();
  for (const entry of mergedFollowers.entries) {
    followersMap.set(entry.normalized, entry);
  }

  const followingMap = new Map<string, AccountEntry>();
  for (const entry of mergedFollowing.entries) {
    followingMap.set(entry.normalized, entry);
  }

  const mutual: AnalyzedAccount[] = [];
  const notFollowingBack: AnalyzedAccount[] = [];
  const notFollowedBack: AnalyzedAccount[] = [];

  for (const [key, entry] of followingMap) {
    if (followersMap.has(key)) {
      mutual.push({ ...entry, relation: 'mutual' });
    } else {
      notFollowingBack.push({ ...entry, relation: 'not_following_back' });
    }
  }

  for (const [key, entry] of followersMap) {
    if (!followingMap.has(key)) {
      notFollowedBack.push({ ...entry, relation: 'not_followed_back' });
    }
  }

  const allFollowers: AnalyzedAccount[] = [
    ...mutual.map((item) => {
      const followerRecord = followersMap.get(item.normalized);
      return followerRecord ? { ...followerRecord, relation: 'mutual' as const } : item;
    }),
    ...notFollowedBack,
  ];

  const allFollowing: AnalyzedAccount[] = [...mutual, ...notFollowingBack];

  mutual.sort(compareUsernames);
  notFollowingBack.sort(compareUsernames);
  notFollowedBack.sort(compareUsernames);
  allFollowers.sort(compareUsernames);
  allFollowing.sort(compareUsernames);

  const totalFollowers = followersMap.size;
  const totalFollowing = followingMap.size;
  const mutualCount = mutual.length;
  const notFollowingBackCount = notFollowingBack.length;
  const notFollowedBackCount = notFollowedBack.length;
  const totalUniqueAccounts = mutualCount + notFollowingBackCount + notFollowedBackCount;

  const metrics: RelationshipMetrics = {
    totalFollowers,
    totalFollowing,
    mutualCount,
    notFollowingBackCount,
    notFollowedBackCount,
    totalUniqueAccounts,
    mutualOfFollowingPercent: safePercent(mutualCount, totalFollowing),
    notFollowingBackPercent: safePercent(notFollowingBackCount, totalFollowing),
    mutualOfFollowersPercent: safePercent(mutualCount, totalFollowers),
    followersOnlyOfFollowersPercent: safePercent(notFollowedBackCount, totalFollowers),
    followBackRatio:
      totalFollowing > 0 ? Math.round((totalFollowers / totalFollowing) * 100) / 100 : 0,
  };

  const followerFileDuplicates = followerFiles.reduce((acc, f) => acc + f.duplicateCount, 0);
  const followingFileDuplicates = followingFiles.reduce((acc, f) => acc + f.duplicateCount, 0);
  const skippedInvalidEntries =
    followerFiles.reduce((acc, f) => acc + f.skippedInvalidEntries, 0) +
    followingFiles.reduce((acc, f) => acc + f.skippedInvalidEntries, 0);

  const diagnostics: AnalysisDiagnostics = {
    followerFileCount: followerFiles.length,
    followingFileCount: followingFiles.length,
    followerDuplicatesRemoved: followerFileDuplicates + mergedFollowers.duplicateCount,
    followingDuplicatesRemoved: followingFileDuplicates + mergedFollowing.duplicateCount,
    skippedInvalidEntries,
    processedAt: Date.now(),
    durationMs: Math.max(1, Math.round(performance.now() - startTime)),
  };

  const categories: Record<ResultCategory, AnalyzedAccount[]> = {
    not_following_back: notFollowingBack,
    mutual,
    not_followed_back: notFollowedBack,
    all_followers: allFollowers,
    all_following: allFollowing,
  };

  return {
    mode,
    metrics,
    categories,
    diagnostics,
  };
}

export function filterAndSortAccounts(
  accounts: AnalyzedAccount[],
  query: string,
  sortDirection: SortDirection,
): AnalyzedAccount[] {
  const cleaned = query.trim().toLowerCase().replace(/^@+/, '');
  const filtered = cleaned
    ? accounts.filter((item) => item.normalized.includes(cleaned))
    : [...accounts];

  filtered.sort((a, b) =>
    sortDirection === 'asc'
      ? a.normalized.localeCompare(b.normalized, 'en', { sensitivity: 'base' })
      : b.normalized.localeCompare(a.normalized, 'en', { sensitivity: 'base' }),
  );

  return filtered;
}
