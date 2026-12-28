import { describe, expect, it } from 'vitest';
import {
  buildInstagramProfileUrl,
  isValidInstagramUsername,
  mergeAccountEntries,
  parseInstagramJsonText,
} from '../instagramParser';

describe('instagramParser', () => {
  it('parses standard array-based followers JSON', () => {
    const raw = JSON.stringify([
      {
        title: '',
        media_list_data: [],
        string_list_data: [
          { href: 'https://www.instagram.com/Alice.Dev', value: 'Alice.Dev', timestamp: 1700000001 },
        ],
      },
      {
        title: '',
        string_list_data: [
          { href: 'https://www.instagram.com/bob_99', value: 'bob_99', timestamp: 1700000002 },
        ],
      },
    ]);

    const res = parseInstagramJsonText(raw, {
      fileName: 'followers_1.json',
      fileSize: raw.length,
      slot: 'followers',
    });

    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.detectedSchema).toBe('followers_array');
    expect(res.entries.map((e) => e.username)).toEqual(['Alice.Dev', 'bob_99']);
    expect(res.entries[0]?.normalized).toBe('alice.dev');
    expect(res.entries[0]?.profileUrl).toBe('https://www.instagram.com/Alice.Dev/');
  });

  it('parses object-based following JSON including Meta title/_u href format without value', () => {
    const raw = JSON.stringify({
      relationships_following: [
        {
          title: 'zahran.dev',
          string_list_data: [
            { href: 'https://www.instagram.com/_u/zahran.dev', timestamp: 1730000000 },
          ],
        },
        {
          title: '',
          string_list_data: [
            { href: 'https://www.instagram.com/_u/second_user', timestamp: 1730000010 },
          ],
        },
      ],
    });

    const res = parseInstagramJsonText(raw, {
      fileName: 'following.json',
      fileSize: raw.length,
      slot: 'following',
    });

    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.detectedSchema).toBe('following_object');
    expect(res.entries.map((e) => e.username)).toEqual(['zahran.dev', 'second_user']);
  });

  it('parses wrapped followers object and nested relationship collections', () => {
    const wrapped = JSON.stringify({
      relationships_followers: [
        { string_list_data: [{ value: 'wrapped_user' }] },
      ],
    });
    const resWrapped = parseInstagramJsonText(wrapped, {
      fileName: 'followers.json',
      fileSize: wrapped.length,
      slot: 'followers',
    });
    expect(resWrapped.ok).toBe(true);
    if (resWrapped.ok) {
      expect(resWrapped.detectedSchema).toBe('followers_object');
      expect(resWrapped.entries[0]?.username).toBe('wrapped_user');
    }

    const nested = JSON.stringify({
      export_bundle: {
        relationships_list: [{ string_list_data: [{ value: 'nested_user' }] }],
      },
    });
    const resNested = parseInstagramJsonText(nested, {
      fileName: 'custom.json',
      fileSize: nested.length,
      slot: 'followers',
    });
    expect(resNested.ok).toBe(true);
    if (resNested.ok) {
      expect(resNested.detectedSchema).toBe('nested_collection');
      expect(resNested.entries[0]?.username).toBe('nested_user');
    }
  });

  it('deduplicates usernames case-insensitively within a file and across multiple files', () => {
    const file1 = JSON.stringify([
      { string_list_data: [{ value: 'Raka.Pratama' }] },
      { string_list_data: [{ value: 'raka.pratama' }] },
      { string_list_data: [{ value: 'nabila_id' }] },
    ]);
    const file2 = JSON.stringify([
      { string_list_data: [{ value: 'RAKA.PRATAMA' }] },
      { string_list_data: [{ value: 'dimas.dev' }] },
    ]);

    const parsed1 = parseInstagramJsonText(file1, {
      fileName: 'followers_1.json',
      fileSize: file1.length,
      slot: 'followers',
    });
    const parsed2 = parseInstagramJsonText(file2, {
      fileName: 'followers_2.json',
      fileSize: file2.length,
      slot: 'followers',
    });

    expect(parsed1.ok && parsed2.ok).toBe(true);
    if (!parsed1.ok || !parsed2.ok) return;

    expect(parsed1.duplicateCount).toBe(1);
    expect(parsed1.entries[0]?.username).toBe('Raka.Pratama');

    const merged = mergeAccountEntries([parsed1.entries, parsed2.entries]);
    expect(merged.duplicateCount).toBe(1);
    expect(merged.entries.map((e) => e.username)).toEqual(['Raka.Pratama', 'nabila_id', 'dimas.dev']);
  });

  it('recognizes legitimate empty lists without error', () => {
    const emptyFollowers = parseInstagramJsonText('[]', {
      fileName: 'followers_1.json',
      fileSize: 2,
      slot: 'followers',
    });
    expect(emptyFollowers.ok).toBe(true);
    if (emptyFollowers.ok) {
      expect(emptyFollowers.isLegitimateEmpty).toBe(true);
      expect(emptyFollowers.entries).toEqual([]);
    }

    const emptyFollowing = parseInstagramJsonText(JSON.stringify({ relationships_following: [] }), {
      fileName: 'following.json',
      fileSize: 30,
      slot: 'following',
    });
    expect(emptyFollowing.ok).toBe(true);
    if (emptyFollowing.ok) {
      expect(emptyFollowing.isLegitimateEmpty).toBe(true);
      expect(emptyFollowing.entries).toEqual([]);
    }
  });

  it('rejects empty files, invalid JSON, unsupported structures, and missing fields', () => {
    const emptyFile = parseInstagramJsonText('   ', {
      fileName: 'empty.json',
      fileSize: 3,
      slot: 'followers',
    });
    expect(emptyFile.ok).toBe(false);
    if (!emptyFile.ok) expect(emptyFile.code).toBe('EMPTY_FILE');

    const badSyntax = parseInstagramJsonText('{ invalid json', {
      fileName: 'broken.json',
      fileSize: 14,
      slot: 'followers',
    });
    expect(badSyntax.ok).toBe(false);
    if (!badSyntax.ok) expect(badSyntax.code).toBe('INVALID_JSON');

    const randomObj = parseInstagramJsonText(JSON.stringify({ hello: 'world' }), {
      fileName: 'random.json',
      fileSize: 18,
      slot: 'following',
    });
    expect(randomObj.ok).toBe(false);
    if (!randomObj.ok) expect(randomObj.code).toBe('UNSUPPORTED_STRUCTURE');

    const randomArray = parseInstagramJsonText(JSON.stringify([{ foo: 1 }, { foo: 2 }]), {
      fileName: 'wrong_array.json',
      fileSize: 24,
      slot: 'followers',
    });
    expect(randomArray.ok).toBe(false);
    if (!randomArray.ok) expect(randomArray.code).toBe('UNSUPPORTED_STRUCTURE');

    const missingFields = parseInstagramJsonText(
      JSON.stringify([{ string_list_data: [{ timestamp: 123 }] }]),
      {
        fileName: 'missing.json',
        fileSize: 45,
        slot: 'followers',
      },
    );
    expect(missingFields.ok).toBe(false);
    if (!missingFields.ok) expect(missingFields.code).toBe('MISSING_FIELDS');
  });

  it('detects swapped following/followers files', () => {
    const followingPayload = JSON.stringify({
      relationships_following: [{ string_list_data: [{ value: 'user_a' }] }],
    });

    const swappedIntoFollowers = parseInstagramJsonText(followingPayload, {
      fileName: 'following.json',
      fileSize: followingPayload.length,
      slot: 'followers',
    });
    expect(swappedIntoFollowers.ok).toBe(false);
    if (!swappedIntoFollowers.ok) {
      expect(swappedIntoFollowers.code).toBe('SWAPPED_FILE');
      expect(swappedIntoFollowers.detectedOtherSlot).toBe('following');
    }

    const followersArray = JSON.stringify([{ string_list_data: [{ value: 'user_b' }] }]);
    const swappedIntoFollowing = parseInstagramJsonText(followersArray, {
      fileName: 'followers_1.json',
      fileSize: followersArray.length,
      slot: 'following',
    });
    expect(swappedIntoFollowing.ok).toBe(false);
    if (!swappedIntoFollowing.ok) {
      expect(swappedIntoFollowing.code).toBe('SWAPPED_FILE');
      expect(swappedIntoFollowing.detectedOtherSlot).toBe('followers');
    }
  });

  it('rejects malicious or invalid usernames when building Instagram URLs', () => {
    expect(isValidInstagramUsername('valid_user.123')).toBe(true);
    expect(isValidInstagramUsername('<script>alert(1)</script>')).toBe(false);
    expect(isValidInstagramUsername('../admin')).toBe(false);
    expect(isValidInstagramUsername('javascript:alert(1)')).toBe(false);
    expect(buildInstagramProfileUrl('<img src=x>')).toBeNull();
    expect(buildInstagramProfileUrl('@_aseptampan')).toBe('https://www.instagram.com/_aseptampan/');
  });
});
