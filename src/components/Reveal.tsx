import type { ReactNode } from 'react';
import { useInViewReveal } from '../hooks/useInViewReveal';

export type RevealVariant = 'fade-up' | 'slide-left' | 'slide-right' | 'clip-up' | 'zoom-in';

interface RevealProps {
  children: ReactNode;
  variant?: RevealVariant;
  delayMs?: number;
  className?: string;
}

export function Reveal({
  children,
  variant = 'fade-up',
  delayMs = 0,
  className = '',
}: RevealProps) {
  const { ref, visible } = useInViewReveal();

  return (
    <div
      ref={ref}
      data-reveal={variant}
      data-visible={visible ? 'true' : 'false'}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`scroll-reveal ${className}`}
    >
      {children}
    </div>
  );
}
