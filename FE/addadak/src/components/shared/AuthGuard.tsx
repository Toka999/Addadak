import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";
import { useTranslation } from "react-i18next";
import type { RootState } from "../../store/store";

const AuthGuard = () => {
  const { t } = useTranslation();
  const status = useSelector((state: RootState) => state.auth.status);

  if (status === "unknown") {
    return <div className="flex w-full items-center justify-center p-10 text-sm font-semibold text-secondary-purple">{t("common.loading")}</div>;
  }

  if (status === "guest") {
    return <Navigate to="/user/login" replace />;
  }

  return <Outlet />;
};

export default AuthGuard;
