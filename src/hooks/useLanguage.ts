import { useCallback, useEffect, useState } from 'react';
import type { Language } from '../i18n/translations';

const STORAGE_KEY = 'ig-checker-lang';

function readInitialLanguage(): Language {
  if (typeof window === 'undefined') {
    return 'id';
  }
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'id' || saved === 'en') {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'id';
}

export function useLanguage() {
  const [language, setLanguageState] = useState<Language>(readInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Ignore storage write failures
    }
  }, [language]);

  const setLanguage = useCallback((next: Language) => {
    setLanguageState(next);
  }, []);

  return { language, setLanguage };
}
