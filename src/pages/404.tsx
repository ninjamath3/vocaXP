import { Container } from "@/ui/components/container/container";
import { Header } from "@/ui/components/header/header";
import { Seo } from "@/ui/components/seo/seo";
import { Typography } from "@/ui/design-system/typography/typography";

const NotFound=()=>{
    return(
        <>
            <Seo title="Erreur 404" description="page introuvable"/>

            <Header/>

            <Container isFlex={true}  className="justify-center font-roboto mt-32">
                <Typography variant="h2" component="h1" >
                    Erreur 404
                </Typography>
            </Container>

            <Container isFlex={true}  className="justify-center font-roboto mt-12">
                <Typography variant="h3" component="h2">
                   Page introuvable 
                </Typography>
            </Container>
        
        </>

    );
}

export default NotFound;