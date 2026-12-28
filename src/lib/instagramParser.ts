import type {
  AccountEntry,
  DetectedSchemaKind,
  ParsedFileResult,
  UploadSlot,
} from '../types/instagram';

const USERNAME_PATTERN = /^[a-zA-Z0-9._]{1,30}$/;

const FOLLOWERS_OBJECT_KEYS = [
  'relationships_followers',
  'followers',
] as const;

const FOLLOWING_OBJECT_KEYS = [
  'relationships_following',
  'following',
] as const;

interface RawStringListItem {
  value?: unknown;
  href?: unknown;
  timestamp?: unknown;
}

interface RawRelationshipRecord {
  title?: unknown;
  string_list_data?: unknown;
  media_list_data?: unknown;
  username?: unknown;
}

export function isValidInstagramUsername(raw: string): boolean {
  return USERNAME_PATTERN.test(raw);
}

export function sanitizeUsername(raw: string): string | null {
  const trimmed = raw.trim().replace(/^@+/, '');
  if (!trimmed || !isValidInstagramUsername(trimmed)) {
    return null;
  }
  return trimmed;
}

export function buildInstagramProfileUrl(username: string): string | null {
  const clean = sanitizeUsername(username);
  if (!clean) {
    return null;
  }
  return `https://www.instagram.com/${encodeURIComponent(clean)}/`;
}

