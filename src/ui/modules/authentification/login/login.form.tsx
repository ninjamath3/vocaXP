import { FormsType } from "@/types/forms";
import { Button } from "@/ui/design-system/button/button";
import { Input } from "@/ui/design-system/form/input";
import { Typography } from "@/ui/design-system/typography/typography";
import { Container } from "@/ui/components/container/container";

interface Props{
    form:FormsType
}
export const LoginForm=({form}: Props)=>{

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
                Entre ton nom de wordseeker:
            </Typography>

            <Input isLoading={isLoading} placeholder="ton nom de wordseeker" type="text" register={register} errors={errors} errorMsg="Tu dois avoir un nom de wordseeker unique" id="username"/>
           
            <Typography variant="caption3" component="h5" className=" font-jakarta font-semibold text-center">
                Entre ton password:
            </Typography>
            <Input isLoading={isLoading} placeholder="ton mot de passe" type="password" register={register} errors={errors} errorMsg="Tu dois rentrer un mot de passe valide" id="password"/>

            <Container isWeightFull={false} isFlex={true} className=" justify-center ">
                <Button type="submit" >se connecter</Button>          
            </Container>
        </form>
    );
}