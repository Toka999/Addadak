import {useForm} from 'react-hook-form'
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Swal from 'sweetalert2'
import { useTranslation, type TranslationKeys } from '../../../hooks/useTranslation';

const Register=()=>{
    const { t } = useTranslation();
    const {register, handleSubmit, formState:{errors,isValid,isSubmitting}, reset, watch}=useForm({mode:"onChange"});
    const navigate=useNavigate();

    interface inputs{

        class:string,
        for:string,
        labelKey:TranslationKeys,
        type:string,
        id:string,
        obj:any
    }

    const fields:Array<inputs>=[

        {class:"firstName",for:"firstName",labelKey:"firstNameLabel",type:"text" ,id:"firstName",obj:{required:t("firstNameRequired"), pattern:{value:/^[a-zA-Z]/,message:t("firstNameLettersOnly")} }},
        {class:"lastName",for:"lastName",labelKey:"lastNameLabel",type:"text" ,id:"lastName",obj:{required:t("lastNameRequired"), pattern:{value:/^[a-zA-Z]/,message:t("lastNameLettersOnly")} }},
        {class:"age",for:"age",labelKey:"ageLabel",type:"number" ,id:"age",obj:{required:t("ageRequired"), min:{value:21,message:t("ageMin")}, max:{value:90, message:t("ageMax")} }},
        {class:"email",for:"email",labelKey:"emailLabel",type:"email" ,id:"email",obj:{required:t("emailRequired"), pattern:{value:/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,message:t("emailInvalid")}}},
        {class:"password" , for :"password", type:"password",labelKey:"passwordLabel" , id:"password", obj:{required:t("passwordRequired"), pattern:{value:/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&'%])[A-Za-z\d@$!%*?&'%]{8,}$/ ,message:t("passwordPattern")},minLength:{value:8,message:t("passwordMinLength")}}},
        {class:"confirm" ,for:"confirm",type:"password" ,labelKey:"confirmPasswordLabel" ,id:"confirm",obj:{required:t("confirmPasswordRequired"),validate:(value:any)=>value===watch("password")||t("passwordsNotMatching") }},
        {class:"phone" ,for:"phone",type:"text" ,labelKey:"phoneLabel" ,id:"phone",obj:{required:t("phoneRequired"),pattern:{value:/^(?:\+20|20)?0?1[0125]\d{8}$/, message:t("phoneEgyptianOnly")},minLength:{value:11, message:t("phoneLength")}}} ,
        {class:"nationalID" ,for:"nationalID", labelKey:"nationalIdLabel",type:"text" ,id:"nationalID",obj:{required:t("nationalIdRequired"),pattern:{value:/^([23])(?:\d{2})(?:0[1-9]|1[0-2])(?:0[1-9]|[12]\d|3[01])(?:\d{7})$/, message:t("nationalIdEgyptianOnly")} }},

    ];

    const gotoProfile=async (data:any)=>{
        try
        {
            const res=await axios.post("http://localhost:3000/user/register",data);
            if(res.status===201){
                Swal.fire({
                    title: 'Registration Completed!',
                    text: 'Please login ',
                    icon: 'success',
                    confirmButtonText: 'Ok'
                }); 
                                        
                navigate("/user/login");
                reset();
            }
            console.log(res)
        }catch(error:any){
            const msg=error.response.status
            if (msg ===400){
                Swal.fire({
                    title: 'User Already Registered',
                    text: 'Please login',
                    icon: 'error',
                    confirmButtonText: 'Ok'
                    }); 
            }
            navigate("/user/login");
        }
    }
    
    return (
        <section className=' justify-center items-center bg-black/10 px-4 md:px-12 flex flex-col lg:flex-row min-h-[calc(100vh-80px)] py-6 gap-8 lg:gap-16 w-full overflow-hidden '>
            <div className="texts w-200 flex flex-col gap-5 px-5   ">
                <h2 className='text-center font-bold text-2xl sm:text-4xl lg:text-5xl'>{t("registerTitle1")}</h2>
                <h2 className='text-center font-bold text-2xl sm:text-4xl lg:text-5xl'>{t("registerTitle2")}</h2>
                <h2 className='text-center font-bold text-2xl sm:text-4xl lg:text-5xl'>{t("registerTitle3")}</h2>
            </div>
        
            <form method="post" 
             className="flex w-full lg:w-1/2 max-w-lg flex-col gap-5 bg-secondary-purple rounded-2xl px-6 py-8 md:px-10 md:py-8 shadow-xl mx-auto"
             onSubmit={handleSubmit(gotoProfile)}>
                <div className="rows flex flex-col sm:flex-row gap-4 sm:gap-6 justify-between w-full">
                    {
                        fields.map
                        (
                            (ele:any,index:number)=>{
                                return(
                                        index==0||index==1?
                                    
                                        <div key={index} className={`${ele.class} flex flex-col gap-2 `}>
                                        
                                            <label htmlFor={ele.for} className='text-my-white font-bold text-xl'>{t(ele.labelKey)}</label>
                                            <input className='rounded-lg border bg-my-white ps-5 py-1' type={ele.type} id={ele.id} {...register(ele.id,ele.obj)}/>
                                            {errors[ele.id]&&
                                                (
                                                <span className='text-gas-yellow text-sm'>{`${errors[ele.id]?.message}`}</span>
                                                )
                                            }

                                        </div>

                                        :<></>
                                );
                            }
                        )
                    }

                </div>
                <div className="rows flex flex-col justify-around gap-5 ">
                    {
                        fields.map
                        (
                            (ele:any,index:number)=>{
                                return(
                                        index>1?
                                    
                                        <div key={index} className={`${ele.class} flex flex-col gap-2`}>
                                        
                                            <label htmlFor={ele.for} className='text-my-white font-bold text-xl'>{t(ele.labelKey)}</label>
                                            <input className='rounded-lg border bg-my-white ps-5 py-1' type={ele.type} id={ele.id} {...register(ele.id,ele.obj)}/>
                                            {
                                                errors[ele.id]&&
                                                (
                                                    <span className='text-gas-yellow text-sm'>{`${errors[ele.id]?.message}`}</span>
                                                )
                                            }
                                        </div>

                                        :<></>
                                );
                            }
                        )
                    }

                </div>

                <div className="buttons flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-4 w-full  sm:text-4xl lg:text-xl">

                    <button type='submit'   className={!isValid||isSubmitting?`bg-my-white px-10 w-40  py-2 font-bold text-blue rounded-lg`:`rounded-lg w-40 bg-blue px-10 py-2 font-bold text-my-white hover:text-blue hover:bg-my-white`} disabled={!isValid||isSubmitting}>
                        {isSubmitting || !isValid? t("loading") : t("submit") }
                    </button>

                    <button type='button' onClick={()=>reset()} className='rounded-lg bg-gas-yellow px-10 py-2 w-40 font-bold text-black hover:text-gas-yellow hover:bg-black duration-300'>{t("clear")}</button>

                </div>
            </form>
        </section>
    );
}



export default Register;