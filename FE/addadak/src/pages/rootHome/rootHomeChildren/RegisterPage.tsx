import {useForm} from 'react-hook-form'
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2'
import { useTranslation } from 'react-i18next'
import api from '../../../api/axios.tsx'


const Register=()=>{

    const { t } = useTranslation();
    const {register, handleSubmit, formState:{errors,isValid,isSubmitting}, reset, watch}=useForm({mode:"onChange"});
    const navigate=useNavigate();

    interface inputs{

        class:string,
        for:string,
        label:string,
        type:string,
        id:string,
        obj:any
    }

    const fields:Array<inputs>=[

        {class:"firstName",for:"firstName",label:t("auth.firstName"),type:"text" ,id:"firstName",obj:{required:t("validation.firstNameRequired"), pattern:{value:/^[a-zA-Z]/,message:t("validation.firstNameLetters")} }},
        {class:"lastName",for:"lastName",label:t("auth.lastName"),type:"text" ,id:"lastName",obj:{required:t("validation.lastNameRequired"), pattern:{value:/^[a-zA-Z]/,message:t("validation.lastNameLetters")} }},
        {class:"age",for:"age",label:t("auth.age"),type:"number" ,id:"age",obj:{required:t("validation.ageRequired"), min:{value:21,message:t("validation.ageMin")}, max:{value:90, message:t("validation.ageMax")} }},
        {class:"email",for:"email",label:t("auth.email"),type:"email" ,id:"email",obj:{required:t("validation.required"), pattern:{value:/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,message:t("validation.emailValid")}}},
        {class:"password" , for :"password", type:"password",label:t("auth.password") , id:"password", obj:{required:t("validation.passwordRequired"), pattern:{value:/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&'%])[A-Za-z\d@$!%*?&'%]{8,}$/ ,message:t("validation.passwordRule")},minLength:{value:8,message:t("validation.passwordMin")}}},
        {class:"confirm" ,for:"confirm",type:"password" ,label:t("auth.confirmPassword") ,id:"confirm",obj:{required:t("validation.confirmRequired"),validate:(value:any)=>value===watch("password")||t("validation.passwordMismatch") }},
        {class:"phone" ,for:"phone",type:"text" ,label:t("auth.phone") ,id:"phone",obj:{required:t("validation.phoneRequired"),pattern:{value:/^(?:\+20|20)?0?1[0125]\d{8}$/, message:t("validation.phonePattern")},minLength:{value:11, message:t("validation.phoneLength")}}} ,
        {class:"nationalID" ,for:"nationalID", label:t("auth.nationalId"),type:"text" ,id:"nationalID",obj:{required:t("validation.nationalRequired"),pattern:{value:/^([23])(?:\d{2})(?:0[1-9]|1[0-2])(?:0[1-9]|[12]\d|3[01])(?:\d{7})$/, message:t("validation.nationalPattern")} }},

    ];

    const gotoProfile=async (data:any)=>{
        

        try
        {

            const res=await api.authApi.post("user/register",data);
            if(res.status===201){
                
                await Swal.fire({
                    title: t("auth.registerSuccessTitle"),
                    text: t("auth.registerSuccessText"),
                    icon: 'success',
                    confirmButtonText: 'Ok'
                }); 
                                        
                navigate("/user/login");
                reset();
            }
            console.log(res)
            
           
        }catch(error:any){
            const status = error?.response?.status;
            const msg = error?.response?.data?.message || error?.response?.data?.msg || "";

            if (status === 400) {
                await Swal.fire({
                    title: t("auth.alreadyRegisteredTitle"),
                    text: t("auth.alreadyRegisteredText"),
                    icon: 'error',
                    confirmButtonText: 'Ok'
                });
                navigate("/user/login");
                return;
            }

            await Swal.fire({
                title: t("auth.registerFailedTitle"),
                text: msg || t("common.genericError"),
                icon: 'error',
                confirmButtonText: 'Ok'
            });
        }
    }
    
    return (
        
        
        <section className=' justify-center items-center bg-black/10 px-4 md:px-12 flex flex-col lg:flex-row min-h-[calc(100vh-80px)] py-6 gap-8 lg:gap-16 w-full overflow-hidden '>
            <div className="texts w-200 flex flex-col gap-5 px-5   ">
                <h2 className='text-center font-bold text-2xl sm:text-4xl lg:text-5xl'>{t("auth.registerTitle1")}</h2>
                <h2 className='text-center font-bold text-2xl sm:text-4xl lg:text-5xl'>{t("auth.registerTitle2")}</h2>
                <h2 className='text-center font-bold text-2xl sm:text-4xl lg:text-5xl'>{t("auth.registerTitle3")}</h2>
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
                                        
                                            <label htmlFor={ele.for} className='text-my-white font-bold text-xl'>{ele.label}</label>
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
                                        
                                            <label htmlFor={ele.for} className='text-my-white font-bold text-xl'>{ele.label}</label>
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
                        {isSubmitting || !isValid ? t("common.loading") : t("auth.submit") }
                    </button>

                    <button type='button' onClick={()=>reset()} className='rounded-lg bg-gas-yellow px-10 py-2 w-40 font-bold text-black hover:text-gas-yellow hover:bg-black duration-300'>{t("auth.clear")}</button>

                </div>
            </form>

            
            
        </section>
        
    );
}


export default Register;