"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { Language } from "@/types";
import { t } from "@/lib/translations";

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(
  undefined
);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    const stored = localStorage.getItem("buildmycv_lang") as Language | null;
    if (stored === "en" || stored === "fr") {
      setLanguageState(stored); // eslint-disable-line react-hooks/set-state-in-effect
    }
  }, []);

  function setLanguage(lang: Language) {
    setLanguageState(lang);
    localStorage.setItem("buildmycv_lang", lang);
  }

  function translate(key: string): string {
    return t(key, language);
  }

  return (
    <LanguageContext.Provider
      value={{ language, setLanguage, t: translate }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context)
    throw new Error("useLanguage must be used within LanguageProvider");
  return context;
}
