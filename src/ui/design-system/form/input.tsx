import clsx from "clsx";
import { Typography } from "../typography/typography";
import { Container } from "@/ui/components/container/container";


interface Props {
    isLoading:boolean;
    placeholder:string;
    type?:"text"|"email"|"password";
    register:any;
    errors:any;
    errorMsg?: string;
    id:string;
    required?:boolean;
    isAutoCompleted?:boolean;
    theme?:"red"|"blue";
}
export const Input=({

    isLoading,
    placeholder,
    type="text",
    register,
    errors,
    errorMsg="Tu dois renseigner ce champ",
    id,
    required=true,
    isAutoCompleted=false,
    theme="red"

}:Props)=>{
    
    let themeStyle:string="text-red-1";

    if (theme=="blue"){
        themeStyle="text-blue-1";
    }

    return(
        <>
            <input 
                type={type}
                placeholder={placeholder} 
                className={clsx
                    (errors[id] && theme!="blue"
                        
                        ? " placeholder-red-1 text-red-1"
                        : " placeholder-gray-600",
                        "w-full p-4 font-light border border-gray-500 rounded focus:outline-none focus:ring-1 focus:ring-primary"
                    )}
                disabled={isLoading} {...register(id,{required:{value:required,message:errorMsg},})} 
                autoComplete={isAutoCompleted ? "on":"off"}
            />
            {errors[id] && (
                <Container isFlex={true} className="mt-4">
                    <Typography variant="caption4" component="div" theme={clsx(themeStyle)} >
                        <span >{errors[id]?.message}</span>
                    </Typography>
                </Container>

            )}
        </>
    );
}