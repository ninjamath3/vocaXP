import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { getResultVerifEnglishWordCSV } from "@/api/vocaXP";
import { Header } from "@/ui/components/header/header";
import { Seo } from "@/ui/components/seo/seo";
import { Typography } from "@/ui/design-system/typography/typography";
import Link from "next/link";
import { Container } from "@/ui/components/container/container";
import clsx from "clsx";

export default function CollectionLetter() {
    const router = useRouter();
    const { englishword } = router.query;

    const [definition, setDefinition] = useState<string>("");
    const [traduction, setTraduction] = useState<string>("");
    const [IS, setIS] = useState<string>("");



    useEffect(() => {
        if (typeof englishword === "string") {
            const fetchEnglishWordProperties = async () => {
                const result = await getEnglishWordProperties(englishword);
                setDefinition(result.definition);
                setTraduction(result.traduction);
                setIS(result.IS);

            };
            fetchEnglishWordProperties();
        }
    }, [englishword]);

    const getEnglishWordProperties = async (englishword: string) => {
        const result = await getResultVerifEnglishWordCSV(englishword);
        if (result.found) {
            return {
                traduction: result.traduction,
                definition: result.definition,
                IS: result.IS,
            };
        } else {
            return {
                traduction: "",
                definition: "",
                IS: 0,
            };
        }
    };

    return (
        <>
            <Seo title="englishword" description="page permettant de visualiser les données d'un englishword" />
            <Header />
            <Container isWeightFull={false}>
                <div className="justify-start w-1">
                    <Link href="/compte/collection">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" className="mt-4 ml-4">
                            <path fill="none" d="M0 0h24v24H0z" />
                            <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
                        </svg>
                    </Link>
                </div>
            </Container>

            <Container className="text-center mt-8">
                <Typography variant="h4" component="h1" theme="text-black-2" className="font-jakarta drop-shadow select-none">
                    {englishword}
                </Typography>
            </Container>

            <Container isWeightFull={false} className="mt-16 ml-8 ">
                    <Typography variant="body-lg" component="p" theme="text-green-3" className={clsx("font-jakarta")}>
                        <span className="font-bold">Traduction: </span> <span className="italic">{traduction}</span>
                    </Typography>

                    <Typography variant="body-lg" component="p" theme="text-pink" className={clsx("font-jakarta", "mt-12", "mr-12")}>
                        <span className="font-bold">Définition: </span> <span className="italic">{definition}</span>
                    </Typography>

                    
                    <Typography variant="body-lg" component="p" theme="text-purple-4" className={clsx("font-jakarta", "mt-12", "mr-12")}>
                        <span className="font-bold">Nombre d'IS : </span> <span className="italic">{IS}</span>
                    </Typography>
                </Container>
        </>
    );
}
