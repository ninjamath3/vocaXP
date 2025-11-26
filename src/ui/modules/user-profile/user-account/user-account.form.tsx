import { FormsType } from "@/types/forms";
import { Typography } from "@/ui/design-system/typography/typography";
import { Input } from "@/ui/design-system/form/input";
import { themeInputContainer } from "./user-account.container";
import { Container } from "@/ui/components/container/container";

interface Props{
    form:FormsType,
}
export const UserAccountForm=({form}: Props)=>{

    const {
        onSubmit,
        errors,
        isLoading,
        register,
        handleSubmit}=form

    let themeInput=themeInputContainer;

    return(
        <form onSubmit={handleSubmit(onSubmit)} className="pt-8 pb-5 space-y-4">
            <Typography variant="caption3" component="h5" className=" font-jakarta font-semibold text-center">
                Entre l’Englishword dans la zone de capture:
            </Typography>
            <Container >
                <Input isLoading={isLoading} placeholder="zone de capture" type="text" register={register} errors={errors} errorMsg=" " id="englishWord" theme={themeInput}/>
            </Container>
        </form>
    );
}