import { useTranslation } from "react-i18next";

const LangBtn = () => {
  const { i18n } = useTranslation();
  const isArabic = i18n.language.toLowerCase().startsWith("ar");

  const toggleLanguage = () => {
    void i18n.changeLanguage(isArabic ? "en" : "ar");
  };

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      title={isArabic ? "Switch to English" : "التبديل إلى العربية"}
      aria-label={isArabic ? "Switch to English" : "Switch to Arabic"}
      className="inline-flex h-9 min-w-9 items-center justify-center rounded-lg border border-secondary-purple bg-my-white px-2.5 text-xs font-bold text-secondary-purple shadow-sm transition-all hover:bg-secondary-purple hover:text-my-white"
    >
      {isArabic ? "EN" : "ع"}
    </button>
  );
};

export default LangBtn;
