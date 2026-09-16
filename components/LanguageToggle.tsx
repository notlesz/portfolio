"use client";

import { useLanguage } from "@/context/LanguageContext";

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      className="flex items-center gap-1 p-1 rounded-full bg-white/5 border border-white/10"
      aria-label="Language selector"
      role="group"
    >
      <button
        type="button"
        onClick={() => setLanguage("pt")}
        aria-pressed={language === "pt"}
        className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all duration-300 ${
          language === "pt"
            ? "bg-primary text-secondary shadow-[0_0_10px_rgba(34,211,238,0.3)]"
            : "text-text-secondary hover:text-white"
        }`}
      >
        PT
      </button>
      <button
        type="button"
        onClick={() => setLanguage("en")}
        aria-pressed={language === "en"}
        className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all duration-300 ${
          language === "en"
            ? "bg-primary text-secondary shadow-[0_0_10px_rgba(34,211,238,0.3)]"
            : "text-text-secondary hover:text-white"
        }`}
      >
        EN
      </button>
    </div>
  );
}
