import { Container } from "@/ui/components/container/container";
import { RegisterForm } from "./register.form";
import { FormsType } from "@/types/forms";
import { Typography } from "@/ui/design-system/typography/typography";

interface Props{
    form:FormsType
}

export const RegisterView=({form}:Props) => {
    return (
        <>
            <Typography variant="h3" component="h1" className=" font-jakarta drop-shadow mt-12 text-center">
                Entre dans le monde de VocaXP !
            </Typography>

            <Container isFlex={true} isWeightFull={false} className="justify-center  mt-16">
                <RegisterForm form={form}/>
            </Container>
        </>
    );
};