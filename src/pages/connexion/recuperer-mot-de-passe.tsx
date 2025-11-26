import { Header } from "@/ui/components/header/header";
import {Seo} from "@/ui/components/seo/seo"
import { ForgetPasswordContainer } from "@/ui/modules/authentification/forget-password/forget-password.container";


export default function ForgetPassword() {
  return (
      <>
        <Seo title="Récuperer son mot de passe sur VocaXP" description="page de récupération de mot de passe'"/>

        <Header/>
        <ForgetPasswordContainer/>
        
      </>
  );
}