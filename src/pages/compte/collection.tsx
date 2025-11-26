import { getUserUid } from "@/api/firebase";
import { firestoreReadUserDocumentRealTime } from "@/api/firestore";
import { UserDocument } from "@/types/user";
import { Header } from "@/ui/components/header/header";
import { Seo } from "@/ui/components/seo/seo";
import { LogOutButton } from "@/ui/design-system/button/log-out-button";
import { Container } from "@/ui/components/container/container";
import { useState, useEffect } from "react";
import Menu from "@/ui/components/menu/menu";
import { Typography } from "@/ui/design-system/typography/typography";
import { CollectionContainer } from "@/ui/components/collection/collection-container";

export default function Collection(){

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
            <Seo title="Collection" description="Tous tes englishwords s'affichent ici"/>
            <Header/>
            <Container isFlex={true} className="justify-between ">
                <Container isFlex={true} isWeightFull={false} className="justify-start mt-12">
                    <Menu />
                </Container>

                <Container isFlex={false} isWeightFull={false} className="justify-center">
                    <Typography variant="h4" component="h1" className="font-jakarta drop-shadow mt-16 ml-20">
                        Ta collection d'Englishword
                    </Typography>
                </Container>

                <Container isFlex={true} isWeightFull={false} className="justify-end mt-16">
                    <LogOutButton />
                </Container>
            </Container>

            <CollectionContainer userEnglishWord={(userData)&&userData.foundEnglishWords} uid={(userData)&&userData.uid}/>
        </>
    );
}
