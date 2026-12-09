import { useSelector } from "react-redux";
import { Navigate,Outlet } from "react-router-dom";
import type { RootState } from "../../store/store";



const AuthGuard=()=>{
    const status=useSelector((state:RootState)=>state.auth.status);
    if(status==="unknown")return <div>Loading...</div>
    if(status==="guest")return <Navigate to="/user/login" replace/>
    return <Outlet></Outlet>
}
export default AuthGuard;