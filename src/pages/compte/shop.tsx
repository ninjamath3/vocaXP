import { useEffect, useState } from "react";
import { firestoreReadUserDocumentRealTime } from "@/api/firestore";
import { UserDocument } from "@/types/user";
import { Header } from "@/ui/components/header/header";
import { Seo } from "@/ui/components/seo/seo";
import { LogOutButton } from "@/ui/design-system/button/log-out-button";
import { Container } from "@/ui/components/container/container";
import Menu from "@/ui/components/menu/menu";
import { Typography } from "@/ui/design-system/typography/typography";
import { ShopTypeArticle } from "@/ui/components/shop/shopTypeArticle";
import { getUserUid } from "@/api/firebase";

export default function Shop() {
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

    const getUserIs=()=>{
        if(userData){
            return userData.nb_IS       }
    }

    const verifyReference=(ref:string)=>{
        if(userData){
            if (userData.foundDocuments.includes(ref)){
                return true;
            }
        }
        return false;
    }

    return (
        <>
            <Seo title="Le shop" description="L'endroit idéal pour faire de bonnes affaires" />
            <Header />
            <Container isFlex={true} className="justify-between">
                <Container isFlex={true} isWeightFull={false} className="justify-start">
                    <Typography className="font-jakarta text-purple-4 mt-12 ">
                        Tu as <span className="font-bold">{getUserIs()} IS</span> en stock 
                    </Typography>
                </Container>

                <Container isFlex={true} isWeightFull={false} className="justify-center">
                    <Typography variant="h4" component="h1" className="font-jakarta drop-shadow mt-14">
                        Ton shop
                    </Typography>
                </Container>

                <Container isFlex={true} isWeightFull={false} className="justify-end mt-12">
                    <LogOutButton />
                </Container>
            </Container>

            <Container isFlex={true} isWeightFull={false} className="absolute left-8 top-48">
                <Menu />
            </Container>

            <ShopTypeArticle
                type="Leçons"
                listDocument={[
                    { title: "a or the or /",
                      price: 49,
                      content: [{ subtitle: "a est un determinant qui veut dire un ou une ",example:"The Elephant is the biggest animal of the world", paragraph: "A n'est effecitvement pas une lètre de l'alphabet ! loin de là, A est connu en naglais pour signifier un déterminant. je raconte n'importe quoi pour faire genre qu'il y a un long texte mais en vrai je m'en branle" },{paragraph:"The est très utilisé en anglais, il s'agit d'un article voulannt dire the end ou this is the end en anglais lolololo . En fait, paradoxalement, the se lit tehe et ze comme les frnaçais le font. IL faut être un peu con pour penser que the se lit ze non mais franchement je veux dire il est ou le Z la dedans bref ça me désespère lol ",credit:"Bob Berley JR, 2014, The NEw York Times"}],
                      reference:"LE0001", 
                      isGray:verifyReference("LE0001")},
                    { title: "present perfect", price: 60,reference:"LE0002", isGray:verifyReference("LE0002") },
                    { title: "preterit en ing", price: 50 ,reference:"LE0003", isGray:verifyReference("LE0003")},
                ]}
            />
            <ShopTypeArticle
                type="Exercices"
                listDocument={[
                    { title: "a, an or the ", 
                      price: 49, 
                      content: [{ 
                            subtitle: "Choisir le bon déterminant entre a,an et the",
                        },{
                            exercice:"... turtle that I showed you is called Carolina",
                            correction:"The turtle that I showed you is called Carolina"
                        },{
                            exercice:"... plane is flying ... sky",
                            correction:"A plane is flying the sky"
                        },{
                            exercice:"My umbrella is broken. I can't walk in ... street with you",
                            correction:"My umbrella is broken. I can't walk in the street with you"
                        },{
                            exercice:"This Sunday is ... wonderful day! I will say to Sofia that I love her ",
                            correction:"This Sunday is a wonderful day! I will say to Sofia that I love her"
                        },{
                            exercice:"... airbag is usefull if you care of your life when you are driving! ",
                            correction:"An airbag is usefull if you care of your life when you are driving!"
                        }
                    ],
                      reference:"EX0001",
                      isGray:verifyReference("EX0001")
                    },
                   
                ]}
            />
            <ShopTypeArticle
                type="Extraits"
                listDocument={[
                    { title: "Lacoste VS Adidas: the fight of brends", price: 178,reference:"EL0001", isGray:verifyReference("EL0001"),src:"/audio-files/celui-ci !.wav"},
                    { title: "Report about the increase of greenwashing ", price: 60,reference:"EL0002", isGray:verifyReference("EL0002"),src:"/audio-files/test.mp3" },
                ]}
            />

            <ShopTypeArticle
                type="Audios"
                listDocument={[
                    { title: "James Bond scene audiodescription", price: 78,reference:"AU0001", isGray:verifyReference("AU0001"),src:"/audio-files/celui-ci !.wav"},
                    { title: "Tony Kamberley: an unforgettable firefighter", price: 60,reference:"AU0002", isGray:verifyReference("AU0002"),src:"/audio-files/test.mp3" },
                ]}
            />
        </>
    );
}
