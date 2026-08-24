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
}

const LoggedHeader = ({ title: _title }: LoggedHeaderProps) => {
  const { firstName } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch<AppDispatch>();
  const { utility } = useSelector((state: RootState) => state.utility);
  const { t } = useTranslation();

  return (
    <header className="flex flex-row justify-between items-center px-4 md:px-10 h-20 bg-secondary-purple/20 border-b border-b-secondary-purple shadow-lg w-full py-3">
      <div className="title text-xl sm:text-2xl md:text-3xl font-bold transition-all flex items-center gap-4">
        <span>{t("welcome")}{firstName ? `, ${firstName}` : ""}</span>
      </div>

      <div className="flex flex-row items-center gap-3 sm:gap-4">
        <div className="buttons gap-3 sm:gap-5 flex flex-row border rounded-xl p-1 border-secondary-purple shadow-md shadow-secondary-purple/40">
          <NavLink
            to="/logged/user/dashboard/chart"
            className={`rounded-xl flex flex-row items-center gap-3 justify-center w-auto md:w-36 p-2 sm:p-1.5 duration-300 ${
              utility === "electricity"
                ? "bg-secondary-purple text-my-white hover:text-electric-cyan"
                : "text-black/40 hover:text-black"
            }`}
            onClick={() => dispatch(utilityHandler({ utility: "electricity" }))}
          >
            <img src={spark} alt="sparkIcon" className="w-8 h-8 md:w-10 md:h-10 object-contain" />
            <span className="font-bold hidden md:inline">{t("electricity")}</span>
          </NavLink>

          <NavLink
            to="/logged/user/dashboard/chart"
            className={`duration-300 rounded-xl flex flex-row items-center gap-3 w-auto md:w-36 p-2 sm:p-1.5 justify-center ${
              utility === "gas"
                ? "bg-secondary-purple text-my-white hover:text-gas-yellow"
                : "text-black/40 hover:text-black"
            }`}
            onClick={() => dispatch(utilityHandler({ utility: "gas" }))}
          >
            <img src={gas} alt="fireIcon" className="w-8 h-8 md:w-10 md:h-10 object-contain" />
            <span className="font-bold hidden md:inline">{t("gas")}</span>
          </NavLink>

          <NavLink
            to="/logged/user/dashboard/chart"
            className={`duration-300 rounded-xl flex flex-row items-center gap-3 w-auto md:w-36 p-2 sm:p-1.5 justify-center ${
              utility === "water"
                ? "bg-secondary-purple text-my-white hover:text-blue"
                : "text-black/40 hover:text-black"
            }`}
            onClick={() => dispatch(utilityHandler({ utility: "water" }))}
          >
            <img src={water} alt="fireIcon" className="w-8 h-8 md:w-10 md:h-10 object-contain" />
            <span className="font-bold hidden md:inline">{t("water")}</span>
          </NavLink>
        </div>

        <RefreshButton />
        <LanguageToggle />
      </div>
    </header>
  );
};

export default LoggedHeader;