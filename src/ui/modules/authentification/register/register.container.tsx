import { SubmitHandler,useForm } from "react-hook-form";
import { RegisterView } from "./register.view";
import { RegisterFormFielsType } from "@/types/forms";
import { firebaseCreateUser } from "@/api/firebase";
import { useToggle } from "@/hooks/use-toggle";
import { useRouter } from "next/router";
import { firestoreCreateDocument } from "@/api/firestore";
import { UserDocument } from "@/types/user";


export const RegisterContainer=() => {

    const router=useRouter();

    const{value:isLoading,setValue:setIsLoading}=useToggle();
    const {
        handleSubmit,
        formState: {errors},
        register,
        setError,
        reset,
    }=useForm<RegisterFormFielsType>();

    const handleCreateUserDocument=async (collectionName:string,documentID:string,document:object)=> {
        const {error}=await firestoreCreateDocument(collectionName,documentID,document);
        if (error){
            console.log("erreur dans la base de données");
            setIsLoading(true);
            return;
        };
        console.log("Bienvenue dans VocaXP");
        setIsLoading(true);
        reset();
        router.push("/compte");
    };

    const handleCreateUserAuthentification =async ({email,password,username}:RegisterFormFielsType)=>{
        const{data,error}=await firebaseCreateUser(email,password);
        if (error){
            setIsLoading(false);
            console.log(error);
            return;
        }

        const userDocumentData:UserDocument={
            email:email,
            foundEnglishWords:[],
            foundDocuments:[],
            nb_IS:0,
            level:0,
            uid:data.uid,
            username:username,
            userXP:0,
        }
        handleCreateUserDocument("users",data.uid,userDocumentData);
    };

    const onSubmit: SubmitHandler<RegisterFormFielsType>=async (formData) =>{
        setIsLoading(true);

        const {password}=formData;

        if (password.length<=5){
            setError("password",{
                type:"normal",
                message:"ton mot de passe doit comporter au minimum plus de 6 caractères",
            })
            return;
        }
        handleCreateUserAuthentification(formData);
    }

    return (
            <RegisterView form={{
                errors,
                register,
                handleSubmit,
                onSubmit,
                isLoading,
            }}
            />
    );
};