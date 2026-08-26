import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Swal from 'sweetalert2';
import { useTranslation, type TranslationKeys } from '../../../hooks/useTranslation';

const Register = () => {
    const { t } = useTranslation();
    const { register, handleSubmit, formState: { errors, isValid, isSubmitting }, reset, watch } = useForm({ mode: "onChange" });
    const navigate = useNavigate();

    interface inputs {
        class: string,
        for: string,
        labelKey: TranslationKeys,
        type: string,
        id: string,
        obj: any
    }

    const fields: Array<inputs> = [
        { class: "firstName", for: "firstName", labelKey: "firstNameLabel", type: "text", id: "firstName", obj: { required: t("firstNameRequired"), pattern: { value: /^[a-zA-Z]/, message: t("firstNameLettersOnly") } } },
        { class: "lastName", for: "lastName", labelKey: "lastNameLabel", type: "text", id: "lastName", obj: { required: t("lastNameRequired"), pattern: { value: /^[a-zA-Z]/, message: t("lastNameLettersOnly") } } },
        { class: "age", for: "age", labelKey: "ageLabel", type: "number", id: "age", obj: { required: t("ageRequired"), min: { value: 21, message: t("ageMin") }, max: { value: 90, message: t("ageMax") } } },
        { class: "email", for: "email", labelKey: "emailLabel", type: "email", id: "email", obj: { required: t("emailRequired"), pattern: { value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, message: t("emailInvalid") } } },
        { class: "password", for: "password", type: "password", labelKey: "passwordLabel", id: "password", obj: { required: t("passwordRequired"), pattern: { value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&'%])[A-Za-z\d@$!%*?&'%]{8,}$/, message: t("passwordPattern") }, minLength: { value: 8, message: t("passwordMinLength") } } },
        { class: "confirm", for: "confirm", type: "password", labelKey: "confirmPasswordLabel", id: "confirm", obj: { required: t("confirmPasswordRequired"), validate: (value: any) => value === watch("password") || t("passwordsNotMatching") } },
        { class: "phone", for: "phone", type: "text", labelKey: "phoneLabel", id: "phone", obj: { required: t("phoneRequired"), pattern: { value: /^(?:\+20|20)?0?1[0125]\d{8}$/, message: t("phoneEgyptianOnly") }, minLength: { value: 11, message: t("phoneLength") } } },
        { class: "nationalID", for: "nationalID", labelKey: "nationalIdLabel", type: "text", id: "nationalID", obj: { required: t("nationalIdRequired"), pattern: { value: /^([23])(?:\d{2})(?:0[1-9]|1[0-2])(?:0[1-9]|[12]\d|3[01])(?:\d{7})$/, message: t("nationalIdEgyptianOnly") } } },
    ];

    const gotoProfile = async (data: any) => {
        try {
            const res = await axios.post("http://localhost:3000/user/register", data);
            if (res.status === 201) {
                Swal.fire({
                    title: 'Registration Completed!',
                    text: 'Please login ',
                    icon: 'success',
                    confirmButtonText: 'Ok'
                });

                navigate("/user/login");
                reset();
            }
            console.log(res);
        } catch (error: any) {
            const msg = error?.response?.status;
            if (msg === 400) {
                Swal.fire({
                    title: 'User Already Registered',
                    text: 'Please login',
                    icon: 'error',
                    confirmButtonText: 'Ok'
                });
            }
            navigate("/user/login");
        }
    };

    return (
        <section className='justify-center items-center px-4 sm:px-8 md:px-12 flex flex-col lg:flex-row min-h-[calc(100vh-80px)] py-8 gap-8 lg:gap-16 w-full max-w-7xl mx-auto'>
            <div className="texts w-full lg:w-1/2 max-w-xl flex flex-col gap-3 sm:gap-5 px-2 text-center lg:text-start">
                <h2 className='font-bold text-2xl sm:text-4xl lg:text-5xl leading-tight'>{t("registerTitle1")}</h2>
                <h2 className='font-bold text-2xl sm:text-4xl lg:text-5xl leading-tight'>{t("registerTitle2")}</h2>
                <h2 className='font-bold text-2xl sm:text-4xl lg:text-5xl leading-tight text-secondary-purple'>{t("registerTitle3")}</h2>
            </div>

            <form
                method="post"
                className="flex w-full lg:w-1/2 max-w-lg flex-col gap-5 bg-secondary-purple rounded-2xl px-5 py-6 sm:px-8 sm:py-8 shadow-xl mx-auto"
                onSubmit={handleSubmit(gotoProfile)}
            >
                <div className="rows flex flex-col sm:flex-row gap-4 justify-between w-full">
                    {fields.map((ele: any, index: number) => {
                        return index === 0 || index === 1 ? (
                            <div key={index} className={`${ele.class} flex flex-col gap-1.5 w-full sm:w-1/2`}>
                                <label htmlFor={ele.for} className='text-my-white font-bold text-base sm:text-lg'>{t(ele.labelKey)}</label>
                                <input
                                    className='rounded-lg border bg-my-white px-4 py-2 text-sm sm:text-base w-full focus:outline-none focus:ring-2 focus:ring-electric-cyan'
                                    type={ele.type}
                                    id={ele.id}
                                    {...register(ele.id, ele.obj)}
                                />
                                {errors[ele.id] && (
                                    <span className='text-gas-yellow text-xs sm:text-sm font-medium'>{`${errors[ele.id]?.message}`}</span>
                                )}
                            </div>
                        ) : null;
                    })}
                </div>

                <div className="rows flex flex-col gap-4 w-full">
                    {fields.map((ele: any, index: number) => {
                        return index > 1 ? (
                            <div key={index} className={`${ele.class} flex flex-col gap-1.5 w-full`}>
                                <label htmlFor={ele.for} className='text-my-white font-bold text-base sm:text-lg'>{t(ele.labelKey)}</label>
                                <input
                                    className='rounded-lg border bg-my-white px-4 py-2 text-sm sm:text-base w-full focus:outline-none focus:ring-2 focus:ring-electric-cyan'
                                    type={ele.type}
                                    id={ele.id}
                                    {...register(ele.id, ele.obj)}
                                />
                                {errors[ele.id] && (
                                    <span className='text-gas-yellow text-xs sm:text-sm font-medium'>{`${errors[ele.id]?.message}`}</span>
                                )}
                            </div>
                        ) : null;
                    })}
                </div>

                <div className="buttons flex flex-col sm:flex-row justify-center items-center gap-3 w-full pt-2">
                    <button
                        type='submit'
                        className={!isValid || isSubmitting
                            ? `bg-my-white/70 w-full sm:w-1/2 py-2.5 font-bold text-blue rounded-lg cursor-not-allowed text-sm sm:text-base`
                            : `rounded-lg w-full sm:w-1/2 bg-blue py-2.5 font-bold text-my-white hover:text-blue hover:bg-my-white transition-colors cursor-pointer text-sm sm:text-base`}
                        disabled={!isValid || isSubmitting}
                    >
                        {isSubmitting || !isValid ? t("loading") : t("submit")}
                    </button>

                    <button
                        type='button'
                        onClick={() => reset()}
                        className='rounded-lg bg-gas-yellow py-2.5 w-full sm:w-1/2 font-bold text-black hover:text-gas-yellow hover:bg-black duration-300 cursor-pointer text-sm sm:text-base'
                    >
                        {t("clear")}
                    </button>
                </div>
            </form>
        </section>
    );
};

export default Register;