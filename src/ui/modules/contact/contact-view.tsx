import { Typography } from "@/ui/design-system/typography/typography";
import { Container } from "@/ui/components/container/container";
import { FormsType } from "@/types/forms";
import { ContactForm } from "./contact-form";

interface Props{
    form:FormsType
}

export const ContactView=({form}:Props)=>{
    return(
        <>
            <Container isFlex={true} isWeightFull={false} className="justify-center mr-28">
                    <Typography variant="h4" component="h1" className="font-jakarta drop-shadow mt-12 ml-20">
                            N'hésite pas à nous contacter 
                    </Typography>
            </Container>
            <Container isFlex={true} className="justify-center">
                <ContactForm form={form}/>
            </Container>
        </>     
    );
};