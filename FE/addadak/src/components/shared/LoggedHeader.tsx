import { NavLink } from "react-router-dom";
import gas from "../../assets/Gas.png";
import spark from "../../assets/spark.png";
import water from "../../assets/WaterDrop.png";
import { useSelector, useDispatch } from 'react-redux';
import type { RootState, AppDispatch } from '../../store/store';
import { utilityHandler } from "../../store/utilitySlice";
import LanguageToggle from "./LanguageToggle";
import RefreshButton from "./RefreshButton";
import { useTranslation } from "../../hooks/useTranslation";

interface LoggedHeaderProps {
  title?: string;
  onToggleMobileSidebar?: () => void;
}

const LoggedHeader = ({ title: _title, onToggleMobileSidebar }: LoggedHeaderProps) => {
  const { firstName } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch<AppDispatch>();
  const { utility } = useSelector((state: RootState) => state.utility);
  const { t } = useTranslation();

  return (
    <header className="flex flex-wrap sm:flex-row justify-between items-center px-3 sm:px-6 md:px-10 min-h-16 md:h-20 bg-secondary-purple/20 border-b border-b-secondary-purple shadow-lg w-full py-2.5 sm:py-3 gap-2">
      <div className="title flex items-center gap-2 sm:gap-4">
        {onToggleMobileSidebar && (
          <button
            type="button"
            onClick={onToggleMobileSidebar}
            className="md:hidden p-2 rounded-lg text-secondary-purple hover:bg-secondary-purple/20 cursor-pointer focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            <i className="fa-solid fa-bars text-xl"></i>
          </button>
        )}
        <span className="text-base sm:text-xl md:text-2xl font-bold transition-all truncate max-w-[180px] sm:max-w-none">
          {t("welcome")}{firstName ? `, ${firstName}` : ""}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2 sm:gap-4">
        <div className="buttons gap-1 sm:gap-3 flex flex-row border rounded-xl p-1 border-secondary-purple shadow-md shadow-secondary-purple/40 bg-my-white/30">
          <NavLink
            to="/logged/user/dashboard/electricity"
            className={`rounded-lg flex flex-row items-center gap-1.5 sm:gap-3 justify-center px-2 py-1 sm:px-3 sm:py-1.5 duration-300 ${
              utility === "electricity"
                ? "bg-secondary-purple text-my-white hover:text-electric-cyan"
                : "text-black/60 hover:text-black"
            }`}
            onClick={() => dispatch(utilityHandler({ utility: "electricity" }))}
          >
            <img src={spark} alt="sparkIcon" className="w-6 h-6 sm:w-8 sm:h-8 md:w-9 md:h-9 object-contain" />
            <span className="font-bold text-xs sm:text-sm hidden md:inline">{t("electricity")}</span>
          </NavLink>

          <NavLink
            to="/logged/user/dashboard/gas"
            className={`duration-300 rounded-lg flex flex-row items-center gap-1.5 sm:gap-3 px-2 py-1 sm:px-3 sm:py-1.5 justify-center ${
              utility === "gas"
                ? "bg-secondary-purple text-my-white hover:text-gas-yellow"
                : "text-black/60 hover:text-black"
            }`}
            onClick={() => dispatch(utilityHandler({ utility: "gas" }))}
          >
            <img src={gas} alt="fireIcon" className="w-6 h-6 sm:w-8 sm:h-8 md:w-9 md:h-9 object-contain" />
            <span className="font-bold text-xs sm:text-sm hidden md:inline">{t("gas")}</span>
          </NavLink>

          <NavLink
            to="/logged/user/dashboard/water"
            className={`duration-300 rounded-lg flex flex-row items-center gap-1.5 sm:gap-3 px-2 py-1 sm:px-3 sm:py-1.5 justify-center ${
              utility === "water"
                ? "bg-secondary-purple text-my-white hover:text-blue"
                : "text-black/60 hover:text-black"
            }`}
            onClick={() => dispatch(utilityHandler({ utility: "water" }))}
          >
            <img src={water} alt="waterIcon" className="w-6 h-6 sm:w-8 sm:h-8 md:w-9 md:h-9 object-contain" />
            <span className="font-bold text-xs sm:text-sm hidden md:inline">{t("water")}</span>
          </NavLink>
        </div>

        <div className="flex items-center gap-2">
          <RefreshButton />
          <LanguageToggle />
        </div>
      </div>
    </header>
  );
};

export default LoggedHeader;