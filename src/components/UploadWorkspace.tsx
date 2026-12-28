import { useRef, useState } from 'react';
import type { ChangeEvent, DragEvent, PointerEvent } from 'react';
import {
  AlertCircle,
  ArrowLeftRight,
  ArrowRight,
  CheckCircle2,
  FileJson,
  Trash2,
  Upload,
  UserCheck,
  Users,
} from 'lucide-react';
import type { TranslationBundle } from '../i18n/translations';
import type { UploadedFileRecord, UploadSlot } from '../types/instagram';

interface UploadWorkspaceProps {
  t: TranslationBundle;
  followerFiles: UploadedFileRecord[];
  followingFiles: UploadedFileRecord[];
  isProcessing: boolean;
  onFilesAdded: (files: FileList | File[], slot: UploadSlot) => void;
  onRemoveFile: (id: string, slot: UploadSlot) => void;
  onSwapFile: (record: UploadedFileRecord) => void;
  onStartAnalysis: () => void;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

interface DropzoneCardProps {
  slot: UploadSlot;
  title: string;
  tag: string;
  hint: string;
  examples: string;
  dropPrompt: string;
  secondaryPrompt: string;
  multiple: boolean;
  files: UploadedFileRecord[];
  t: TranslationBundle;
  onFilesAdded: (files: FileList | File[], slot: UploadSlot) => void;
  onRemoveFile: (id: string, slot: UploadSlot) => void;
  onSwapFile: (record: UploadedFileRecord) => void;
}

function DropzoneCard({
  slot,
  title,
  tag,
  hint,
  examples,
  dropPrompt,
  secondaryPrompt,
  multiple,
  files,
  t,
  onFilesAdded,
  onRemoveFile,
  onSwapFile,
}: DropzoneCardProps) {
  const inputId = `upload-${slot}-input`;
  const inputRef = useRef<HTMLInputElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const hasValidFiles = files.some((item) => item.result.ok);
  const hasErrorFiles = files.some((item) => !item.result.ok);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    cardRef.current.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
    cardRef.current.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
  };

  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'copy';
    if (!isDragging) setIsDragging(true);
  };

  const handleDragLeave = (event: DragEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setIsDragging(false);
    }
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    if (event.dataTransfer.files && event.dataTransfer.files.length > 0) {
      onFilesAdded(event.dataTransfer.files, slot);
    }
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      onFilesAdded(event.target.files, slot);
    }
    event.target.value = '';
  };

  const isFollowers = slot === 'followers';
  const SlotIcon = isFollowers ? Users : UserCheck;

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      className={`product-card upload-spotlight flex h-full flex-col rounded-2xl border bg-[var(--bg-surface)] p-5 sm:p-6 ${
        hasErrorFiles
          ? 'border-red-400 dark:border-red-700'
          : hasValidFiles
            ? 'border-emerald-500/75 dark:border-emerald-600/75'
            : 'border-[var(--border-hairline)]'
      }`}
    >
      <div className="relative z-10 mb-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <SlotIcon
              className="h-5 w-5 shrink-0 text-[var(--accent-primary)]"
              strokeWidth={1.9}
              aria-hidden="true"
            />
            <label
              htmlFor={inputId}
              className="text-base font-bold text-[var(--ink-primary)] sm:text-lg"
            >
              {title}
            </label>
            <span className="rounded-md bg-[var(--bg-subtle)] px-2 py-0.5 text-xs font-medium text-[var(--ink-muted)]">
              {tag}
            </span>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-muted)]">{hint}</p>
        </div>

        {hasValidFiles && (
          <CheckCircle2
            className="animate-validation-pop mt-0.5 h-5 w-5 shrink-0 text-emerald-700 dark:text-emerald-400"
            strokeWidth={2}
            aria-hidden="true"
          />
        )}
      </div>

      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`relative z-10 flex flex-1 flex-col items-center justify-center rounded-xl border-[1.5px] border-dashed px-4 py-6 text-center transition-colors duration-300 ${
          isDragging
            ? 'border-[var(--accent-primary)] bg-[var(--bg-accent-soft)]'
            : 'border-[var(--border-strong)] bg-[var(--bg-canvas)]/80'
        }`}
      >
        <input
          ref={inputRef}
          id={inputId}
          type="file"
          accept=".json,application/json"
          multiple={multiple}
          onChange={handleFileChange}
          aria-describedby={`${inputId}-examples`}
          className="sr-only"
        />

        <Upload
          aria-hidden="true"
          strokeWidth={1.8}
          className={`mb-2.5 h-6 w-6 transition-transform duration-350 ${
            isDragging
              ? '-translate-y-1 text-[var(--accent-primary)]'
              : 'text-[var(--ink-muted)]'
          }`}
        />

        <p className="text-sm font-semibold text-[var(--ink-primary)]">
          {isDragging ? t.upload.dragActive : files.length > 0 ? secondaryPrompt : dropPrompt}
        </p>

        <p
          id={`${inputId}-examples`}
          className="mt-1 text-xs font-medium text-[var(--ink-muted)]"
        >
          {examples}
        </p>

        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="btn-press mt-4 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 text-sm font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
        >
          <FileJson className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
          <span>{files.length > 0 ? secondaryPrompt : t.upload.selectFile}</span>
        </button>
      </div>

      {files.length > 0 && (
        <ul className="relative z-10 mt-3.5 space-y-2" aria-label={`${title} files`}>
          {files.map((record) => {
            const { result } = record;
            if (result.ok) {
              return (
                <li
                  key={record.id}
                  className="animate-row-enter flex items-start justify-between gap-2 rounded-xl border border-emerald-300/80 bg-emerald-50/85 px-3.5 py-2.5 text-sm dark:border-emerald-800/80 dark:bg-emerald-950/40"
                >
                  <div className="flex min-w-0 items-start gap-2.5">
                    <CheckCircle2
                      className="animate-validation-pop mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p
                        title={result.fileName}
                        className="truncate text-xs font-semibold text-[var(--ink-primary)]"
                      >
                        {result.fileName}
                      </p>
                      <p className="mt-0.5 text-xs text-emerald-800 tabular-nums dark:text-emerald-300">
                        {formatBytes(result.fileSize)} ·{' '}
                        {result.isLegitimateEmpty
                          ? t.upload.emptyValidBadge
                          : t.upload.accountsDetected(result.entries.length)}
                        {result.duplicateCount > 0 && ` · ${t.upload.duplicatesMerged(result.duplicateCount)}`}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveFile(record.id, slot)}
                    aria-label={`${t.upload.removeFile} ${result.fileName}`}
                    className="btn-press inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[var(--ink-muted)] hover:bg-red-100 hover:text-red-700 dark:hover:bg-red-950 dark:hover:text-red-300"
                  >
                    <Trash2 className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
                  </button>
                </li>
              );
            }

            const errorMessage =
              result.code === 'SWAPPED_FILE'
                ? result.detectedOtherSlot === 'following'
                  ? t.upload.swappedToFollowingHint
                  : t.upload.swappedToFollowersHint
                : t.upload.errors[result.code];

            return (
              <li
                key={record.id}
                role="alert"
                className="animate-row-enter rounded-xl border border-red-300 bg-red-50 px-3.5 py-2.5 text-sm dark:border-red-900 dark:bg-red-950/50"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex min-w-0 items-start gap-2.5">
                    <AlertCircle
                      className="animate-validation-pop mt-0.5 h-4 w-4 shrink-0 text-red-700 dark:text-red-400"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p
                        title={result.fileName}
                        className="truncate text-xs font-semibold text-red-950 dark:text-red-100"
                      >
                        {result.fileName} ({formatBytes(result.fileSize)})
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-red-800 dark:text-red-200">
                        {errorMessage}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveFile(record.id, slot)}
                    aria-label={`${t.upload.removeFile} ${result.fileName}`}
                    className="btn-press inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-red-700 hover:bg-red-200/70 dark:text-red-300 dark:hover:bg-red-900"
                  >
                    <Trash2 className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
                  </button>
                </div>

                {result.code === 'SWAPPED_FILE' && (
                  <button
                    type="button"
                    onClick={() => onSwapFile(record)}
                    className="btn-press mt-2.5 inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-red-700 px-3 text-xs font-semibold text-white hover:bg-red-800 dark:bg-red-600 dark:hover:bg-red-500"
                  >
                    <ArrowLeftRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                    <span>{t.upload.swapAction}</span>
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export function UploadWorkspace({
  t,
  followerFiles,
  followingFiles,
  isProcessing,
  onFilesAdded,
  onRemoveFile,
  onSwapFile,
  onStartAnalysis,
}: UploadWorkspaceProps) {
  const validFollowers = followerFiles.filter((f) => f.result.ok);
  const validFollowing = followingFiles.filter((f) => f.result.ok);
  const hasErrors =
    followerFiles.some((f) => !f.result.ok) || followingFiles.some((f) => !f.result.ok);

  const canAnalyze = validFollowers.length > 0 && validFollowing.length > 0 && !hasErrors && !isProcessing;

  let readinessMessage: string | null = null;
  if (hasErrors) {
    readinessMessage = t.upload.fixErrorsHint;
  } else if (validFollowers.length === 0 && validFollowing.length === 0) {
    readinessMessage = t.upload.missingBothHint;
  } else if (validFollowers.length === 0) {
    readinessMessage = t.upload.missingFollowersHint;
  } else if (validFollowing.length === 0) {
    readinessMessage = t.upload.missingFollowingHint;
  }

  return (
    <section aria-label={t.upload.sectionLabel} className="space-y-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="animate-upload-left">
          <DropzoneCard
            slot="followers"
            title={t.upload.followersTitle}
            tag={t.upload.followersTag}
            hint={t.upload.followersHint}
            examples={t.upload.followersExamples}
            dropPrompt={t.upload.followersDropPrompt}
            secondaryPrompt={t.upload.followersAddMore}
            multiple
            files={followerFiles}
            t={t}
            onFilesAdded={onFilesAdded}
            onRemoveFile={onRemoveFile}
            onSwapFile={onSwapFile}
          />
        </div>

        <div className="animate-upload-right">
          <DropzoneCard
            slot="following"
            title={t.upload.followingTitle}
            tag={t.upload.followingTag}
            hint={t.upload.followingHint}
            examples={t.upload.followingExamples}
            dropPrompt={t.upload.followingDropPrompt}
            secondaryPrompt={t.upload.followingReplace}
            multiple={false}
            files={followingFiles}
            t={t}
            onFilesAdded={onFilesAdded}
            onRemoveFile={onRemoveFile}
            onSwapFile={onSwapFile}
          />
        </div>
      </div>

      {/* Primary Action Strip */}
      <div className="animate-action-bar flex flex-col items-stretch justify-between gap-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-4 sm:flex-row sm:items-center">
        <p
          role={hasErrors ? 'alert' : 'status'}
          aria-live="polite"
          className={`text-sm ${
            hasErrors
              ? 'font-semibold text-red-700 dark:text-red-300'
              : 'text-[var(--ink-muted)]'
          }`}
        >
          {readinessMessage ?? t.hero.howFastNote}
        </p>

        <button
          type="button"
          disabled={!canAnalyze}
          onClick={onStartAnalysis}
          className="btn-press group inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#3157D5] px-6 text-sm font-semibold text-white hover:bg-[#2546B8] disabled:bg-[var(--bg-subtle)] disabled:text-[var(--ink-muted)] dark:bg-[#88A8FF] dark:text-[#0F1724] dark:hover:bg-[#A5BEFF] dark:disabled:bg-[#202D42] dark:disabled:text-[#687A96]"
        >
          {isProcessing ? (
            <>
              <span
                aria-hidden="true"
                className="h-4 w-4 animate-spin rounded-full border-2 border-current/30 border-t-current"
              />
              <span>{t.upload.analyzingLabel}</span>
            </>
          ) : (
            <>
              <span>{t.upload.analyzeButton}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-250 group-hover:translate-x-0.5 group-disabled:translate-x-0"
                strokeWidth={2}
                aria-hidden="true"
              />
            </>
          )}
        </button>
      </div>
    </section>
  );
}
