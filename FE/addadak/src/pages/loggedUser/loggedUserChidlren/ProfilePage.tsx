import { useEffect, useState } from "react";
import profile from "../../../assets/Profile.gif";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { useTranslation } from "react-i18next";
import api from "../../../api/axios";
import type { AppDispatch, RootState } from "../../../store/store";
import { logout, setAuthenticated } from "../../../store/authSlice";

type UserResponse = {
  _id?: string;
  firstName?: string;
  lastName?: string;
  age?: number | string;
  email?: string;
  phone?: string;
  nationalID?: string;
};

type ProfileForm = {
  firstName: string;
  lastName: string;
  age: string;
  email: string;
  phone: string;
  nationalID: string;
};

interface InputField {
  class: string;
  for: string;
  label: string;
  type: string;
  id: string;
  obj: Record<string, unknown>;
}

const getErrorMessage = (error: unknown, fallback: string): string => {
  const err = error as {
    response?: { status?: number; data?: { message?: string; msg?: string } };
    message?: string;
  };
  return (
    err?.response?.data?.message ||
    err?.response?.data?.msg ||
    err?.message ||
    fallback
  );
};

const isAuthError = (error: unknown): boolean => {
  const err = error as {
    response?: { status?: number; data?: { message?: string; msg?: string } };
  };
  const message = getErrorMessage(error, "");
  return err?.response?.status === 401 || message === "jwt expired";
};

const emptyProfile: ProfileForm = {
  firstName: "",
  lastName: "",
  age: "",
  email: "",
  phone: "",
  nationalID: "",
};

