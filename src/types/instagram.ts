export type UploadSlot = 'followers' | 'following';

export type AccountRelation = 'mutual' | 'not_following_back' | 'not_followed_back';

export type ResultCategory =
  | 'not_following_back'
  | 'mutual'
  | 'not_followed_back'
  | 'all_followers'
  | 'all_following';

export type SortDirection = 'asc' | 'desc';

export type DetectedSchemaKind =
  | 'followers_array'
  | 'followers_object'
  | 'following_object'
  | 'following_array'
  | 'nested_collection';

export type ParseErrorCode =
  | 'EMPTY_FILE'
  | 'INVALID_JSON'
  | 'UNSUPPORTED_STRUCTURE'
  | 'MISSING_FIELDS'
  | 'SWAPPED_FILE'
  | 'FILE_READ_ERROR';

export interface AccountEntry {
  username: string;
  normalized: string;
  timestamp?: number;
  profileUrl: string | null;
}

export interface AnalyzedAccount extends AccountEntry {
  relation: AccountRelation;
}

export interface ParsedFileSuccess {
  ok: true;
  fileName: string;
  fileSize: number;
  slot: UploadSlot;
  detectedSchema: DetectedSchemaKind;
  entries: AccountEntry[];
  rawEntryCount: number;
  duplicateCount: number;
  skippedInvalidEntries: number;
  isLegitimateEmpty: boolean;
  swappedHint?: UploadSlot;
}

export interface ParsedFileError {
  ok: false;
  fileName: string;
  fileSize: number;
  slot: UploadSlot;
  code: ParseErrorCode;
  detail?: string;
  detectedOtherSlot?: UploadSlot;
}

export type ParsedFileResult = ParsedFileSuccess | ParsedFileError;

export interface UploadedFileRecord {
  id: string;
  file: File;
  result: ParsedFileResult;
}

export interface RelationshipMetrics {
  totalFollowers: number;
  totalFollowing: number;
  mutualCount: number;
  notFollowingBackCount: number;
  notFollowedBackCount: number;
  totalUniqueAccounts: number;
  mutualOfFollowingPercent: number;
  notFollowingBackPercent: number;
  mutualOfFollowersPercent: number;
  followersOnlyOfFollowersPercent: number;
  followBackRatio: number;
}

export interface AnalysisDiagnostics {
  followerFileCount: number;
  followingFileCount: number;
  followerDuplicatesRemoved: number;
  followingDuplicatesRemoved: number;
  skippedInvalidEntries: number;
  processedAt: number;
  durationMs: number;
}

export interface AnalysisResult {
  mode: 'real' | 'demo';
  metrics: RelationshipMetrics;
  categories: Record<ResultCategory, AnalyzedAccount[]>;
  diagnostics: AnalysisDiagnostics;
}
