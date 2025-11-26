import { Container } from "@/ui/components/container/container";
import { Header } from "@/ui/components/header/header";
import { Seo } from "@/ui/components/seo/seo";
import { Typography } from "@/ui/design-system/typography/typography";
import Link from "next/link";
import { useRouter } from 'next/router';
import { useEffect, useState } from "react";



export default function Message(){
    const router = useRouter();
    const { title} = router.query;
    
    const [content, setContent] = useState<string>('');

    useEffect(() => {
    const storedContent = localStorage.getItem('content');
        if (storedContent) {
            setContent(storedContent);
        }
    }, []);

    return (
        <>        
            <Seo title="VocaXP message" description="page permettant de visualiser un message"/>
            <Header/>

            <Link href="/messages">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" className="mt-4 ml-4">
                    <path fill="none" d="M0 0h24v24H0z"/>
                    <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>
                </svg>
            </Link>

            <Container className="text-center mt-8">
                <Typography variant="h3" component="h1" className=" font-jakarta drop-shadow font-bold">
                    {title}
                </Typography>
            </Container>

            <Container className="mt-12">
                <Typography variant="body-base" component="div" className=" font-jakarta drop-shadow">
                    {content}
                </Typography>
            </Container>
        </>
    );
}