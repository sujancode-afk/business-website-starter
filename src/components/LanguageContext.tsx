import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { translations, type Translations } from "@/content/translations";
import type { Lang } from "@/content/site";

// The website opens in Kannada. Change "kn" to "en" to open in English instead.
const DEFAULT_LANGUAGE: Lang = "kn";
const STORAGE_KEY = "temple-language";

type LanguageValue = { lang: Lang; setLang: (lang: Lang) => void; t: Translations };

const LanguageContext = createContext<LanguageValue>({
  lang: DEFAULT_LANGUAGE,
  setLang: () => {},
  t: translations[DEFAULT_LANGUAGE],
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(DEFAULT_LANGUAGE);

  // Remember the visitor's choice when they come back later
  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "kn" || saved === "en") setLangState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  function setLang(next: Lang) {
    setLangState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: translations[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

// Use inside any page:  const { lang, t } = useLanguage();
export function useLanguage() {
  return useContext(LanguageContext);
}
