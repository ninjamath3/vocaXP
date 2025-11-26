import { Container } from "@/ui/components/container/container";
import { FormsType } from "@/types/forms";
import { Typography } from "@/ui/design-system/typography/typography";
import { ForgetpasswordForm } from "./forget-password.form";

interface Props{
    form:FormsType
}

export const ForgetPasswordView=({form}:Props) => {
    return (
        <>
            <Typography variant="h3" component="h1" className=" font-jakarta drop-shadow mt-12 text-center">
                Retrouve ton compte !
            </Typography>

            <Container isFlex={true} isWeightFull={false} className="justify-center mt-16">
                <ForgetpasswordForm form={form}/>
            </Container>
        </>
    );
}