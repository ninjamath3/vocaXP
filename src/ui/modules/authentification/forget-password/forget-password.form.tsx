import { FormsType } from "@/types/forms";
import { Button } from "@/ui/design-system/button/button";
import { Input } from "@/ui/design-system/form/input";
import { Typography } from "@/ui/design-system/typography/typography";
import { Container } from "@/ui/components/container/container";

interface Props{
    form:FormsType
}
export const ForgetpasswordForm=({form}: Props)=>{

    const {
        onSubmit,
        errors,
        isLoading,
        register,
        handleSubmit}=form

    console.log("form",form)
    return(
        <form onSubmit={handleSubmit(onSubmit)} className="pt-8 pb-5 space-y-4">
            
            <Typography variant="caption3" component="h5" className=" font-jakarta font-semibold text-center">
                Entre ton adresse mail:
            </Typography>
            <Input isLoading={isLoading} placeholder="ton email" type="email" register={register} errors={errors} errorMsg="Erreur, ce mail de wordseeker n'existe pas !" id="email"/>
            
            <Container isWeightFull={false} isFlex={true} className=" justify-center ">
                <Button type="submit" theme="orange" >récuperer mot de passe</Button>          
            </Container>
        </form>
    );
}