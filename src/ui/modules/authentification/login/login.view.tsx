import { Container } from "@/ui/components/container/container";
import { FormsType } from "@/types/forms";
import { Typography } from "@/ui/design-system/typography/typography";
import { LoginForm } from "./login.form";

interface Props{
    form:FormsType
}

export const LoginView=({form}:Props) => {
    return (
        <>
            <Typography variant="h3" component="h1" className=" font-jakarta drop-shadow mt-12 text-center">
                Qui es-tu ?
            </Typography>

            <Container isFlex={true} isWeightFull={false} className="justify-center mt-16">
                <LoginForm form={form}/>
            </Container>
        </>
    );
}