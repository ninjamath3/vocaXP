import { getUserUid } from "@/api/firebase";
import { firestoreReadUserDocumentRealTime } from "@/api/firestore";
import { UserDocument } from "@/types/user";
import { Header } from "@/ui/components/header/header";
import { Seo } from "@/ui/components/seo/seo";
import { XPBarView } from "@/ui/components/XPbar/XPBarView";
import { LogOutButton } from "@/ui/design-system/button/log-out-button";
import { Container } from "@/ui/components/container/container";
import { useState, useEffect } from "react";
import Menu from "@/ui/components/menu/menu";
import { Typography } from "@/ui/design-system/typography/typography";

export default function Entrainement(){

    const [userData, setUserData] = useState<UserDocument | null>(null);

    useEffect(() => {
        const uid = getUserUid();
        const unsubscribe = firestoreReadUserDocumentRealTime(uid, (doc: UserDocument) => {
            setUserData(doc);
        });
    
        return () => {
            if (typeof unsubscribe === 'function') {
                unsubscribe();
            }
        };
    }, []);

    return(
        <>
            <Seo title="Entraînement" description="Consulter tous tes documents "/>
            <Header/>
            <Container isFlex={true}>
                <Container>
                    {!userData ? (
                        <></>
                    ) : (
                        <XPBarView level={Number(userData.level)} userIS={Number(userData.nb_IS)} userXP={Number(userData.userXP)} />
                    )}
                </Container>
                <Container isFlex={true} className="mt-[46px] justify-end">
                    <LogOutButton />
                </Container>
            </Container>

            <Container isFlex={true} isWeightFull={false} className="absolute left-8 top-48">
                    <Menu/>
            </Container>

        </>
    );
}
