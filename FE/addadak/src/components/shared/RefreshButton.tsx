import { useState } from "react";
import { useTranslation } from "../../hooks/useTranslation";

interface RefreshButtonProps {
  className?: string;
}

const RefreshButton = ({ className = "" }: RefreshButtonProps) => {
  const { t } = useTranslation();
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = () => {
    if (isRefreshing) return;
    setIsRefreshing(true);
    window.location.reload();
  };

  return (
    <button
      onClick={handleRefresh}
      disabled={isRefreshing}
      type="button"
      className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border border-secondary-purple bg-my-white/80 hover:bg-secondary-purple text-secondary-purple hover:text-my-white transition-all duration-300 font-bold text-sm shadow-sm cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
      title={t("refresh")}
      aria-label={t("refresh")}
    >
      <i className={`fa-solid fa-arrows-rotate ${isRefreshing ? "fa-spin" : ""}`}></i>
      <span className="hidden sm:inline">{t("refresh")}</span>
    </button>
  );
};

export default RefreshButton;
