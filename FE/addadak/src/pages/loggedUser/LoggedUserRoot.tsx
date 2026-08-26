import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../../components/LoggedComp/Sidebar";
import LoggedHeader from "../../components/shared/LoggedHeader";

const LoggedRoot = () => {
    const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

    return (
        <div className="flex flex-row min-h-screen w-full relative">
            <Sidebar isMobileOpen={isMobileSidebarOpen} onClose={() => setIsMobileSidebarOpen(false)} />
            <div className="leftside flex flex-col flex-1 min-w-0 min-h-screen w-full">
                <LoggedHeader onToggleMobileSidebar={() => setIsMobileSidebarOpen((prev) => !prev)} />
                <main className="flex-1 overflow-x-hidden p-2 sm:p-4 md:p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default LoggedRoot;