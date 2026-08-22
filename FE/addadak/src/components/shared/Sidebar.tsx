import type { ReactElement } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import Logo from "../Badges/Logo";
import { useDispatch } from "react-redux";
import { logout } from "../../store/authSlice";
import type { AppDispatch } from "../../store/store";
import { useTranslation, type TranslationKeys } from "../../hooks/useTranslation";

const Sidebar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const { t } = useTranslation();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/user/login');
  };

  interface tabstemp {
    icon: ReactElement;
    titleKey: TranslationKeys;
    link: string;
  }

  const tabs: Array<tabstemp> = [
    { icon: <i className="fa-regular fa-circle-user"></i>, titleKey: "profile", link: "/logged/user/profile" },
    { icon: <i className="fa-solid fa-chart-line"></i>, titleKey: "dashboard", link: "/logged/user/dashboard/chart" },
    { icon: <i className="fa-solid fa-eye"></i>, titleKey: "forecast", link: "/logged/user/dashboard/forecast" },
    { icon: <i className="fa-regular fa-credit-card"></i>, titleKey: "myWallet", link: "/logged/user/dashboard/credit" }
  ];

  return (
    <aside className="bg-secondary-purple hidden md:flex flex-col text-my-white px-6 py-1.5 w-[340px] lg:w-[250px] h-full top-0 left-0 z-50 transition-all duration-300">
      <div className="title border-b-1">
        <Logo textcolor="white" logowidth={55}></Logo>
      </div>

      <div className="tabs flex flex-col gap-10 pt-10 text-2xl">
        {tabs.map((ele, index) => {
          return (
            <div key={index}>
              <NavLink
                to={ele.link}
                className={({ isActive }: { isActive: boolean }): string =>
                  `flex flex-row gap-5 hover:text-electric-cyan ${
                    isActive ? 'text-electric-cyan' : 'text-my-white'
                  }`
                }
              >
                <div>{ele.icon}</div>
                <div>{t(ele.titleKey)}</div>
              </NavLink>
            </div>
          );
        })}
      </div>

      <div className="logout text-xl border-t border-white/20 mt-auto pb-4">
        <button
          type="button"
          className="flex flex-row items-center gap-5 pt-5 hover:text-electric-cyan cursor-pointer"
          onClick={handleLogout}
        >
          <i className="fa-solid fa-arrow-right-from-bracket"></i>
          <div>{t("logout")}</div>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;