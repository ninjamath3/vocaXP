import { Message } from "@/types/forms";
import { ContactView } from "./contact-view";
import { SubmitHandler, useForm } from "react-hook-form";
import { useToggle } from "@/hooks/use-toggle";

export const ContactContainer=()=>{

    const{value:isLoading,setValue:setIsLoading}=useToggle();


    const {
        handleSubmit,
        formState: {errors},
        register,
        setError,
        reset,
    }=useForm<Message>();

    const onSubmit: SubmitHandler<Message>=async () =>{
    }

    return(
        <>
            <ContactView form={{
                errors,
                register,
                handleSubmit,
                onSubmit,
                isLoading,
            }}/>
        </>
    );
};

