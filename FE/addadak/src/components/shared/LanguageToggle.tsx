import { useTranslation } from "../../hooks/useTranslation";

const LanguageToggle = () => {
  const { lang, toggleLanguage } = useTranslation();

  return (
    <button
      onClick={toggleLanguage}
      type="button"
      className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-secondary-purple bg-my-white/80 hover:bg-secondary-purple text-secondary-purple hover:text-my-white transition-all duration-300 font-bold text-sm shadow-sm cursor-pointer"
      title={lang === "en" ? "التحويل إلى العربية" : "Switch to English"}
      aria-label="Toggle language"
    >
      <svg
        className="w-4 h-4 fill-current"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
      >
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
      </svg>
      <span>{lang === "en" ? "العربية" : "English"}</span>
    </button>
  );
};

export default LanguageToggle;
