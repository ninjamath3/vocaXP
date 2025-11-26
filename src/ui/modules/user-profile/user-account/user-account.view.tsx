import React, { useEffect, useState } from 'react';
import { LogOutButton } from "@/ui/design-system/button/log-out-button";
import { UserAccountForm } from "./user-account.form";
import { FormsType } from "@/types/forms";
import { Container } from "@/ui/components/container/container";
import { Typography } from "@/ui/design-system/typography/typography";
import { UserDocument } from "@/types/user";
import { themeInputContainer, CSVLine } from "./user-account.container";
import { XPBarView } from "@/ui/components/XPbar/XPBarView";
import { clsx } from 'clsx';
import Menu from '@/ui/components/menu/menu';

interface Props {
    form: FormsType,
    userData: UserDocument,
}

export const UserAccountView = ({ form, userData }: Props) => {
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        setIsVisible(true); // Rendre visible au départ

        const timer = setTimeout(() => {
            setIsVisible(false);
        }, 5000);

        return () => clearTimeout(timer);
    }, [userData.foundEnglishWords]); // Rejouer l'animation à chaque nouvel EnglishWord

    if (!userData) {
        return <div>Chargement...</div>;
    }

    if (themeInputContainer === "blue" && userData.foundEnglishWords.length !== 0) {
        return (
            <>
                <Container isFlex={true} >
                    <Container>
                        <XPBarView level={Number(userData.level)} userIS={Number(userData.nb_IS)} userXP={Number(userData.userXP)} />
                    </Container>
                    <Container isFlex={true} className="mt-[46px] justify-end ">
                        <LogOutButton />
                    </Container>
                </Container>

                <Container isFlex={true} isWeightFull={false} className="justify-center w-[280px]">
                    <Typography variant="body-sm" className={clsx("font-jakarta"," text-red-2","transition-opacity", "duration-1000", isVisible ? "opacity-100" : "opacity-0")}>
                        + {Number(CSVLine.IS) * 30} XP
                    </Typography>
                </Container>

                <Container isFlex={true} isWeightFull={false} className="justify-center translate-y-24">
                    <Typography variant="h4" className={clsx("font-jakarta"," text-purple-4", "transition-opacity", "duration-1000", isVisible ? "opacity-100" : "opacity-0")}>
                        + {Number(CSVLine.IS).toFixed(0)} Ideashards!
                    </Typography>
                </Container>

                <Container isFlex={true} isWeightFull={false} className="absolute left-8 top-48">
                    <Menu/>
                </Container>

                <Container isFlex={true} className="justify-center w-1/4 mt-24">
                    <UserAccountForm form={form} />
                </Container>

                <Container isWeightFull={false} className="mt-16 ml-8 ">
                    <Typography variant="body-lg" component="p" theme="text-green-3" className={clsx("font-jakarta")}>
                        <span className="font-bold">Traduction:</span> <span className="italic">{CSVLine.traduction}</span>
                    </Typography>

                    <Typography variant="body-lg" component="p" theme="text-pink" className={clsx("font-jakarta", "mt-12", "mr-12")}>
                        <span className="font-bold">Définition:</span> <span className="italic">{CSVLine.definition}</span>
                    </Typography>
                </Container>
            </>
        );
    } else {
        return (
            <>
                <Container isFlex={true} >
                    <Container >
                        <XPBarView level={Number(userData.level)} userIS={Number(userData.nb_IS)} userXP={Number(userData.userXP)} />
                    </Container>
                    <Container isFlex={true} className="mt-[46px] justify-end ">
                        <LogOutButton />
                    </Container>
                </Container>


                <Container isFlex={true} isWeightFull={false} className="absolute left-8 top-48">
                    <Menu/>
                </Container>
                

                <Container isFlex={true} className="justify-center w-1/4 mt-40">
                    <UserAccountForm form={form} />
                </Container>
     
            </>
        );
    }
};
