import { Container } from "@/ui/components/container/container";
import { Header } from "@/ui/components/header/header";
import { TabFirstLine } from "@/ui/components/messageTab/messageTabFirstLine";
import { TabLine } from "@/ui/components/messageTab/messageTabLine";
import { Seo } from "@/ui/components/seo/seo";
import { Typography } from "@/ui/design-system/typography/typography";


export default function Messages(){
    return (
        <>
            <Seo title="Messages" description="page des messages"/>
            <Header/>
            <Container className="text-center mt-12 ">
                    <Typography variant="h4" component="h1" className=" font-jakarta drop-shadow">
                        Tes messages
                    </Typography>
            </Container>

            <Container isFlex={false} className="mt-10 justify-center ">
                <TabFirstLine/>
                <TabLine
                    wordSeeker="Antoine Dupont"
                    date="28/09/2024"
                    message={{
                        title:"Bonjour",
                        content: "Je viens de me connecter sur VocaXP et je suis très content de l'application. J'aimerai la partager à de grandes startup comme facebook ou twitter ",
                    }}
                />
                <TabLine
                    wordSeeker="Frederic Exitata"
                    date="31/08/2024"
                    message={{
                        title:"Quelle surprise !",
                        content: " Le terme n'est pas issu du substantif allemand moderne der Kobold, qui désigne le plus souvent un lutin, mais d'un mot attesté en moyen haut allemand, soit kóbolt ou kobólt. L'origine est probablement encore plus ancienne. Il s'agirait initialement d'un esprit protecteur de la maison et du foyer. Il serait associé aux divers cultes des morts des traditions païennes. Bon et dévoué pour la famille qui l'accueillait en conservant rituels, mais menaçant pour les rivaux et ennemis de la famille, le kobold est devenu une figure ambivalente après avoir été chassé du rituel des foyers par le rigorisme chrétien. Relégués dans les lieux abandonnés et redevenus par nécessité voleurs, sauvages, agressifs et menaçants, les petits êtres sont devenus selon les diverses traditions paysannes soit des lutins des marais, des prairies, des forêts sauvages, soit des nains voleurs de métaux monétaires et précieux des milieux souterrains, soit des recycleurs infernaux des mondes chtoniens1. Leur présence médiévale tardive est très souvent associée à des endroits méphitiques ou enfumés, à des brouillards inquiétants et démoniaques, à des charniers ou autres lieux de mort, avant que n'intervienne l'embourgeoisement idyllique par des contes des littératures nationales écrites. ",
                    }}
                />

            </Container>

        </>
    );
}