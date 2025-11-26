import { Typography } from "@/ui/design-system/typography/typography";
import { Container } from "../container/container";
import Link from "next/link";

interface Props {
    type: "Leçons" | "Exercices" | "Audios" | "Extraits",
    listDocument: {
        title: string,
        price: number,
        content?:{
            subtitle?:string,
            paragraph?:string,
            example?:string,
            credit?:string,
            exercice?:string,
            correction?:string,
        }[],
        reference:string,
        isGray:boolean,
        src?:string,
    }[],
}

export const ShopTypeArticle = ({ type = "Leçons", listDocument}: Props) => {


    let colorStyle: string = "text-blue";

    switch (type) {
        case "Audios":
            colorStyle = "text-red";
            break;

        case "Exercices":
            colorStyle = "text-green";
            break;

        case "Extraits":
            colorStyle = "text-orange";
            break;

        case "Leçons":
            colorStyle = "text-blue";
            break;
    }

    return (
        <>
                <Container isFlex={true} className="justify-center mt-16">
                    <div>
                        <Typography variant="h5" theme={colorStyle} className="font-jakarta">
                            {type}
                        </Typography>
                    </div>
                    <div className="ml-4 mt-1">
                        <Typography variant="body-lg" theme={colorStyle} className="font-jakarta">
                            ({listDocument.length} disponibles)
                        </Typography>
                    </div>
                </Container>

                <Container isWeightFull={false} className=" ml-56 mr-56 py-24 border-black-2 border-b-[1px]">
                    <div className="grid grid-cols-3 gap-4">
                        {listDocument.map((document, index) => {
                            let content;

                            switch (index % 3) {
                                case 0:
                                    content = (
                                        <div className="justify-self-start ml-10">
                                            <Link href={`/compte/shop-document?title=${encodeURIComponent(listDocument[index].title)}&type=${encodeURIComponent(type)}&price=${encodeURIComponent(listDocument[index].price)}`}
                                            onClick={() => {
                                                localStorage.setItem('content', JSON.stringify(listDocument[index].content))
                                                localStorage.setItem('reference', listDocument[index].reference)
                                                {listDocument[index].src &&(localStorage.setItem('source', listDocument[index].src))}
                                            }}>
                                                
                                                <Typography variant="body-sm" theme={listDocument[index].isGray ? "text-gray-600" : colorStyle} className="font-jakarta">
                                                    {document.title} - <span className="text-purple-3 font-bold">{document.price} Is</span>
                                                </Typography>

                                            </Link>
                                        </div>
                                    );
                                    break;
                                case 1:
                                    content = (
                                        <div className="justify-self-center ml-10">
                                            <Link href={`/compte/shop-document?title=${encodeURIComponent(listDocument[index].title)}&type=${encodeURIComponent(type)}&price=${encodeURIComponent(listDocument[index].price)}`}
                                            onClick={() => {
                                                localStorage.setItem('content', JSON.stringify(listDocument[index].content))
                                                localStorage.setItem('reference', listDocument[index].reference)
                                                {listDocument[index].src &&(localStorage.setItem('source', listDocument[index].src))}
                                            }}>
                                            <Typography variant="body-sm" theme={listDocument[index].isGray ? "text-gray-600" : colorStyle} className="font-jakarta">
                                                {document.title} - <span className="text-purple-3 font-bold">{document.price} Is</span>
                                            </Typography>
                                            </Link>
                                        </div>
                                    );
                                    break;
                                case 2:
                                    content = (
                                        <div className="justify-self-end ml-10">
                                            <Link href={`/compte/shop-document?title=${encodeURIComponent(listDocument[index].title)}&type=${encodeURIComponent(type)}&price=${encodeURIComponent(listDocument[index].price)}`}
                                            onClick={() => {
                                                localStorage.setItem('content', JSON.stringify(listDocument[index].content))
                                                localStorage.setItem('reference', listDocument[index].reference)
                                                {listDocument[index].src &&(localStorage.setItem('source', listDocument[index].src))}
                                            }}>
                                            <Typography variant="body-sm" theme={listDocument[index].isGray ? "text-gray-600" : colorStyle} className="font-jakarta">
                                                {document.title} - <span className="text-purple-3 font-bold">{document.price} Is</span>
                                            </Typography>
                                            </Link>

                                        </div>
                                    );
                                    break;
                                default:
                                    content = (
                                        <div className="justify-self-center ml-10">
                                            <Typography variant="body-sm" theme={colorStyle} className="font-jakarta">
                                                {document.title} - <span className="text-purple-3 font-bold">{document.price} Is</span> erreur !
                                            </Typography>
                                        </div>
                                    );
                            }

                            return (
                                <div key={index} className="mt-4">
                                    {content}
                                </div>
                            );
                        })}
                    </div>
                </Container>

        </>
    );
};
