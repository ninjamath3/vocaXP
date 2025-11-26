import { FormsType } from "@/types/forms";
import { Container } from "@/ui/components/container/container";
import { Button } from "@/ui/design-system/button/button";
import { Input } from "@/ui/design-system/form/input";
import { Typography } from "@/ui/design-system/typography/typography";

interface Props{
    form:FormsType
}
export const RegisterForm=({form}: Props)=>{

    const {
        onSubmit,
        errors,
        isLoading,
        register,
        handleSubmit}=form

    return(
        <form onSubmit={handleSubmit(onSubmit)} className="pt-8 pb-5 space-y-4">
            <Typography variant="caption3" component="h5" className=" font-jakarta font-semibold text-center">
                Entre ton nom de wordseeker:
            </Typography>
            <Input isLoading={isLoading} placeholder="ton nom de wordseeker" type="text" register={register} errors={errors} errorMsg="Tu dois avoir un nom de wordseeker unique" id="username"/>
            <Typography variant="caption3" component="h5" className=" font-jakarta font-semibold text-center">
                Entre ton adresse mail:
            </Typography>
            <Input isLoading={isLoading} placeholder="ton email" type="email" register={register} errors={errors} errorMsg="Il faut rentrer ton mail si jamais tu oublies le mot de passe" id="email"/>
            <Typography variant="caption3" component="h5" className=" font-jakarta font-semibold text-center">
                Entre ton password:
            </Typography>
            <Input isLoading={isLoading} placeholder="ton mot de passe" type="password" register={register} errors={errors} errorMsg="Tu dois rentrer un mot de passe valide" id="password"/>

            <Container isWeightFull={false} isFlex={true} className=" justify-center ">
                <Button type="submit" theme="blue-2">s'inscrire</Button> 
            </Container>
                     
        </form>
    );
}