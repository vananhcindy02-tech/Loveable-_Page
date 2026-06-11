import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import viContent from "@/content/hah-ai.json";
import enContent from "@/content/hah-ai.en.json";

export type Lang = "vi" | "en";
export type Content = typeof viContent;

const STORAGE_KEY = "hah-lang";

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  content: Content;
  t: (vi: string, en: string) => string;
};

const LanguageContext = createContext<Ctx | null>(null);

function readInitialLang(): Lang {
  if (typeof window === "undefined") return "vi";
  const stored = window.localStorage.getItem(STORAGE_KEY);
  return stored === "en" ? "en" : "vi";
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("vi");

  // Hydrate from localStorage on mount (avoids SSR mismatch)
  useEffect(() => {
    setLangState(readInitialLang());
  }, []);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang;
    }
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, l);
    }
  }, []);

  const value = useMemo<Ctx>(() => {
    const content = (lang === "en" ? enContent : viContent) as Content;
    return {
      lang,
      setLang,
      content,
      t: (vi: string, en: string) => (lang === "en" ? en : vi),
    };
  }, [lang, setLang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used within LanguageProvider");
  return ctx;
}

export function useContent(): Content {
  return useLang().content;
}

export function useT() {
  return useLang().t;
}
