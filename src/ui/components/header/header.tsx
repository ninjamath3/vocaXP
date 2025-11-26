import { useAuth } from "@/context/AuthUserContext";
import { Navigation } from "../navigation/navigation";

interface Props {}


export const Header=({}:Props) => {
    const {authUser}=useAuth();
    return (
        <div className="bg-gradient-to-r from-purple-1 via-purple to-purple-3  w-full py-2">
            <Navigation/>
        </div>
    );
  }
