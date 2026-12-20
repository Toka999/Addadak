import RootHeader from "../../components/RootHomeComp/RootHeader";
import { Outlet } from "react-router-dom";

const RootHome = () => {
    return (
        <div className="flex h-screen w-full flex-col overflow-hidden">
            <RootHeader />
            <main className="min-h-0 w-full flex-1 overflow-hidden">
                <Outlet />
            </main>
        </div>

    );
}
export default RootHome;