const UserProfile = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const { id, nid } = useSelector((state: RootState) => state.auth);

  const [edit, setEdit] = useState(true);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [saving, setSaving] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm<ProfileForm>({ mode: "onChange", defaultValues: emptyProfile });

  const toFormValues = (user: UserResponse): ProfileForm => ({
    firstName: user.firstName ?? "",
    lastName: user.lastName ?? "",
    age: user.age === undefined || user.age === null ? "" : String(user.age),
    email: user.email ?? "",
    phone: user.phone ?? "",
    nationalID: user.nationalID ?? "",
  });

  useEffect(() => {
    let active = true;

    const loadUser = async () => {
      setLoading(true);
      setLoadError("");

      try {
        let user: UserResponse | undefined;

        try {
          const response = await api.authApi.get("user/me", { withCredentials: true });
          user = response.data?.User;
        } catch (primaryError) {
          if (isAuthError(primaryError)) {
            await Swal.fire({
              title: t("profile.sessionExpiredTitle"),
              text: t("profile.sessionExpiredText"),
              icon: "error",
              confirmButtonText: t("auth.login"),
            });
            navigate("/user/login");
            return;
          }

          if (!id) throw primaryError;

          const fallback = await api.authApi.get(`logged/user/${id}`, {
            withCredentials: true,
          });
          user = fallback.data?.User;
        }

        if (!user) throw new Error(t("profile.loadError"));
        if (active) reset(toFormValues(user));
      } catch (error) {
        if (!active) return;
        if (isAuthError(error)) {
          await Swal.fire({
            title: t("profile.sessionExpiredTitle"),
            text: t("profile.sessionExpiredText"),
            icon: "error",
            confirmButtonText: t("auth.login"),
          });
          navigate("/user/login");
          return;
        }
        setLoadError(getErrorMessage(error, t("profile.loadError")));
      } finally {
        if (active) setLoading(false);
      }
    };

    void loadUser();
    return () => {
      active = false;
    };
  }, [id, navigate, reset, reloadKey, t]);

  const editUserInfo = async (data: ProfileForm) => {
    setSaving(true);
    try {
      const response = await api.authApi.put(`/logged/user/update/${id}`, data, {
        withCredentials: true,
      });
      const updated = response.data?.updatedUser as UserResponse | undefined;
      const values = updated ? toFormValues(updated) : data;

      reset(values);
      dispatch(setAuthenticated({ nid, id, firstName: values.firstName }));
      setEdit(true);

      await Swal.fire({
        title: t("profile.updateSuccessTitle"),
        text: t("profile.updateSuccessText"),
        icon: "success",
        confirmButtonText: t("common.save"),
      });
    } catch (error) {
      if (isAuthError(error)) {
        await Swal.fire({
          title: t("profile.sessionExpiredTitle"),
          text: t("profile.sessionExpiredText"),
          icon: "error",
          confirmButtonText: t("auth.login"),
        });
        navigate("/user/login");
        return;
      }
      await Swal.fire({
        title: t("profile.errorTitle"),
        text: getErrorMessage(error, t("common.genericError")),
        icon: "error",
      });
    } finally {
      setSaving(false);
    }
  };

  const deleteUser = async () => {
    const result = await Swal.fire({
      title: t("profile.confirmDeleteTitle"),
      text: t("profile.confirmDeleteText"),
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#6B46C1",
      confirmButtonText: t("profile.confirmDelete"),
      cancelButtonText: t("common.cancel"),
    });

    if (!result.isConfirmed) return;

    try {
      await api.elecApi.delete(`/deleteAllMeters/${nid}`, { withCredentials: true });
      const deleted = await api.authApi.delete(`/logged/user/delete/${id}`, {
        withCredentials: true,
      });

      dispatch(logout());
      await Swal.fire({
        title: t("profile.deletedTitle"),
        text: deleted.data?.message || t("profile.deletedText"),
        icon: "success",
        confirmButtonColor: "#6B46C1",
      });
      navigate("/");
    } catch (error) {
      if (isAuthError(error)) {
        await Swal.fire({
          title: t("profile.sessionExpiredTitle"),
          text: t("profile.sessionExpiredText"),
          icon: "error",
          confirmButtonText: t("auth.login"),
        });
        navigate("/user/login");
        return;
      }
      await Swal.fire({
        title: t("profile.errorTitle"),
        text: getErrorMessage(error, t("common.genericError")),
        icon: "error",
        confirmButtonColor: "#6B46C1",
      });
    }
  };

  const fields: InputField[] = [
    {
      class: "firstName", for: "firstName", label: t("profile.firstName"), type: "text", id: "firstName",
      obj: { required: t("validation.firstNameRequired"), pattern: { value: /^[a-zA-Z]/, message: t("validation.firstNameLetters") } },
    },
    {
      class: "lastName", for: "lastName", label: t("profile.lastName"), type: "text", id: "lastName",
      obj: { required: t("validation.lastNameRequired"), pattern: { value: /^[a-zA-Z]/, message: t("validation.lastNameLetters") } },
    },
    {
      class: "age", for: "age", label: t("profile.age"), type: "number", id: "age",
      obj: { required: t("validation.ageRequired"), min: { value: 21, message: t("validation.ageMin") }, max: { value: 90, message: t("validation.ageMax") } },
    },
    {
      class: "email", for: "email", label: t("profile.email"), type: "email", id: "email",
      obj: { required: t("validation.required"), pattern: { value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, message: t("validation.emailValid") } },
    },
    {
      class: "phone", for: "phone", label: t("profile.phone"), type: "text", id: "phone",
      obj: { required: t("validation.phoneRequired"), pattern: { value: /^(?:\+20|20)?0?1[0125]\d{8}$/, message: t("validation.phonePattern") }, minLength: { value: 11, message: t("validation.phoneLength") } },
    },
    {
      class: "nationalID", for: "nationalID", label: t("profile.nationalId"), type: "text", id: "nationalID",
      obj: { required: t("validation.nationalRequired"), pattern: { value: /^([23])(?:\d{2})(?:0[1-9]|1[0-2])(?:0[1-9]|[12]\d|3[01])(?:\d{7})$/, message: t("validation.nationalPattern") } },
    },
  ];

  if (loading) {
    return (
      <section className="flex w-full items-center justify-center p-10">
        <div className="rounded-2xl border border-secondary-purple/30 bg-white/60 px-8 py-6 text-sm font-semibold text-secondary-purple shadow-sm">
          {t("profile.loading")}
        </div>
      </section>
    );
  }

  if (loadError) {
    return (
      <section className="flex w-full items-center justify-center p-6">
        <div className="flex max-w-md flex-col items-center gap-4 rounded-2xl border border-warning/40 bg-white/70 p-8 text-center shadow-lg">
          <p className="text-sm text-gray-600">{loadError}</p>
          <button
            type="button"
            onClick={() => setReloadKey((key) => key + 1)}
            className="rounded-lg bg-secondary-purple px-6 py-2 text-sm font-bold text-my-white transition-all hover:bg-my-white hover:text-secondary-purple hover:shadow"
          >
            {t("common.retry")}
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="flex w-full min-w-0 flex-col items-center gap-6 p-4 sm:flex-row sm:items-start sm:gap-10 sm:p-8 md:p-10">
      <div className="flex w-32 shrink-0 justify-center sm:w-40">
        <img src={profile} width={155} alt="Profile" className="max-w-full" />
      </div>

      <form
        onSubmit={handleSubmit(editUserInfo)}
        className="flex w-full max-w-4xl min-w-0 flex-1 flex-col items-center gap-6 rounded-2xl sm:items-end sm:gap-8"
      >
        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {fields.map((ele) => (
            <div key={ele.id} className="flex w-full min-w-0 flex-col gap-2">
              <label htmlFor={ele.for} className="text-lg font-bold text-secondary-purple">
                {ele.label}
              </label>
              <input
                id={ele.id}
                className="w-full rounded-lg border border-secondary-purple bg-transparent px-4 py-2.5 disabled:opacity-70"
                type={ele.type}
                disabled={edit || saving}
                {...register(ele.id, ele.obj)}
              />
              {errors[ele.id] && (
                <span className="text-sm text-gas-yellow">
                  {String(errors[ele.id]?.message ?? "")}
                </span>
              )}
            </div>
          ))}
        </div>

        <div className="flex w-full items-center justify-center">
          {edit ? (
            <button
              type="button"
              onClick={() => setEdit(false)}
              className="rounded-lg border bg-secondary-purple px-10 py-2 font-bold text-my-white transition-all duration-300 hover:cursor-pointer hover:bg-my-white hover:text-secondary-purple"
            >
              {t("profile.edit")}
            </button>
          ) : (
            <div className="flex w-full flex-col items-center justify-center gap-3 sm:flex-row sm:justify-end">
              <button
                type="submit"
                disabled={!isValid || saving}
                className="w-36 rounded-lg border bg-secondary-purple px-6 py-2 font-bold text-my-white transition-all duration-300 hover:cursor-pointer hover:bg-my-white hover:text-secondary-purple disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving ? t("common.loading") : t("profile.save")}
              </button>

              <button
                type="button"
                onClick={() => {
                  setEdit(true);
                  reset();
                }}
                className="w-36 rounded-lg border bg-gas-yellow px-6 py-2 font-bold text-black transition-all duration-300 hover:cursor-pointer hover:bg-my-white"
              >
                {t("profile.cancel")}
              </button>

              <button
                type="button"
                onClick={deleteUser}
                className="w-36 rounded-lg border bg-warning px-6 py-2 font-bold transition-all duration-300 hover:cursor-pointer hover:bg-my-white"
              >
                {t("profile.deleteAccount")}
              </button>
            </div>
          )}
        </div>
      </form>
    </section>
  );
};

export default UserProfile;
