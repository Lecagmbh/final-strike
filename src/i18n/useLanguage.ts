// ============================================
// FINAL STRIKE - LANGUAGE SYSTEM
// Default: English | Auto-detect browser language
// ============================================

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { translations, Language, SUPPORTED_LANGUAGES, LANGUAGE_NAMES, LANGUAGE_FLAGS } from './translations';

interface LanguageState {
  language: Language;
  setLanguage: (lang: Language) => void;
  initialized: boolean;
}

// Detect browser language
function detectBrowserLanguage(): Language {
  try {
    // Check navigator.language (e.g., "de-DE", "en-US")
    const browserLang = navigator.language?.split('-')[0]?.toLowerCase();
    
    if (browserLang && SUPPORTED_LANGUAGES.includes(browserLang as Language)) {
      return browserLang as Language;
    }
    
    // Check navigator.languages array
    for (const lang of navigator.languages || []) {
      const shortLang = lang.split('-')[0].toLowerCase();
      if (SUPPORTED_LANGUAGES.includes(shortLang as Language)) {
        return shortLang as Language;
      }
    }
  } catch (e) {
    // Silent fail
  }
  
  // Default to English
  return 'en';
}

export const useLanguageStore = create<LanguageState>()(
  persist(
    (set) => ({
      language: 'en',
      initialized: false,
      setLanguage: (language) => set({ language, initialized: true }),
    }),
    { 
      name: 'final-strike-language',
      onRehydrateStorage: () => (state) => {
        if (state && !state.initialized) {
          const detected = detectBrowserLanguage();
          state.language = detected;
          state.initialized = true;
        }
      },
    }
  )
);

// Translation hook
export function useTranslation() {
  const { language, setLanguage } = useLanguageStore();

  const t = (category: string, key?: string): string => {
    // Direct key lookup (try all categories)
    if (!key) {
      for (const cat of Object.keys(translations)) {
        const catObj = translations[cat as keyof typeof translations] as Record<string, Record<Language, string>>;
        if (catObj && catObj[category]) {
          return catObj[category][language] || catObj[category]['en'] || category;
        }
      }
      return category;
    }

    // Category + key lookup
    const cat = translations[category as keyof typeof translations] as Record<string, Record<Language, string>>;
    if (cat && cat[key]) {
      return cat[key][language] || cat[key]['en'] || key;
    }

    return key;
  };

  return { 
    t, 
    language, 
    setLanguage,
    languages: SUPPORTED_LANGUAGES,
    languageNames: LANGUAGE_NAMES,
    languageFlags: LANGUAGE_FLAGS,
  };
}

export { LANGUAGE_NAMES, LANGUAGE_FLAGS };
export default useLanguageStore;
