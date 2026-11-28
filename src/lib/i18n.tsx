"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type Language = "en" | "hi";

const STORAGE_KEY = "asad:language";
const STORAGE_EVENT = "asad-language-change";

function subscribeLanguage(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(STORAGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(STORAGE_EVENT, callback);
  };
}

function getLanguageSnapshot(): Language {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored === "hi" ? "hi" : "en";
  } catch {
    return "en";
  }
}

function getLanguageServerSnapshot(): Language {
  return "en";
}

interface LanguageContextValue {
  lang: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (en: string, hi: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(
    subscribeLanguage,
    getLanguageSnapshot,
    getLanguageServerSnapshot
  );

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo<LanguageContextValue>(() => {
    const setLanguage = (next: Language) => {
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
        window.dispatchEvent(new Event(STORAGE_EVENT));
      } catch {
        // Ignore storage errors in restricted environments
      }
    };

    return {
      lang,
      setLanguage,
      toggleLanguage: () => setLanguage(lang === "en" ? "hi" : "en"),
      t: (en, hi) => (lang === "hi" ? hi : en),
    };
  }, [lang]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    return {
      lang: "en",
      setLanguage: () => {},
      toggleLanguage: () => {},
      t: (en) => en,
    };
  }
  return ctx;
}
