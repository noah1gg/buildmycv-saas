"use client";

import { useLanguage } from "@/providers/LanguageProvider";

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <button
      onClick={() => setLanguage(language === "en" ? "fr" : "en")}
      className="rounded-lg border border-border px-3 py-2 text-sm font-medium transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      aria-label={`Switch language to ${language === "en" ? "French" : "English"}`}
    >
      {language === "en" ? "FR" : "EN"}
    </button>
  );
}
