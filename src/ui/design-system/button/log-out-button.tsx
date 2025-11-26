import { firebaseLogOutUser } from "@/api/firebase";
import { Button } from "@/ui/design-system/button/button";
import { useRouter } from "next/router";


export const LogOutButton=()=>{

    const router=useRouter();

    const handleLogOutUser= async ()=>{
        const {error}=await firebaseLogOutUser()
        if (error){
            console.log("erreur dans la déconnection");
            return;
        }
        console.log("Déconnection réussie");
        router.push("/compte");
    };

    return(
        <div>
            <Button action={handleLogOutUser} theme="red" size="small">Se déconnecter</Button>
        </div>

    );
}