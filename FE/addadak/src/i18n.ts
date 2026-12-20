import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import enTranslation from "./locales/en.json";
import arTranslation from "./locales/ar.json";

const applyDocumentLanguage = (language: string) => {
  const isArabic = language.toLowerCase().startsWith("ar");
  document.documentElement.lang = language;
  document.documentElement.dir = isArabic ? "rtl" : "ltr";
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: enTranslation },
      ar: { translation: arTranslation },
    },
    fallbackLng: "en",
    supportedLngs: ["en", "ar"],
    detection: {
      order: ["localStorage", "navigator"],
      caches: ["localStorage"],
      lookupLocalStorage: "addadak-language",
    },
    interpolation: {
      escapeValue: false,
    },
  });

i18n.on("languageChanged", applyDocumentLanguage);
applyDocumentLanguage(i18n.language || "en");

export default i18n;
