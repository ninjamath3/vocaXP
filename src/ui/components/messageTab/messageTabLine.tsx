import { useEffect, useState } from "react";
import { Container } from "@/ui/components/container/container";
import { Typography } from "@/ui/design-system/typography/typography";
import Link from "next/link";

interface Props {
    wordSeeker?: string;
    date?: string;
    message?: {
        title: string;
        content: string;
    };
}

export const TabLine = ({
    wordSeeker = "Bob Lemoik",
    date = "06/09/2014",
    message = { title: "Un titre", content: "Ceci est le contenu du message" },
}: Props) => {
    const [isChecked, setIsChecked] = useState(false);

    // Utiliser localStorage pour persister l'état avec une clé unique
    useEffect(() => {
        const uniqueKey = `tabLineCheck-${wordSeeker}-${date}-${message.title}`; // Création de la clé unique
        const storedValue = localStorage.getItem(uniqueKey);
        if (storedValue) {
            setIsChecked(JSON.parse(storedValue)); // Récupère la valeur stockée
        }
    }, [wordSeeker, date, message.title]); // Dépendances mises à jour

    const handleCheckClick = () => {
        const newCheckedState = !isChecked; // Bascule l'état
        setIsChecked(newCheckedState);
        const uniqueKey = `tabLineCheck-${wordSeeker}-${date}-${message.title}`; // Création de la clé unique
        localStorage.setItem(uniqueKey, JSON.stringify(newCheckedState)); // Stocke la nouvelle valeur
    };

    const manageMessageContent = (content: string) => {
        let printedContent: string = content;
        if (content.length > 375) {
            printedContent = content.substring(0, 375) + "...";
        }
        return printedContent;
    };

    return (
        <Container isFlex={true}>
            <Container isFlex={true} isWeightFull={false} className="bg-pink-2/25 w-[230px] h-[145px] justify-center border border-black-3/70 border-t-0 border-r-0">
                <Typography variant="body-lg" component="div" className="font-jakarta flex items-center text-black-2">
                    {wordSeeker}
                </Typography>
            </Container>

            <Container isFlex={true} isWeightFull={false} className="bg-yellow-2/25 w-[220px] h-[145px] justify-center border border-black-3/70 border-t-0 border-r-0">
                <Typography variant="body-lg" component="div" className="font-jakarta flex items-center text-black-2">
                    {date}
                </Typography>
            </Container>

            <Link href={`/messages/message?title=${encodeURIComponent(message.title)}`}
            onClick={() => {
                localStorage.setItem('content',message.content)}}>
                <Container isFlex={true} isWeightFull={false} className="bg-blue-3/25 w-[900px] h-[145px] flex-col justify-start border border-black-3/70 border-t-0 border-r-0">
                    <div className="w-full text-center mt-4">
                        <Typography variant="body-lg" component="div" className="font-jakarta text-black-2 font-bold">
                            {message.title}
                        </Typography>
                    </div>

                    <div className="w-full text-left mt-4 mr-60">
                        <Typography variant="body-base" component="div" className="font-jakarta text-black-2">
                            {manageMessageContent(message.content)}
                        </Typography>
                    </div>
                </Container>
            </Link>

            <Container
                isFlex={true}
                isWeightFull={false}
                className="bg-green-6/25 w-[160px] h-[145px] justify-center border border-black-3/70 border-t-0"
                onClick={handleCheckClick}
            >
                {isChecked && (
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="green"
                        className="w-12 h-12 flex flex-col mt-12"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                    </svg>
                )}
            </Container>
        </Container>
    );
};
