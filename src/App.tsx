import { useCallback, useEffect, useRef, useState } from 'react';
import { BookOpen, Lock, Play } from 'lucide-react';
import { TRANSLATIONS } from './i18n/translations';
import { useLanguage } from './hooks/useLanguage';
import { useTheme } from './hooks/useTheme';
import { parseInstagramFile } from './lib/instagramParser';
import { analyzeRelationships } from './lib/relationshipAnalyzer';
import { buildDemoAnalysis } from './lib/demoData';
import type {
  AnalysisResult,
  ParsedFileSuccess,
  UploadedFileRecord,
  UploadSlot,
} from './types/instagram';
import { Header, type NavSection } from './components/Header';
import { UploadWorkspace } from './components/UploadWorkspace';
import { AnalysisDashboard } from './components/AnalysisDashboard';
import { InteractiveGuideModal } from './components/InteractiveGuideModal';
import { AboutPanel } from './components/AboutPanel';
import { GuideSection } from './components/GuideSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { ToastContainer, type ToastMessage } from './components/Toast';

export function App() {
  const { language, setLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const t = TRANSLATIONS[language];

  const [followerFiles, setFollowerFiles] = useState<UploadedFileRecord[]>([]);
  const [followingFiles, setFollowingFiles] = useState<UploadedFileRecord[]>([]);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [activeNav, setActiveNav] = useState<NavSection>('home');
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const toastIdRef = useRef(1);
  const fileIdRef = useRef(1);

  useEffect(() => {
    document.title = t.metaTitle;
  }, [t.metaTitle]);

  const notify = useCallback((tone: ToastMessage['tone'], text: string) => {
    const id = toastIdRef.current++;
    setToasts([{ id, tone, text }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3200);
  }, []);

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const handleFilesAdded = useCallback(async (fileList: FileList | File[], slot: UploadSlot) => {
    const files = Array.from(fileList);
    if (files.length === 0) return;

    const parsedRecords: UploadedFileRecord[] = await Promise.all(
      files.map(async (file) => ({
        id: `${slot}-${fileIdRef.current++}-${file.name}`,
        file,
        result: await parseInstagramFile(file, slot),
      })),
    );

    if (slot === 'followers') {
      setFollowerFiles((prev) => {
        const existingNames = new Set(parsedRecords.map((r) => `${r.file.name}:${r.file.size}`));
        const kept = prev.filter((r) => !existingNames.has(`${r.file.name}:${r.file.size}`));
        return [...kept, ...parsedRecords];
      });
    } else {
      const latest = parsedRecords[parsedRecords.length - 1];
      setFollowingFiles(latest ? [latest] : []);
    }

    setAnalysis((prev) => (prev?.mode === 'demo' ? null : prev));
  }, []);

  const handleRemoveFile = useCallback((id: string, slot: UploadSlot) => {
    if (slot === 'followers') {
      setFollowerFiles((prev) => prev.filter((item) => item.id !== id));
    } else {
      setFollowingFiles((prev) => prev.filter((item) => item.id !== id));
    }
  }, []);

  const handleSwapFile = useCallback(
    async (record: UploadedFileRecord) => {
      const targetSlot: UploadSlot = record.result.slot === 'followers' ? 'following' : 'followers';
      const reparsed = await parseInstagramFile(record.file, targetSlot);
      const movedRecord: UploadedFileRecord = {
        id: `${targetSlot}-${fileIdRef.current++}-${record.file.name}`,
        file: record.file,
        result: reparsed,
      };

      if (record.result.slot === 'followers') {
        setFollowerFiles((prev) => prev.filter((item) => item.id !== record.id));
        setFollowingFiles([movedRecord]);
      } else {
        setFollowingFiles((prev) => prev.filter((item) => item.id !== record.id));
        setFollowerFiles((prev) => [...prev, movedRecord]);
      }

      notify('info', t.toasts.filesSwapped);
    },
    [notify, t.toasts.filesSwapped],
  );

  const handleStartAnalysis = useCallback(() => {
    const validFollowers = followerFiles
      .map((item) => item.result)
      .filter((res): res is ParsedFileSuccess => res.ok);
    const validFollowing = followingFiles
      .map((item) => item.result)
      .filter((res): res is ParsedFileSuccess => res.ok);

    if (validFollowers.length === 0 || validFollowing.length === 0) {
      return;
    }

    setIsProcessing(true);
    window.requestAnimationFrame(() => {
      const computed = analyzeRelationships({
        followerFiles: validFollowers,
        followingFiles: validFollowing,
        mode: 'real',
      });
      setAnalysis(computed);
      setIsProcessing(false);
      notify('success', t.toasts.analysisReady(computed.metrics.notFollowingBackCount));
      window.setTimeout(() => {
        document.getElementById('hasil-analisis')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 90);
    });
  }, [followerFiles, followingFiles, notify, t.toasts]);

  const handleLoadDemo = useCallback(() => {
    setFollowerFiles([]);
    setFollowingFiles([]);
    const demoResult = buildDemoAnalysis();
    setAnalysis(demoResult);
    notify('info', t.toasts.demoLoaded);
    window.setTimeout(() => {
      document.getElementById('hasil-analisis')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 90);
  }, [notify, t.toasts.demoLoaded]);

  const handleReset = useCallback(() => {
    setFollowerFiles([]);
    setFollowingFiles([]);
    setAnalysis(null);
    notify('info', t.toasts.dataCleared);
  }, [notify, t.toasts.dataCleared]);

  const handleExitDemo = useCallback(() => {
    setAnalysis(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleCloseAbout = useCallback(() => {
    setIsAboutOpen(false);
    setActiveNav((prev) => (prev === 'about' ? 'home' : prev));
  }, []);

  return (
    <div className="flex min-h-dvh flex-col bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      <a
        href="#beranda"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#3157D5] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        {t.skipToContent}
      </a>

      <Header
        t={t}
        language={language}
        onLanguageChange={setLanguage}
        theme={theme}
        onToggleTheme={toggleTheme}
        activeNav={activeNav}
        onSelectNav={setActiveNav}
        onOpenAbout={() => setIsAboutOpen(true)}
        onOpenGuide={() => setIsGuideOpen(true)}
      />

      <main id="beranda" className="flex-1 scroll-mt-20">
        {/* Clean Modern Product UI Opening + Immediate Upload Workspace */}
        <section className="mx-auto max-w-6xl px-4 pt-7 pb-14 sm:px-6 sm:pt-10 sm:pb-16">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="animate-hero-sub inline-flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300">
                <Lock className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                <span>{t.hero.privacyNote}</span>
              </div>

              <h1 className="animate-hero-mask mt-4 text-[clamp(1.85rem,3.6vw,2.75rem)] leading-[1.12] font-bold tracking-[-0.03em] text-[var(--ink-primary)]">
                {t.hero.titleLine1}{' '}
                <span className="text-[var(--accent-primary)]">{t.hero.titleLine2}</span>
              </h1>

              <p className="animate-hero-sub mt-3 max-w-xl text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                {t.hero.subtitle}
              </p>
            </div>

            <div className="animate-hero-actions flex flex-wrap items-center gap-2.5 lg:col-span-5 lg:justify-end">
              <button
                type="button"
                onClick={() => setIsGuideOpen(true)}
                className="btn-press inline-flex min-h-11 items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 text-sm font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
              >
                <BookOpen className="h-4 w-4 shrink-0" strokeWidth={1.9} aria-hidden="true" />
                <span>{t.hero.guideButton}</span>
              </button>

              <button
                type="button"
                onClick={handleLoadDemo}
                className="btn-press inline-flex min-h-11 items-center gap-2 rounded-xl bg-[var(--bg-accent-soft)] px-4 text-sm font-semibold text-[var(--accent-soft-ink)] hover:bg-[#3157D5] hover:text-white dark:hover:bg-[#88A8FF] dark:hover:text-[#0F1724]"
              >
                <Play className="h-4 w-4 shrink-0 fill-current" strokeWidth={1.9} aria-hidden="true" />
                <span>{t.hero.demoButton}</span>
              </button>
            </div>
          </div>

          <div className="mt-7 sm:mt-8">
            <UploadWorkspace
              t={t}
              followerFiles={followerFiles}
              followingFiles={followingFiles}
              isProcessing={isProcessing}
              onFilesAdded={handleFilesAdded}
              onRemoveFile={handleRemoveFile}
              onSwapFile={handleSwapFile}
              onStartAnalysis={handleStartAnalysis}
            />
          </div>

          {analysis && (
            <div className="mt-12 border-t border-[var(--border-hairline)] pt-10">
              <AnalysisDashboard
                t={t}
                language={language}
                analysis={analysis}
                onExitDemo={handleExitDemo}
                onReset={handleReset}
                onNotify={notify}
              />
            </div>
          )}
        </section>

        <GuideSection t={t} onOpenGuide={() => setIsGuideOpen(true)} />
        <FaqSection t={t} />
      </main>

      <Footer t={t} onOpenAbout={() => setIsAboutOpen(true)} />

      <InteractiveGuideModal
        isOpen={isGuideOpen}
        t={t}
        onClose={() => setIsGuideOpen(false)}
      />

      <AboutPanel
        isOpen={isAboutOpen}
        t={t}
        onClose={handleCloseAbout}
      />

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}

export default App;
