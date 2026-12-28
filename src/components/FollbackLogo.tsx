interface FollbackLogoProps {
  variant?: 'full' | 'compact' | 'mark';
  className?: string;
}

const MARK_MAIN_PATH = 'M18 82V28Q18 16 30 16H84L69 32H35V46H62L48 62H35V82Z';
const MARK_ACCENT_PATH = 'M70 46H92L77 62H55Z';

function SplitFMark({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="16 14 78 70"
      aria-hidden="true"
      className={`${className} shrink-0 overflow-visible`}
    >
      <path
        id="mark-main"
        d={MARK_MAIN_PATH}
        className="follback-mark-main fill-[#3157D5] dark:fill-[#88A8FF]"
      />
      <path
        id="mark-accent"
        d={MARK_ACCENT_PATH}
        className="follback-mark-accent fill-[#A8C8FF] dark:fill-[#D0E2FF]"
      />
    </svg>
  );
}

/**
 * Approved Split-F symbol paired with prominently sized DM Sans Bold wordmark
 * so "follback" stays bold and legible without enlarging header height.
 */
export function FollbackLogo({ variant = 'full', className = '' }: FollbackLogoProps) {
  if (variant === 'mark') {
    return (
      <span className={`inline-flex items-center ${className}`}>
        <SplitFMark className="h-8 w-8" />
      </span>
    );
  }

  if (variant === 'compact') {
    return (
      <span className={`inline-flex items-center gap-2 ${className}`}>
        <SplitFMark className="h-7 w-7" />
        <span className="text-[21px] leading-none font-bold tracking-[-0.035em] text-[var(--ink-primary)]">
          follback
        </span>
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <SplitFMark className="h-9 w-9" />
      <span className="flex flex-col justify-center">
        <span className="text-[23px] leading-[1.02] font-bold tracking-[-0.035em] text-[var(--ink-primary)] sm:text-[25px]">
          follback
        </span>
        <span className="mt-0.5 text-[10.5px] leading-none font-medium tracking-[-0.01em] text-[var(--ink-muted)]">
          Instagram Follower Analyzer
        </span>
      </span>
    </span>
  );
}
