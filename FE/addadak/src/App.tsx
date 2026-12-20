import RootHome from './pages/rootHome/RootHome';
import Register from './pages/rootHome/rootHomeChildren/RegisterPage';
import Login from './pages/rootHome/rootHomeChildren/LoginPage';
import RootBody from './components/RootHomeComp/RootBody';
import UserProfile from './pages/loggedUser/loggedUserChidlren/ProfilePage';
import LoggedRoot from './pages/loggedUser/LoggedUserRoot';
import ChartDashboard from "./components/LoggedComp/ElectricityComponents/ChartDashboard";
import TemplateDashboard from './pages/loggedUser/loggedUserChidlren/TemplateDashboard';
import Forecast from './pages/loggedUser/loggedUserChidlren/Forecast';
import Mycredit from './pages/loggedUser/loggedUserChidlren/Mycredit';
import AuthGuard from './components/shared/AuthGuard';
import './App.css';
import { useEffect, type ReactElement } from 'react';
import { Navigate, Routes,Route } from 'react-router-dom';
import NotFound from './pages/NotFound';
import { useDispatch } from 'react-redux';
import type { AppDispatch } from './store/store';
import api from './api/axios'
import { logout, setAuthenticated } from './store/authSlice';





function App() {

 
  const dispatch=useDispatch<AppDispatch>();
  useEffect(()=>{
  const checkSession=async ()=>{
    try{
      const res = await api.authApi.get("user/me", { withCredentials: true });
      dispatch(setAuthenticated({ nid: res.data.User.nationalID, id: res.data.User._id, firstName: res.data.User.firstName }));
    }catch {
      dispatch(logout()); // sets guest
    }
  };
  checkSession();
  },[dispatch]);
  
  


  interface routings{
    path?:string
    element:ReactElement
    children?:routings[];
    idx?:boolean;
  } 


  const mainRoutings:Array<routings>=[
    {path:'user/profile',element:<UserProfile></UserProfile>},
    {
      path:'user/dashboard',
      element:<TemplateDashboard></TemplateDashboard>, 
      children:
      [
        {path:'chart',element:<ChartDashboard></ChartDashboard>},
        {path:'forecast' ,element:<Forecast></Forecast>},
        {path:'credit',element:<Mycredit></Mycredit>}
       
      ]
    },
  ]

  const rootchildrenRoutings:Array<routings>=[
    {path:'/user/register',element:<Register></Register> },
    {path:'/user/login',element:<Login></Login> },
    {path:'/user/notfound',element:<NotFound></NotFound>}

  ]

  return (
    <div >
      <Routes>
        <Route path='/' element={<RootHome/>}>
          <Route  index element={<RootBody></RootBody>}></Route>
          {
            rootchildrenRoutings.map((ele: routings, index: number) => {
                return(<Route path={ele.path} key={index} element={ele.element}/>)
            })
          }
          
        </Route>
        <Route element={<AuthGuard/>}>
          <Route path="/logged" element={<LoggedRoot></LoggedRoot>}>
            <Route index element={<Navigate to="user/dashboard/chart" replace />} />
          {
            mainRoutings.map((ele: routings, index: number) => {
              if (ele.children)
              {
                return(
                  <Route path={ele.path} key={index} element={ele.element}>
                    {
                      ele.children.map((child: routings, childIndex: number) => {
                        return(<Route path={child.path} key={childIndex} element={child.element}></Route>)
                      })
                    }
                  </Route>
                )
              }
              else { return (<Route path={ele.path} key={index} element={ele.element}></Route>) }
            })
          }
          </Route>
        </Route>
        <Route path="*" element={<NotFound></NotFound>}></Route>
        
      </Routes>
    </div>
  )

}
export default App ;
