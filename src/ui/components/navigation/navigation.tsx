import { Typography } from "@/ui/design-system/typography/typography";
import { Container } from "../container/container";
import { ActiveLink } from "./active-link";
import Link from "next/link";

interface Props {}

export const Navigation=({}:Props)=>{

    return (
        <div>
            <Container isFlex ={true} className="items-center justify-between py-5 gap-3 ">
                <div className="flex items-center justify-between gap-2.5">
                    <Typography variant="h5" component="div" className="flex items-center gap-12 text-white font-roboto">
                        <span>VocaXP</span>
                        <Link href="/">Anglais</Link>
                    </Typography>
                </div>

                <div>
                    <Typography variant="caption2" component="div" className="flex items-center gap-6  text-white font-roboto">
                        <ActiveLink href="/presentation"> <span className="hover:bg-gray-500/15 px-3 py-2 rounded-full">Présentation</span></ActiveLink>
                        <ActiveLink href="/messages"><span className="hover:bg-gray-500/15 px-3 py-2 rounded-full">Messages</span></ActiveLink>
                        <ActiveLink href="/compte"><span className="hover:bg-gray-500/15 px-3 py-2 rounded-full">Mon compte</span></ActiveLink>
                        <ActiveLink href="/don"><span className="hover:bg-gray-500/15 px-3 py-2 rounded-full">Faire un don au développeur</span></ActiveLink>
                        <ActiveLink href="/contact"><span className="hover:bg-gray-500/15 px-3 py-2 rounded-full">Contact</span></ActiveLink>
                    </Typography>
                </div>
            </Container>
        </div>
    );

};