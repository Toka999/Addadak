import Logo from "../Badges/Logo";
import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import LangBtn from "../shared/LangBtn";

const RootHeader = () => {
    const { t } = useTranslation();

    return (
        <header className="sticky top-0 z-50 flex w-full flex-row items-center justify-between gap-2 border-b border-secondary-purple bg-secondary-purple/20 px-4 py-3 shadow-lg backdrop-blur-sm sm:px-6 md:px-16 lg:px-24 md:py-4">
            <Logo textcolor="purple" logowidth={65}></Logo>
            <div className="buttons flex flex-row items-center gap-2 sm:gap-4 md:gap-6">
                <LangBtn />
                <button className="flex h-10 min-w-[92px] items-center justify-center whitespace-nowrap rounded-lg border border-secondary-purple bg-my-white px-3 text-xs font-bold text-secondary-purple shadow-md transition-all duration-300 hover:cursor-pointer hover:bg-secondary-purple hover:text-my-white sm:min-w-[110px] sm:text-sm">
                    <NavLink to="/user/login">{t("nav.login")}</NavLink>
                </button>

                <button className="flex h-10 min-w-[92px] items-center justify-center whitespace-nowrap rounded-lg bg-secondary-purple px-3 text-xs font-bold text-my-white shadow-md transition-all duration-300 hover:cursor-pointer hover:border hover:border-secondary-purple hover:bg-my-white hover:text-secondary-purple sm:min-w-[110px] sm:text-sm">
                    <NavLink to="/user/register">{t("nav.signUp")}</NavLink>
                </button>
            </div>
        </header>
    );
};

export default RootHeader;
