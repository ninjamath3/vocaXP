import { FormsType } from "@/types/forms";
import { Container } from "@/ui/components/container/container";
import { Button } from "@/ui/design-system/button/button";
import { TextArea } from "@/ui/design-system/form/text-area";
import { Typography } from "@/ui/design-system/typography/typography";
import { Input } from "@/ui/design-system/form/input";

interface Props{
    form:FormsType
}
export const ContactForm=({form}: Props)=>{

    const {
        onSubmit,
        errors,
        isLoading,
        register,
        handleSubmit}=form

    return(
        <form onSubmit={handleSubmit(onSubmit)} className=" w-3/4 ">
            <Container className="mt-12 mb-4">
                <Typography variant="caption3" component="h5" className=" font-jakarta font-semibold text-center">
                    Ecris ton mail
                </Typography>
            </Container>

            <Input isLoading={isLoading} placeholder="Ton mail..." type="email" register={register} errors={errors} errorMsg="Le mail est incorrect" id="emailContact"/>


            <Container className="mt-10 mb-4">
                <Typography variant="caption3" component="h5" className=" font-jakarta font-semibold text-center">
                    Ecris l'objet de ton message
                </Typography>
            </Container>

            <Input isLoading={isLoading} placeholder="Ton titre..." type="text" register={register} errors={errors} errorMsg="Tu ne peux pas envoyer ce titre au développeur" id="titleContact"/>
            
            <Container className="mt-10 mb-4">
                <Typography variant="caption3" component="h5" className=" font-jakarta font-semibold text-center">
                    Entre le contenu de ton message
                </Typography>
            </Container>
            
            <TextArea isLoading={isLoading} placeholder="Ton message..." register={register} errors={errors} errorMsg="Ton message ne peut pas être envoyé" id="messageContact"/>

            <Container isWeightFull={false} isFlex={true} className=" justify-center mt-4 ">
                <Button type="submit" theme="blue-2">Envoyer</Button> 
            </Container>
                     
        </form>
    );
}