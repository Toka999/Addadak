import axios from "axios";
import { useEffect, useState } from "react";
import profile from "../../../assets/Profile.gif";
import { useForm } from 'react-hook-form';
import { useAuth } from "../../../Contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import Swal from 'sweetalert2';
import { useTranslation, type TranslationKeys } from "../../../hooks/useTranslation";

const UserProfile = () => {
    const { t } = useTranslation();
    const [edit, setEdit] = useState(true);
    const { register, handleSubmit, reset, formState: { errors, isValid } } = useForm({ mode: "onChange" });
    const navigate = useNavigate();

    const { nid, id } = useAuth()!;

    let fname: string;
    let lname: string;
    let age: string;
    let email: string;
    let phone: string;
    let nID: string;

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
        { class: "phone", for: "phone", type: "text", labelKey: "phoneLabel", id: "phone", obj: { required: t("phoneRequired"), pattern: { value: /^(?:\+20|20)?0?1[0125]\d{8}$/, message: t("phoneEgyptianOnly") }, minLength: { value: 11, message: t("phoneLength") } } },
        { class: "nationalID", for: "nationalID", labelKey: "nationalIdLabel", type: "text", id: "nationalID", obj: { required: t("nationalIdRequired"), pattern: { value: /^([23])(?:\d{2})(?:0[1-9]|1[0-2])(?:0[1-9]|[12]\d|3[01])(?:\d{7})$/, message: t("nationalIdEgyptianOnly") } } },
    ];

    useEffect(() => {
        if (id === undefined || id === null || id === "") {
            return;
        }
        if (!id) {
            navigate('/user/notfound');
        }
        const getUserInfo = async (id: any) => {
            try {
                const userData = await axios.get(`http://localhost:3000/logged/user/${id}`, { withCredentials: true });
                console.log(userData);
                fname = userData.data.User.firstName;
                lname = userData.data.User.lastName;
                age = userData.data.User.age;
                email = userData.data.User.email;
                phone = userData.data.User.phone;
                nID = userData.data.User.nationalID;

                reset({
                    firstName: fname,
                    lastName: lname,
                    age: age,
                    email: email,
                    phone: phone,
                    nationalID: nID
                });

            } catch (error: any) {
                const problem = error?.response?.data?.message || error?.response?.data?.msg;
                if (problem === "jwt expired") {
                    Swal.fire({
                        title: 'Session Expired!',
                        text: 'Please login again.',
                        icon: 'error',
                        confirmButtonText: 'Ok'
                    });
                    navigate("/user/login");
                }
                console.log(problem);
            }
        };
        getUserInfo(id);
    }, [id]);

    const editUserInfo = async (data: any) => {
        try {
            const updatedData = await axios.put(`http://localhost:3000/logged/user/update/${id}`,
                data,
                { withCredentials: true });

            fname = updatedData.data.updatedUser.firstName;
            lname = updatedData.data.updatedUser.lastName;
            age = updatedData.data.updatedUser.age;
            email = updatedData.data.updatedUser.email;
            phone = updatedData.data.updatedUser.phone;
            nID = updatedData.data.updatedUser.nationalID;

            setEdit(true);

            reset({
                firstName: fname,
                lastName: lname,
                age: age,
                email: email,
                phone: phone,
                nationalID: nID
            });
        }
        catch (error: any) {
            const problem = error.response?.data?.message || error.response?.data?.msg;
            alert(problem);
        }
    };

    const DeleteUser = async () => {
        Swal.fire({
            title: t("deleteAccountConfirmTitle"),
            text: t("deleteAccountConfirmText"),
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#6B46C1',
            confirmButtonText: t("yesDeleteIt"),
            cancelButtonText: t("cancel")
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    const deletMetrics = await axios.delete(`http://localhost:3001/logged/user/deleteAllMeters/${nid}`, { withCredentials: true });
                    const deletedUser = await axios.delete(`http://localhost:3000/logged/user/delete/${id}`, { withCredentials: true });

                    if (deletedUser.status === 200 && deletMetrics.status === 200)
                        await Swal.fire({
                            title: 'Deleted!',
                            text: deletedUser.data.message || 'Your account has been deleted.',
                            icon: 'success',
                            confirmButtonColor: '#6B46C1'
                        });

                    navigate("/");

                } catch (error: any) {
                    const problem = error.response?.data?.message || error.response?.data?.msg || "Something went wrong";
                    console.log(problem);

                    Swal.fire({
                        title: 'Error!',
                        text: problem,
                        icon: 'error',
                        confirmButtonColor: '#6B46C1'
                    });
                }
            }
        });
    };

    return (
        <section className="flex flex-col md:flex-row p-4 sm:p-6 lg:p-8 gap-6 md:gap-12 items-center md:items-start w-full min-w-0">
            <div className="userIcon w-32 h-32 md:w-40 md:h-40 flex justify-center items-center flex-shrink-0">
                <img src={profile} className="w-full h-full object-contain" alt="Profile" />
            </div>
            <form
                onSubmit={handleSubmit(editUserInfo)}
                className="card flex flex-col w-full max-w-4xl gap-6 sm:gap-8 rounded items-center md:items-end flex-1 min-w-0"
            >
                <div className="data grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 w-full">
                    {fields.map((ele: any, index: number) => {
                        return (
                            <div key={index} className="singleData flex flex-col gap-1.5 w-full min-w-0">
                                <label htmlFor={ele.for} className="text-secondary-purple font-bold text-base sm:text-lg">{t(ele.labelKey)}</label>
                                <input
                                    id={ele.id}
                                    className="rounded-lg border bg-transparent px-3.5 py-2 border-secondary-purple w-full text-sm sm:text-base disabled:bg-gray-200/40 disabled:text-gray-700"
                                    disabled={edit}
                                    {...register(ele.id, ele.obj)}
                                />
                                {errors[ele.id] && (
                                    <span className='text-gas-yellow text-xs sm:text-sm font-medium'>{`${errors[ele.id]?.message}`}</span>
                                )}
                            </div>
                        );
                    })}
                </div>

                <div className="buttons flex w-full max-w-md items-center justify-center md:justify-end pt-4">
                    {edit ? (
                        <button
                            type="button"
                            className="rounded-lg border duration-300 transition-all font-bold px-8 py-2.5 bg-secondary-purple text-my-white hover:bg-my-white hover:text-secondary-purple hover:cursor-pointer text-sm sm:text-base w-full sm:w-auto min-w-[140px]"
                            onClick={() => setEdit(false)}
                        >
                            {t("edit")}
                        </button>
                    ) : (
                        <div className="flex flex-col sm:flex-row gap-3 items-center w-full justify-center md:justify-end">
                            <button
                                type="submit"
                                className="rounded-lg border duration-300 transition-all font-bold px-6 py-2.5 bg-secondary-purple text-my-white hover:bg-my-white hover:text-secondary-purple hover:cursor-pointer text-sm sm:text-base w-full sm:w-auto min-w-[120px]"
                                disabled={!isValid}
                            >
                                {isValid ? t("save") : t("edit")}
                            </button>

                            <button
                                type="button"
                                className="rounded-lg border duration-300 transition-all font-bold px-6 py-2.5 bg-gas-yellow text-black hover:bg-my-white hover:cursor-pointer text-sm sm:text-base w-full sm:w-auto min-w-[120px]"
                                onClick={() => {
                                    setEdit(true);
                                    reset();
                                }}
                            >
                                {t("cancel")}
                            </button>
                            <button
                                type="button"
                                className="rounded-lg border duration-300 transition-all font-bold px-6 py-2.5 bg-warning text-white hover:bg-my-white hover:text-warning hover:cursor-pointer text-sm sm:text-base w-full sm:w-auto min-w-[140px]"
                                onClick={DeleteUser}
                            >
                                {t("deleteAccount")}
                            </button>
                        </div>
                    )}
                </div>
            </form>
        </section>
    );
};

export default UserProfile;