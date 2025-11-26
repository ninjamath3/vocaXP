import { SubmitHandler,useForm } from "react-hook-form";
import { LoginView } from "./login.view";
import { LoginFormFielsType } from "@/types/forms";
import { firebaseSignInUser } from "@/api/firebase";
import { useToggle } from "@/hooks/use-toggle";
import { useRouter } from "next/router";
import {query,collection,where,getDocs} from "firebase/firestore";
import {db} from "@/config/firebase-config";

export const LoginContainer=() => {
    const router=useRouter();
    const{value:isLoading,setValue:setIsLoading}=useToggle();
    const {
        handleSubmit,
        formState: {errors},
        register,
        setError,
        reset,
    }=useForm<LoginFormFielsType>();

    const getUserEmail=async (username:string)=>{
            const q = query(collection(db, "users"), where("username", "==", username));
            const querySnapshot = await getDocs(q);

            if (querySnapshot.empty) {
                setError("username",{
                    type:"normal",
                    message:"Aucun wordseeker ne s'appelle comme ça dans VocaXP"
                })
                console.log("Aucun wordseeker ne s'appelle comme ça dans VocaXP");
                return;
              }

            const userDoc = querySnapshot.docs[0];
            const email = userDoc.data().email;

            return email;
    }

    const handleSignInUser = async ({username,password,}:LoginFormFielsType)=>{
       
        const email=await getUserEmail(username);

        const {error}=await firebaseSignInUser(email,password);
        if (error){
            setIsLoading(false);
            console.log("error_connection",error);
            return;
        }
        setIsLoading(false);
        reset();
        router.push("/compte");
    };

    const onSubmit: SubmitHandler<LoginFormFielsType>=async (formData) =>{
        setIsLoading(true);
        const {password}=formData;
        if (password.length<=5){
            setError("password",{
                type:"normal",
                message:"ton mot de passe doit comporter au minimum plus de 6 caractères",
            })
            setIsLoading(false);
            return;
        }
        handleSignInUser(formData);
    }

    return (
        <LoginView form={{
            errors,
            register,
            handleSubmit,
            onSubmit,
            isLoading,
        }}
        />
        
    );
};