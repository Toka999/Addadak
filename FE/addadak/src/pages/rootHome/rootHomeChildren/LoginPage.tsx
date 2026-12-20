
import { useForm, } from 'react-hook-form'
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { login } from '../../../store/authSlice';
import type { AppDispatch } from '../../../store/store';

import Swal from 'sweetalert2';
import { useTranslation } from 'react-i18next';
import api from "../../../api/axios.tsx";


const Login = () => {
    const { t } = useTranslation();
    const { register, handleSubmit, formState: { errors, isValid, isSubmitting }, reset } = useForm({ mode: "onChange" });
    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();

    interface inputs {

        class: string,
        for: string,
        label: string,
        type: string,
        id: string,
        obj: any
    }

    const fields: Array<inputs> = [
        { class: "email", for: "email", label: t("auth.demoEmailLabel"), type: "email", id: "email", obj: { required: t("validation.required"), pattern: { value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, message: t("validation.emailValid") } } },
        { class: "password", for: "password", type: "password", label: t("auth.demoPasswordLabel"), id: "password", obj: { required: t("validation.passwordRequired"), pattern: { value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&'%])[A-Za-z\d@$!%*?&'%]{8,}$/, message: t("validation.passwordRule") }, minLength: { value: 8, message: t("validation.passwordMin") } } }
    ];

    const gotoProfile = async (data: any) => {
        try {
            const res = await api.authApi.post("user/login", data, { withCredentials: true });
            if (res.status == 200) {

                dispatch(login({ nid: res.data.User.nationalID, id: res.data.User._id, firstName: res.data.User.firstName }));
                navigate("/logged/user/dashboard/chart");
                reset();
            }
        } catch (error: any) {
            const msg = error?.response?.data?.message || error?.response?.data?.msg || "";
            const status = error?.response?.status;

            if (msg === "jwt expired") {
                await Swal.fire({
                    title: t("auth.sessionExpiredTitle"),
                    text: t("auth.sessionExpiredText"),
                    icon: "error",
                    confirmButtonText: "Ok",
                });
                navigate("/user/login");
                return;
            }

            if (status === 404) {
                await Swal.fire({
                    title: t("auth.loginFailedTitle"),
                    text: t("auth.loginFailedText"),
                    icon: "error",
                    confirmButtonText: "Ok",
                });
                navigate("/user/login");
                return;
            }

            await Swal.fire({
                title: t("auth.loginFailedTitle"),
                text: msg || t("common.genericError"),
                icon: "error",
                confirmButtonText: "Ok",
            });
        }
    }

    return (


        <section className='w-full items-center justify-center bg-black/10 px-4 sm:px-6 flex flex-col min-h-[calc(100vh-106px)] py-8 sm:py-12 gap-6 sm:gap-8 md:gap-10'>
            <div className="texts w-full max-w-sm sm:max-w-md">
                <h2 className='text-center font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-tight'>
                    {t("auth.loginTitle")}
                </h2>
            </div>

            <form
                method="post"
                className="flex w-full max-w-sm sm:max-w-md flex-col gap-6 sm:gap-8 bg-secondary-purple rounded-2xl px-5 sm:px-8 md:px-10 py-6 sm:py-8 md:py-10 shadow-xl mx-auto transition-all duration-300"
                onSubmit={handleSubmit(gotoProfile)}
            >
                <div className="rows flex flex-col justify-around gap-4 sm:gap-5">
                    {fields.map((ele: any, index: number) => {
                        return (
                            <div key={index} className={`${ele.class} flex flex-col gap-1.5 sm:gap-2`}>
                                <label htmlFor={ele.for} className='text-my-white font-bold text-base sm:text-lg md:text-xl'>
                                    {ele.label}
                                </label>
                                <input
                                    className='w-full border border-transparent bg-my-white px-4 py-2 sm:py-2.5 rounded-lg text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue transition-all'
                                    type={ele.type}
                                    id={ele.id}
                                    {...register(ele.id, ele.obj)}
                                />
                                {errors[ele.id] && (
                                    <span className='text-gas-yellow text-xs sm:text-sm font-medium mt-1 leading-tight'>
                                        {`${errors[ele.id]?.message}`}
                                    </span>
                                )}
                            </div>
                        );
                    })}
                </div>

                <div className="buttons flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-4 w-full">
                    <button
                        type='submit'
                        className={!isValid || isSubmitting
                            ? `bg-my-white w-full min-w-[120px] whitespace-nowrap px-4 text-sm sm:text-base py-2.5 font-bold text-blue rounded-lg cursor-not-allowed opacity-75 transition-all`
                            : `bg-blue w-full min-w-[120px] whitespace-nowrap px-4 text-sm sm:text-base py-2.5 font-bold text-my-white hover:text-blue hover:bg-my-white rounded-lg transition-all duration-300 shadow-md`
                        }
                        disabled={!isValid || isSubmitting}
                    >
                        {isSubmitting ? t("common.loading") : t("auth.login")}
                    </button>

                    <button
                        type='button'
                        onClick={() => reset()}
                        className='bg-gas-yellow w-full text-sm sm:text-base py-2.5 font-bold text-black hover:text-gas-yellow hover:bg-black transition-all duration-300 rounded-lg shadow-md'
                    >
                        {t("auth.clear")}
                    </button>
                </div>
            </form>
        </section>

    );
}

export default Login;