import { SubmitHandler,useForm } from "react-hook-form";
import { ForgetPasswordFielsType } from "@/types/forms";
import { useState } from "react";
import { ForgetPasswordView } from "./forget-password.view";
import { firebaseSendEmailToResetPassword } from "@/api/firebase";
import { useRouter } from "next/router";

export const ForgetPasswordContainer=() => {

    const router=useRouter();

    const [isLoading,setIsLoading]=useState<boolean>(false);

    const {
        handleSubmit,
        formState: {errors},
        register,
        setError,
        reset,
    }=useForm<ForgetPasswordFielsType>();

    const handleresetPassword=async ({email}:ForgetPasswordFielsType)=>{
        const {error}=await firebaseSendEmailToResetPassword(email);
        if (error){
            setIsLoading(false);
            console.log("erreur de récupération de mot de passe")
            return;
        }
        console.log("un e-mail a été envoyé ")
        setIsLoading(false);
        reset();
        router.push("/connexion");
    };

    const onSubmit: SubmitHandler<ForgetPasswordFielsType>=async (formData) =>{
        setIsLoading(true);
        handleresetPassword(formData);
    };

    return (
        <ForgetPasswordView form={{
            errors,
            register,
            handleSubmit,
            onSubmit,
            isLoading,
        }}
        />
        
    );
};