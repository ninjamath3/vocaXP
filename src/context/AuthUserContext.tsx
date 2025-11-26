import { UserDocument } from "@/types/user";
import useFirebaseAuth from "@/hooks/use-firebase_auth";
import { useContext,createContext } from "react";

const init={
    uid: "",
    email:"",
    userDocument:{} as UserDocument,
}

const authUserContext=createContext({
    authUser:init,
    authUserIsLoading:true,
});

interface Props{
    children:React.ReactNode;
};

export function AuthUserProvider({children}:Props){

    const auth=useFirebaseAuth();

    return(
        <authUserContext.Provider value={
            {
                authUser:auth.authUser as {
                    uid:string;
                    email:string;
                    userDocument:UserDocument;
                },
                authUserIsLoading:auth.authUserIsLoading,
            }
        }>

        {children}
            
        </authUserContext.Provider>
    );
}

export const useAuth=()=>useContext(authUserContext)