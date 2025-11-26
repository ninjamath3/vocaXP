import { Header } from "@/ui/components/header/header";
import {Seo} from "@/ui/components/seo/seo"
import { RegisterContainer } from "@/ui/modules/authentification/register/register.container";


export default function Register() {
  return (
      <>
        <Seo title="Inscription sur VocaXP" description="page d'inscription'"/>
        <Header/>
        <RegisterContainer/>
      </>
  );
}