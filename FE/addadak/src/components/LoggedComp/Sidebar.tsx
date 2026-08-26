import type { ReactElement } from "react";
import { Link } from "react-router-dom";
import Logo from "../Badges/Logo";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../Contexts/AuthContext";
import { useTranslation, type TranslationKeys } from "../../hooks/useTranslation";

interface SidebarProps {
  isMobileOpen?: boolean;
  onClose?: () => void;
}

const Sidebar = ({ isMobileOpen = false, onClose }: SidebarProps) => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { Logout } = useAuth()!;

    const logout = () => {
        Logout();
        if (onClose) onClose();
        navigate('/user/login');
    };

    interface tabstemp {
        icon: ReactElement;
        titleKey: TranslationKeys;
        link: string;
    }
    const tabs: Array<tabstemp> = [
        { icon: <i className="fa-regular fa-circle-user"></i>, titleKey: "profile", link: "/logged/user/profile" },
        { icon: <i className="fa-solid fa-chart-line"></i>, titleKey: "dashboard", link: "/logged/user/dashboard/electricity" },
        { icon: <i className="fa-solid fa-eye"></i>, titleKey: "forecast", link: "/logged/user/forecast" },
        { icon: <i className="fa-regular fa-credit-card"></i>, titleKey: "myWallet", link: "/logged/user/credit" }
    ];

    const content = (
        <div className="flex flex-col h-full w-full justify-between">
            <div>
                <div className="title border-b border-white/20 pb-4 flex justify-between items-center">
                    <Logo textcolor="white" logowidth={55} />
                    {onClose && (
                        <button
                            type="button"
                            onClick={onClose}
                            className="md:hidden text-white hover:text-electric-cyan p-2 text-xl cursor-pointer"
                            aria-label="Close sidebar"
                        >
                            <i className="fa-solid fa-xmark"></i>
                        </button>
                    )}
                </div>

                <div className="tabs flex flex-col gap-6 pt-8 text-xl sm:text-2xl">
                    {tabs.map((ele, index) => {
                        return (
                            <div key={index} className={`${ele.titleKey}`}>
                                <Link
                                    to={ele.link}
                                    onClick={onClose}
                                    className="flex flex-row items-center gap-4 hover:text-electric-cyan transition-colors"
                                >
                                    <div className="w-8 text-center">{ele.icon}</div>
                                    <span>{t(ele.titleKey)}</span>
                                </Link>
                            </div>
                        );
                    })}
                </div>
            </div>

            <div className="logout text-xl border-t border-white/20 mt-auto pt-4 pb-4">
                <button
                    type="button"
                    className="flex flex-row items-center gap-4 hover:text-electric-cyan w-full cursor-pointer text-start"
                    onClick={logout}
                >
                    <i className="fa-solid fa-arrow-right-from-bracket"></i>
                    <span>{t("logout")}</span>
                </button>
            </div>
        </div>
    );

    return (
        <>
            {/* Desktop Sidebar */}
            <aside className="bg-secondary-purple hidden md:flex flex-col text-my-white px-6 py-6 w-64 lg:w-72 min-h-screen sticky top-0 z-40 transition-all duration-300">
                {content}
            </aside>

            {/* Mobile Drawer Overlay */}
            {isMobileOpen && (
                <div className="fixed inset-0 z-50 flex md:hidden">
                    <div
                        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
                        onClick={onClose}
                        aria-hidden="true"
                    />
                    <aside className="relative z-10 bg-secondary-purple text-my-white px-6 py-6 w-72 max-w-[80vw] h-full flex flex-col shadow-2xl transition-transform duration-300">
                        {content}
                    </aside>
                </div>
            )}
        </>
    );
};

export default Sidebar;