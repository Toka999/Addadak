import { NavLink } from "react-router-dom";
import gas from "../../assets/Gas.png";
import spark from "../../assets/spark.png";
import water from "../../assets/WaterDrop.png";
import { useSelector, useDispatch } from "react-redux";
import { useTranslation } from "react-i18next";
import type { RootState, AppDispatch } from "../../store/store";
import { utilityHandler } from "../../store/utilitySlice";
import LangBtn from "./LangBtn";

interface LoggedHeaderProps {
    onMenuClick: () => void;
}

const LoggedHeader = ({ onMenuClick }: LoggedHeaderProps) => {
    const { t } = useTranslation();
    const { firstName } = useSelector((state: RootState) => state.auth);
    const dispatch = useDispatch<AppDispatch>();
    const { utility } = useSelector((state: RootState) => state.utility);

    const linkClass = (isActiveUtility: string, activeClass: string) =>
        `flex h-10 w-10 flex-row items-center justify-center rounded-xl p-1.5 transition-all duration-300 sm:h-auto sm:w-14 lg:w-32 lg:gap-3 lg:p-2 ${
            utility === isActiveUtility
                ? `bg-secondary-purple text-my-white ${activeClass}`
                : "text-black/40 hover:text-black"
        }`;

    return (
        <header className="flex min-h-[64px] w-full flex-row items-center justify-between gap-2 border-b border-b-secondary-purple bg-secondary-purple/20 px-3 py-2 shadow-lg sm:px-6 md:px-10">
            {/* Left side: hamburger + welcome title */}
            <div className="flex min-w-0 flex-1 items-center gap-2">
                <button
                    onClick={onMenuClick}
                    className="shrink-0 text-2xl text-secondary-purple hover:text-secondary-purple/80 focus:outline-none md:hidden"
                    aria-label="Open sidebar"
                >
                    <i className="fa-solid fa-bars"></i>
                </button>
                <div className="title truncate text-base font-bold transition-all sm:text-2xl md:text-4xl">
                    {t("nav.welcome", { name: firstName || "" })}
                </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
                <LangBtn />

                {/* Utility switcher */}
                <div className="buttons flex flex-row items-center gap-1 rounded-xl border border-secondary-purple p-1 shadow-md shadow-secondary-purple/40 sm:gap-2">
                <NavLink
                    to="/logged/user/dashboard/chart"
                    className={linkClass("Electricity", "hover:text-electric-cyan")}
                    onClick={() => dispatch(utilityHandler({ utility: "Electricity" }))}
                    title={t("nav.electricity")}
                >
                    <img src={spark} alt={t("nav.electricity")} className="h-7 w-7 shrink-0 object-contain sm:h-9 sm:w-9" />
                    <span className="hidden font-bold lg:inline">{t("nav.electricity")}</span>
                </NavLink>

                <NavLink
                    to="/logged/user/dashboard/chart"
                    className={linkClass("Gas", "hover:text-gas-yellow")}
                    onClick={() => dispatch(utilityHandler({ utility: "Gas" }))}
                    title={t("nav.gas")}
                >
                    <img src={gas} alt={t("nav.gas")} className="h-7 w-7 shrink-0 object-contain sm:h-9 sm:w-9" />
                    <span className="hidden font-bold lg:inline">{t("nav.gas")}</span>
                </NavLink>

                <NavLink
                    to="/logged/user/dashboard/chart"
                    className={linkClass("Water", "hover:text-blue")}
                    onClick={() => dispatch(utilityHandler({ utility: "Water" }))}
                    title={t("nav.water")}
                >
                    <img src={water} alt={t("nav.water")} className="h-7 w-7 shrink-0 object-contain sm:h-9 sm:w-9" />
                    <span className="hidden font-bold lg:inline">{t("nav.water")}</span>
                </NavLink>
                </div>
            </div>
        </header>
    );
};

export default LoggedHeader;
