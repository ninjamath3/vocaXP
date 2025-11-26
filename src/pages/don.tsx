import { Header } from "@/ui/components/header/header";
import { Navigation } from "@/ui/components/navigation/navigation";
import { Seo } from "@/ui/components/seo/seo";

export default function Don(){
    return (
        <>
            <Seo title="VocaXP dons" description="page des dons"/>

            <Header/>
            <p> tu es dans la page de don</p>
        </>
    );
}