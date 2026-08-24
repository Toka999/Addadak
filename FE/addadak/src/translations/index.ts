import { en, type TranslationKeys } from './en';
import { ar } from './ar';

export type Language = 'en' | 'ar';

export const translations: Record<Language, Record<TranslationKeys, string>> = {
  en,
  ar,
};

export function getTranslation(key: TranslationKeys, lang: Language): string {
  const dict = translations[lang] || translations.en;
  return dict[key] || translations.en[key] || key;
}

export type { TranslationKeys };
