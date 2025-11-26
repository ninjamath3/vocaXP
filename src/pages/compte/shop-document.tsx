import { firestoreReadUserDocumentRealTime } from "@/api/firestore";
import { UserDocument } from "@/types/user";
import { Container } from "@/ui/components/container/container";
import { Header } from "@/ui/components/header/header";
import { Seo } from "@/ui/components/seo/seo";
import { BuyButton } from "@/ui/components/shop/buyButton";
import { Typography } from "@/ui/design-system/typography/typography";
import Link from "next/link";
import { useRouter } from 'next/router';
import { useState, useEffect } from "react";
import { getAuth, onAuthStateChanged } from "firebase/auth"; // Import Firebase Auth
import clsx from "clsx";
import AudioPlayer from "@/ui/components/audio/audio-player";
import { AiFillEye, AiFillEyeInvisible } from 'react-icons/ai'; // Import des icônes React


export default function ShopDocument() {
    const router = useRouter();
    const { title, type, price } = router.query;

    const [content, setContent] = useState<string>('');
    const [reference, setReference] = useState<string>('');
    const [source, setSource] = useState<string>('');
    const [isBlurred,setIsBlurred]=useState<boolean>(true);


    const [userData, setUserData] = useState<UserDocument | null>(null);
    const [uid, setUid] = useState<string | null>(null); 

    const [isBuyButtonClicked, setIsBuyButtonClicked] = useState(false);

    const handleBuyButtonClick = () => {
        setIsBuyButtonClicked(true);
    };

    useEffect(() => {
        if (isBuyButtonClicked) {
            console.log("L'utilisateur a acheté un article !");
        }
    }, [isBuyButtonClicked]);

    useEffect(() => {
        const auth = getAuth();
        const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
            if (user) {
                setUid(user.uid);
            } else {
                console.error("Utilisateur non connecté.");
            }
        });

        return () => {
            unsubscribeAuth(); 
        };
    }, []);

    useEffect(() => {
        if (uid) {
            const unsubscribeFirestore = firestoreReadUserDocumentRealTime(uid, (doc: UserDocument) => {
                setUserData(doc);
            });

            return () => {
                if (unsubscribeFirestore) {
                    unsubscribeFirestore();
                }
            };  
        }


        const storedContent = localStorage.getItem('content');
        if (storedContent) {
            setContent(storedContent);
        }

        const storedRef = localStorage.getItem('reference');
        if (storedRef) {
            setReference(storedRef);
        }

        const storedSrc=localStorage.getItem('source');
        if (storedSrc) {
            setSource(storedSrc);
        }

    }, [uid]);

    let parsedContent: { subtitle?: string, paragraph?: string,example?:string,credit?:string,exercice?:string,correction?:string }[] = [];

    if (content) {
        try {
            parsedContent = JSON.parse(content);
        } catch (error) {
            console.error("Erreur de parsing JSON:", error);
            parsedContent = []; 
        }
    } 


    let colorStyle = "text-blue";
    let colorStyleTransparent = "text-blue/75";

    switch (type) {
        case "Audios":
            colorStyle = "text-red";
            colorStyleTransparent = "text-red/75";
            break;
        case "Exercices":
            colorStyle = "text-green";
            colorStyleTransparent = "text-green/75";
            break;
        case "Extraits":
            colorStyle = "text-orange";
            colorStyleTransparent = "text-orange/75";
            break;
        case "Leçons":
            colorStyle = "text-blue";
            colorStyleTransparent = "text-blue/75";
            break;
    }

    const setTitle: string = typeof title === 'string' ? title : "nouveau document du shop";
    

    let price_nb: number =999;
    if (typeof price === "string") {
        price_nb = parseInt(price);
    }
    else{
        console.log("le prix n'est pas correct");
    }

    const verifyReference=(ref:string)=>{
        if(userData){
            if (userData.foundDocuments.includes(ref)){
                return true;
            }
        }
        return false;
    }

    let blurStyle:string="blur-lg";
    let blurStyleParagraph:string="blur-xl";

    if (isBuyButtonClicked || verifyReference(reference)){
        blurStyle="";
        blurStyleParagraph="";
    }
   
    switch (type) {
        case "Leçons":
            return (
                <>
                    <Seo title={setTitle} description="page permettant de visualiser l'allure d'un document du shop" />
                    <Header />
        
                    <Container isWeightFull={false}>
                        <div className="justify-start w-1">
                            <Link href="/compte/shop">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" className="mt-4 ml-4">
                                    <path fill="none" d="M0 0h24v24H0z" />
                                    <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
                                </svg>
                            </Link>
                        </div>
                        <div className="flex mr-24 justify-end">
                            {userData ? (
                                isBuyButtonClicked || verifyReference(reference) ? (
                                    <Typography variant="body-base" component="div" theme="text-green-3" className="font-jakarta drop-shadow font-bold">
                                        Acheté !
                                    </Typography>
                                ) : (
                                    <BuyButton price={price_nb} userData={userData} onBuyClick={handleBuyButtonClick} reference={reference} />
                                )
                            ) : (
                                <Typography variant="caption2" component="div" theme="text-black-2" className="font-jakarta drop-shadow">
                                    Chargement...
                                </Typography>
                            )}
                        </div>
        
                    </Container>
        
                    <Container className="text-center mt-8">
                        <Typography variant="h4" component="h1" theme={colorStyle} className="font-jakarta drop-shadow select-none">
                            {type}
                        </Typography>
                    </Container>
        
                    <Container className="text-center mt-6">
                        <Typography variant="body-lg" component="h2" theme={colorStyleTransparent} className="font-jakarta drop-shadow select-none ">
                            {title}
                        </Typography>
                    </Container>
        
                    <Container className="mt-12">
                        {parsedContent.map((document, index) => (
                            
                            <div key={index}>
                                <Container className="text-start mt-12 mb-10 ">
                                    <Typography variant="body-lg" component="h3" theme="text-black-2" className={clsx(blurStyle, "font-jakarta drop-shadow font-bold select-none")}>
                                        {document.subtitle}
                                    </Typography>
                                </Container>
                                <Container isWeightFull={false} className="text-start ml-4 ">
                                    <Typography variant="body-base" component="p" theme="text-black-2" className={clsx(blurStyleParagraph,"font-jakarta drop-shadow select-none")}>
                                        {document.paragraph}
                                    </Typography>
                                </Container>
                                {document.example && (
                                    <Container isWeightFull={false} className="text-start mt-4 ml-8 ">
                                        <Typography variant="body-sm" component="div" theme="text-black-2" className={clsx(blurStyleParagraph,"font-jakarta drop-shadow select-none italic")}>
                                            example : {document.example}
                                        </Typography>
                                    </Container>
                                )}

                                {document.credit && (
                                    <Container isWeightFull={false} className="text-end mt-12 mr-20 ">
                                        <Typography variant="body-sm" component="div" theme="text-black-2" className={clsx(blurStyleParagraph,"font-jakarta drop-shadow select-none italic")}>
                                            crédits : {document.credit}
                                        </Typography>
                                    </Container>
                                )}
                            </div>
                        ))}
                    </Container>
                </>
            );
            
        break;
    
        case "Exercices":
            return (
                <>
                    <Seo title={setTitle} description="page permettant de visualiser l'allure d'un document du shop" />
                    <Header />
            
                    <Container isWeightFull={false}>
                        <div className="justify-start w-1">
                            <Link href="/compte/shop">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" className="mt-4 ml-4">
                                    <path fill="none" d="M0 0h24v24H0z" />
                                    <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
                                </svg>
                            </Link>
                        </div>
                        <div className="flex mr-24 justify-end">
                            {userData ? (
                                isBuyButtonClicked || verifyReference(reference) ? (
                                    <Typography variant="body-base" component="div" theme="text-green-3" className="font-jakarta drop-shadow font-bold">
                                        Acheté !
                                    </Typography>
                                ) : (
                                    <BuyButton price={price_nb} userData={userData} onBuyClick={handleBuyButtonClick} reference={reference} />
                                )
                            ) : (
                                <Typography variant="caption2" component="div" theme="text-black-2" className="font-jakarta drop-shadow">
                                    Chargement...
                                </Typography>
                            )}
                        </div>
                    </Container>
            
                    <Container className="text-center mt-8">
                        <Typography variant="h4" component="h1" theme={colorStyle} className="font-jakarta drop-shadow select-none">
                            {type}
                        </Typography>
                    </Container>
            
                    <Container className="text-center mt-6">
                        <Typography variant="body-lg" component="h2" theme={colorStyleTransparent} className="font-jakarta drop-shadow select-none ">
                            {title}
                        </Typography>
                    </Container>

                    <Container isFlex={true} isWeightFull={false} className="justify-end mr-24">
                        <div className="cursor-pointer " onClick={() => setIsBlurred(!isBlurred)}>
                            {isBlurred ? <AiFillEye size={24} /> : <AiFillEyeInvisible size={24} />}
                        </div>
                    </Container>

            
                    <Container isWeightFull={true} isFlex={true} className="flex flex-col">
                        {parsedContent.map((document, index) => (
                            <div key={index}>
                                <Container className="text-start mt-4 mb-8 ml-4">
                                    <Typography variant="body-lg" component="h3" theme="text-black-2" className={clsx(blurStyle, "font-jakarta drop-shadow font-bold select-none")}>
                                        {document.subtitle}
                                    </Typography>
                                </Container>
            
                                <Container isWeightFull={false} className="flex flex-row justify-between items-start ml-60">

                                    <Container isWeightFull={false} className="w-1/2 text-left">
                                        <Typography variant="body-sm" component="div" theme="text-black-2" className={clsx(blurStyleParagraph,"font-jakarta drop-shadow select-none italic")}>
                                            {document.exercice}
                                        </Typography>
                                    </Container>
            
                                    <Container isWeightFull={false} className="w-1/2 text-right">
                                        <Typography variant="body-sm" component="div" theme="text-black-2" className={clsx(isBlurred ? 'blur-xl' : '', blurStyleParagraph,"font-jakarta drop-shadow select-none italic text-start")}>
                                            {document.correction}
                                        </Typography>
                                    </Container>

                                </Container>
                            </div>
                        ))}
                    </Container>
                </>
            );
        break;
    

        case "Extraits":
            return (
                <>
                    <Seo title={setTitle} description="page permettant de visualiser l'allure d'un document du shop" />
                    <Header />
        
                    <Container isWeightFull={false}>
                        <div className="justify-start w-1">
                            <Link href="/compte/shop">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" className="mt-4 ml-4">
                                    <path fill="none" d="M0 0h24v24H0z" />
                                    <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
                                </svg>
                            </Link>
                        </div>
                        <div className="flex mr-24 justify-end">
                            {userData ? (
                                isBuyButtonClicked || verifyReference(reference) ? (
                                    <Typography variant="body-base" component="div" theme="text-green-3" className="font-jakarta drop-shadow font-bold">
                                        Acheté !
                                    </Typography>
                                ) : (
                                    <BuyButton price={price_nb} userData={userData} onBuyClick={handleBuyButtonClick} reference={reference} />
                                )
                            ) : (
                                <Typography variant="caption2" component="div" theme="text-black-2" className="font-jakarta drop-shadow">
                                    Chargement...
                                </Typography>
                            )}
                        </div>
        
                    </Container>
        
                    <Container className="text-center mt-8">
                        <Typography variant="h4" component="h1" theme={colorStyle} className="font-jakarta drop-shadow select-none">
                            {type}
                        </Typography>
                    </Container>
        
                    <Container className="text-center mt-6">
                        <Typography variant="body-lg" component="h2" theme={colorStyleTransparent} className="font-jakarta drop-shadow select-none ">
                            {title}
                        </Typography>
                    </Container>
        
                    <Container className="mt-12">
                        {parsedContent.map((document, index) => (
                            
                            <div key={index}>
                                <Container className="text-start mt-12 mb-10 ">
                                    <Typography variant="body-lg" component="h3" theme="text-black-2" className={clsx(blurStyle, "font-jakarta drop-shadow font-bold select-none")}>
                                        {document.subtitle}
                                    </Typography>
                                </Container>
                                <Container isWeightFull={false} className="text-start ml-4 ">
                                    <Typography variant="body-base" component="p" theme="text-black-2" className={clsx(blurStyleParagraph,"font-jakarta drop-shadow select-none")}>
                                        {document.paragraph}
                                    </Typography>
                                </Container>
                                {document.example && (
                                    <Container isWeightFull={false} className="text-start mt-4 ml-8 ">
                                        <Typography variant="body-sm" component="div" theme="text-black-2" className={clsx(blurStyleParagraph,"font-jakarta drop-shadow select-none italic")}>
                                            example : {document.example}
                                        </Typography>
                                    </Container>
                                )}

                                {document.credit && (
                                    <Container isWeightFull={false} className="text-end mt-12 mr-20 ">
                                        <Typography variant="body-sm" component="div" theme="text-black-2" className={clsx(blurStyleParagraph,"font-jakarta drop-shadow select-none italic")}>
                                            crédits : {document.credit}
                                        </Typography>
                                    </Container>
                                )}
                            </div>
                        ))}
                    </Container>
                </>
            );
            
        break;
    

        case "Audios":
            return (
            
            <>
                <Seo title={setTitle} description="page permettant de visualiser l'allure d'un document du shop" />
                    <Header />
        
                    <Container isWeightFull={false}>
                        <div className="justify-start w-1">
                            <Link href="/compte/shop">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" className="mt-4 ml-4">
                                    <path fill="none" d="M0 0h24v24H0z" />
                                    <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
                                </svg>
                            </Link>
                        </div>
                        <div className="flex mr-24 justify-end">
                            {userData ? (
                                isBuyButtonClicked || verifyReference(reference) ? (
                                    <Typography variant="body-base" component="div" theme="text-green-3" className="font-jakarta drop-shadow font-bold">
                                        Acheté !
                                    </Typography>
                                ) : (
                                    <BuyButton price={price_nb} userData={userData} onBuyClick={handleBuyButtonClick} reference={reference} />
                                )
                            ) : (
                                <Typography variant="caption2" component="div" theme="text-black-2" className="font-jakarta drop-shadow">
                                    Chargement...
                                </Typography>
                            )}
                        </div>
        
                    </Container>

                    <Container className="text-center mt-8">
                        <Typography variant="h4" component="h1" theme={colorStyle} className="font-jakarta drop-shadow select-none">
                            {type}
                        </Typography>
                    </Container>
        
                    <Container className="text-center mt-6">
                        <Typography variant="body-lg" component="h2" theme={colorStyleTransparent} className="font-jakarta drop-shadow select-none ">
                            {title}
                        </Typography>
                    </Container>

                    {isBuyButtonClicked || verifyReference(reference) ?(
                        <Container isWeightFull={false} isFlex={true}  className="justify-center mt-40">
                            {source &&  <AudioPlayer src={source} isLocked={false}/>}
                        </Container>
                    ):(
                        <Container isWeightFull={false} isFlex={true} className="justify-center mt-40">
                            {source &&  <AudioPlayer src={source} isLocked={true} />}
                        </Container>
                    )}
            </>
            );
        break;

        default:
            break;
    }

    
}
