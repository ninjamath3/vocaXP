import { Header } from "@/ui/components/header/header";
import { Seo } from "@/ui/components/seo/seo";
import { ContactContainer } from "@/ui/modules/contact/contact-container";

export default function Contact(){
    return (
        <>        
            <Seo title="Contact" description="page de contact"/>

            <Header/>
            <ContactContainer/>
        </>
    );
};