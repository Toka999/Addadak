import Logo from "../Badges/Logo";
import { NavLink } from "react-router-dom";
import LanguageToggle from "../shared/LanguageToggle";
import RefreshButton from "../shared/RefreshButton";
import { useTranslation } from "../../hooks/useTranslation";

const RootHeader = () => {
  const { t } = useTranslation();

  return (
    <header
      className="flex flex-wrap sm:flex-row justify-between items-center
      border-b border-secondary-purple
      shadow-lg px-3 py-2.5 sm:px-6 md:px-16 lg:px-24
      sticky top-0 z-50 w-full
      backdrop-blur-sm
      bg-secondary-purple/20 gap-2 sm:gap-4"
    >
      <Logo textcolor="purple" logowidth={60} />

      <div className="buttons flex flex-wrap items-center gap-2 sm:gap-4">
        <RefreshButton />
        <LanguageToggle />

        <NavLink
          to="/user/login"
          className="shadow-md
          bg-my-white
          border border-secondary-purple
          px-3 sm:px-4 py-1.5 sm:py-2
          rounded-lg
          text-secondary-purple font-bold text-xs sm:text-sm
          hover:bg-secondary-purple
          hover:text-my-white
          hover:cursor-pointer
          transition-colors duration-300 text-center"
        >
          {t("login")}
        </NavLink>

        <NavLink
          to="/user/register"
          className="shadow-md
          bg-secondary-purple
          border border-secondary-purple
          px-3 sm:px-4 py-1.5 sm:py-2
          rounded-lg
          text-my-white font-bold text-xs sm:text-sm
          hover:bg-my-white
          hover:text-secondary-purple
          hover:cursor-pointer
          transition-colors duration-300 text-center"
        >
          {t("signUp")}
        </NavLink>
      </div>
    </header>
  );
};

export default RootHeader;