import { describe, expect, it } from 'vitest';
import { parseInstagramJsonText } from '../instagramParser';
import { analyzeRelationships, filterAndSortAccounts } from '../relationshipAnalyzer';
import { buildDemoAnalysis } from '../demoData';

function makeFollowerSuccess(usernames: string[], fileName = 'followers_1.json') {
  const raw = JSON.stringify(
    usernames.map((u) => ({
      title: '',
      string_list_data: [{ value: u, href: `https://www.instagram.com/${u}` }],
    })),
  );
  const res = parseInstagramJsonText(raw, { fileName, fileSize: raw.length, slot: 'followers' });
  if (!res.ok) throw new Error(`Expected valid follower fixture: ${res.code}`);
  return res;
}

function makeFollowingSuccess(usernames: string[], fileName = 'following.json') {
  const raw = JSON.stringify({
    relationships_following: usernames.map((u) => ({
      title: '',
      string_list_data: [{ value: u, href: `https://www.instagram.com/${u}` }],
    })),
  });
  const res = parseInstagramJsonText(raw, { fileName, fileSize: raw.length, slot: 'following' });
  if (!res.ok) throw new Error(`Expected valid following fixture: ${res.code}`);
  return res;
}

describe('relationshipAnalyzer', () => {
  it('computes exact set intersections, differences, and consistency invariants', () => {
    const f1 = makeFollowerSuccess(['Alice', 'bob_1', 'charlie', 'diana']);
    const f2 = makeFollowerSuccess(['bob_1', 'evan']); // duplicate bob_1 across files
    const g = makeFollowingSuccess(['alice', 'CHARLIE', 'frank', 'grace']); // case-insensitive match

    const result = analyzeRelationships({
      followerFiles: [f1, f2],
      followingFiles: [g],
      mode: 'real',
    });

    const { metrics, categories } = result;
    expect(metrics.totalFollowers).toBe(5);
    expect(metrics.totalFollowing).toBe(4);
    expect(metrics.mutualCount).toBe(2);
    expect(metrics.notFollowingBackCount).toBe(2);
    expect(metrics.notFollowedBackCount).toBe(3);

    // Consistency invariants required by spec
    expect(metrics.totalFollowers).toBe(metrics.mutualCount + metrics.notFollowedBackCount);
    expect(metrics.totalFollowing).toBe(metrics.mutualCount + metrics.notFollowingBackCount);

    expect(categories.mutual.map((a) => a.normalized)).toEqual(['alice', 'charlie']);
    expect(categories.not_following_back.map((a) => a.normalized)).toEqual(['frank', 'grace']);
    expect(categories.not_followed_back.map((a) => a.normalized)).toEqual(['bob_1', 'diana', 'evan']);
    expect(metrics.mutualOfFollowingPercent).toBe(50);
    expect(metrics.notFollowingBackPercent).toBe(50);
  });

  it('handles division by zero cleanly when lists are empty', () => {
    const f = makeFollowerSuccess([]);
    const g = makeFollowingSuccess([]);

    const result = analyzeRelationships({
      followerFiles: [f],
      followingFiles: [g],
      mode: 'real',
    });

    expect(result.metrics.totalFollowers).toBe(0);
    expect(result.metrics.totalFollowing).toBe(0);
    expect(result.metrics.mutualOfFollowingPercent).toBe(0);
    expect(result.metrics.notFollowingBackPercent).toBe(0);
    expect(result.metrics.followBackRatio).toBe(0);
    expect(Number.isNaN(result.metrics.mutualOfFollowingPercent)).toBe(false);
  });

  it('handles large synthetic datasets (10,000+ accounts) accurately and quickly', () => {
    const followers = Array.from({ length: 10000 }, (_, i) => `user_${i}`);
    const following = Array.from({ length: 8000 }, (_, i) => `user_${i + 5000}`);

    const f = makeFollowerSuccess(followers);
    const g = makeFollowingSuccess(following);
    const result = analyzeRelationships({ followerFiles: [f], followingFiles: [g], mode: 'real' });

    expect(result.metrics.totalFollowers).toBe(10000);
    expect(result.metrics.totalFollowing).toBe(8000);
    expect(result.metrics.mutualCount).toBe(5000);
    expect(result.metrics.notFollowingBackCount).toBe(3000);
    expect(result.metrics.notFollowedBackCount).toBe(5000);
    expect(result.metrics.totalFollowers).toBe(
      result.metrics.mutualCount + result.metrics.notFollowedBackCount,
    );
    expect(result.metrics.totalFollowing).toBe(
      result.metrics.mutualCount + result.metrics.notFollowingBackCount,
    );
  });

  it('filters and sorts accounts A-Z and Z-A', () => {
    const demo = buildDemoAnalysis();
    const list = demo.categories.not_following_back;

    const asc = filterAndSortAccounts(list, '', 'asc');
    const desc = filterAndSortAccounts(list, '', 'desc');
    expect(asc[0]?.normalized).toBe(desc[desc.length - 1]?.normalized);

    const searched = filterAndSortAccounts(list, '@selebgram', 'asc');
    expect(searched.length).toBe(1);
    expect(searched[0]?.username).toBe('selebgram.fiktif');
  });

  it('runs demo mode through the real analysis engine with valid invariants', () => {
    const demo = buildDemoAnalysis();
    expect(demo.mode).toBe('demo');
    expect(demo.diagnostics.followerFileCount).toBe(2);
    expect(demo.diagnostics.followerDuplicatesRemoved).toBe(1);
    expect(demo.metrics.totalFollowers).toBe(
      demo.metrics.mutualCount + demo.metrics.notFollowedBackCount,
    );
    expect(demo.metrics.totalFollowing).toBe(
      demo.metrics.mutualCount + demo.metrics.notFollowingBackCount,
    );
  });
});