function extractUsernameFromHref(href: string): string | null {
  try {
    const parsed = new URL(href);
    const host = parsed.hostname.toLowerCase();
    if (host !== 'instagram.com' && host !== 'www.instagram.com') {
      return null;
    }
    const segments = parsed.pathname.split('/').filter(Boolean);
    if (segments.length === 0) {
      return null;
    }
    // Meta exports since 2025 sometimes format profile links as /_u/<username>
    const candidate = segments[0] === '_u' ? segments[1] : segments[0];
    return candidate ? sanitizeUsername(candidate) : null;
  } catch {
    return null;
  }
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function looksLikeRelationshipRecord(item: unknown): item is RawRelationshipRecord {
  if (!isPlainObject(item)) {
    return false;
  }
  return (
    Array.isArray(item.string_list_data) ||
    typeof item.title === 'string' ||
    typeof item.username === 'string'
  );
}

function extractEntryFromRecord(record: RawRelationshipRecord): AccountEntry | null {
  let rawUsername: string | null = null;
  let timestamp: number | undefined;

  if (Array.isArray(record.string_list_data) && record.string_list_data.length > 0) {
    const first = record.string_list_data[0] as RawStringListItem | undefined;
    if (first && isPlainObject(first)) {
      if (typeof first.value === 'string' && first.value.trim().length > 0) {
        rawUsername = sanitizeUsername(first.value);
      }
      if (typeof first.timestamp === 'number' && Number.isFinite(first.timestamp)) {
        timestamp = first.timestamp;
      }
      if (!rawUsername && typeof first.href === 'string') {
        rawUsername = extractUsernameFromHref(first.href);
      }
    }
  }

  if (!rawUsername && typeof record.title === 'string' && record.title.trim().length > 0) {
    rawUsername = sanitizeUsername(record.title);
  }

  if (!rawUsername && typeof record.username === 'string' && record.username.trim().length > 0) {
    rawUsername = sanitizeUsername(record.username);
  }

  if (!rawUsername) {
    return null;
  }

  return {
    username: rawUsername,
    normalized: rawUsername.toLowerCase(),
    timestamp,
    profileUrl: buildInstagramProfileUrl(rawUsername),
  };
}

interface ExtractedCollection {
  items: unknown[];
  detectedSchema: DetectedSchemaKind;
  detectedOtherSlot?: UploadSlot;
}

function findNestedRelationshipArray(
  obj: Record<string, unknown>,
  depth = 0,
): unknown[] | null {
  if (depth > 3) {
    return null;
  }
  for (const [key, val] of Object.entries(obj)) {
    if (Array.isArray(val) && key.toLowerCase().includes('relationship')) {
      return val;
    }
    if (isPlainObject(val)) {
      const nested = findNestedRelationshipArray(val, depth + 1);
      if (nested) {
        return nested;
      }
    }
  }
  return null;
}

function detectCollection(
  parsed: unknown,
  slot: UploadSlot,
  fileName: string,
): ExtractedCollection | null {
  const lowerName = fileName.toLowerCase();

  if (Array.isArray(parsed)) {
    if (slot === 'following' && /^followers(_\d+)?\.json$/.test(lowerName)) {
      return {
        items: parsed,
        detectedSchema: 'followers_array',
        detectedOtherSlot: 'followers',
      };
    }
    return {
      items: parsed,
      detectedSchema: slot === 'followers' ? 'followers_array' : 'following_array',
    };
  }

  if (!isPlainObject(parsed)) {
    return null;
  }

  for (const key of FOLLOWING_OBJECT_KEYS) {
    if (Array.isArray(parsed[key])) {
      return {
        items: parsed[key] as unknown[],
        detectedSchema: 'following_object',
        detectedOtherSlot: slot === 'followers' ? 'following' : undefined,
      };
    }
  }

  for (const key of FOLLOWERS_OBJECT_KEYS) {
    if (Array.isArray(parsed[key])) {
      return {
        items: parsed[key] as unknown[],
        detectedSchema: 'followers_object',
        detectedOtherSlot: slot === 'following' ? 'followers' : undefined,
      };
    }
  }

  const nested = findNestedRelationshipArray(parsed);
  if (nested) {
    return {
      items: nested,
      detectedSchema: 'nested_collection',
    };
  }

  return null;
}

export function parseInstagramJsonText(
  rawText: string,
  options: { fileName: string; fileSize: number; slot: UploadSlot },
): ParsedFileResult {
  const { fileName, fileSize, slot } = options;

  if (!rawText || rawText.trim().length === 0) {
    return {
      ok: false,
      fileName,
      fileSize,
      slot,
      code: 'EMPTY_FILE',
    };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return {
      ok: false,
      fileName,
      fileSize,
      slot,
      code: 'INVALID_JSON',
    };
  }

  const collection = detectCollection(parsed, slot, fileName);
  if (!collection) {
    return {
      ok: false,
      fileName,
      fileSize,
      slot,
      code: 'UNSUPPORTED_STRUCTURE',
    };
  }

  if (collection.detectedOtherSlot) {
    return {
      ok: false,
      fileName,
      fileSize,
      slot,
      code: 'SWAPPED_FILE',
      detectedOtherSlot: collection.detectedOtherSlot,
    };
  }

  const { items, detectedSchema } = collection;

  // Empty array or recognized empty Instagram wrapper is a legitimate empty dataset
  if (items.length === 0) {
    return {
      ok: true,
      fileName,
      fileSize,
      slot,
      detectedSchema,
      entries: [],
      rawEntryCount: 0,
      duplicateCount: 0,
      skippedInvalidEntries: 0,
      isLegitimateEmpty: true,
    };
  }

  const recognizedRecords = items.filter(looksLikeRelationshipRecord);
  if (recognizedRecords.length === 0) {
    return {
      ok: false,
      fileName,
      fileSize,
      slot,
      code: 'UNSUPPORTED_STRUCTURE',
    };
  }

  const deduped = new Map<string, AccountEntry>();
  let duplicateCount = 0;
  let skippedInvalidEntries = items.length - recognizedRecords.length;

  for (const record of recognizedRecords) {
    const entry = extractEntryFromRecord(record);
    if (!entry) {
      skippedInvalidEntries += 1;
      continue;
    }
    if (deduped.has(entry.normalized)) {
      duplicateCount += 1;
    } else {
      deduped.set(entry.normalized, entry);
    }
  }

  if (deduped.size === 0) {
    return {
      ok: false,
      fileName,
      fileSize,
      slot,
      code: 'MISSING_FIELDS',
    };
  }

  return {
    ok: true,
    fileName,
    fileSize,
    slot,
    detectedSchema,
    entries: Array.from(deduped.values()),
    rawEntryCount: items.length,
    duplicateCount,
    skippedInvalidEntries,
    isLegitimateEmpty: false,
  };
}

export async function parseInstagramFile(
  file: File,
  slot: UploadSlot,
): Promise<ParsedFileResult> {
  try {
    const text = await file.text();
    return parseInstagramJsonText(text, {
      fileName: file.name,
      fileSize: file.size,
      slot,
    });
  } catch {
    return {
      ok: false,
      fileName: file.name,
      fileSize: file.size,
      slot,
      code: 'FILE_READ_ERROR',
    };
  }
}

export function mergeAccountEntries(lists: AccountEntry[][]): {
  entries: AccountEntry[];
  duplicateCount: number;
} {
  const merged = new Map<string, AccountEntry>();
  let duplicateCount = 0;

  for (const list of lists) {
    for (const entry of list) {
      if (merged.has(entry.normalized)) {
        duplicateCount += 1;
      } else {
        merged.set(entry.normalized, entry);
      }
    }
  }

  return {
    entries: Array.from(merged.values()),
    duplicateCount,
  };
}
