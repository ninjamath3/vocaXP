import { Header } from "@/ui/components/header/header";
import {Seo} from "@/ui/components/seo/seo"
import { LoginContainer } from "@/ui/modules/authentification/login/login.container";


export default function Connexion() {
  return (
      <>
        <Seo title="Connexion sur VocaXP" description="page de connexion"/>

        <Header/>
        <LoginContainer/>
      </>
  );
}