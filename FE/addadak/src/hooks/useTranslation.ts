import { useEffect, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState, AppDispatch } from '../store/store';
import { toggleLanguage as toggleLangAction, setLanguage as setLangAction } from '../store/languageSlice';
import { getTranslation, type TranslationKeys, type Language } from '../translations';

export function useTranslation() {
  const dispatch = useDispatch<AppDispatch>();
  const lang = useSelector((state: RootState) => state.language.lang);

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  const t = useCallback(
    (key: TranslationKeys): string => {
      return getTranslation(key, lang);
    },
    [lang]
  );

  const toggleLanguage = useCallback(() => {
    dispatch(toggleLangAction());
  }, [dispatch]);

  const setLanguage = useCallback(
    (newLang: Language) => {
      dispatch(setLangAction(newLang));
    },
    [dispatch]
  );

  return {
    lang,
    t,
    toggleLanguage,
    setLanguage,
  };
}

export type { TranslationKeys, Language };
