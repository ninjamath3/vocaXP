import { Container } from "@/ui/components/container/container";
import { Header } from "@/ui/components/header/header";
import { Seo } from "@/ui/components/seo/seo";
import { Typography } from "@/ui/design-system/typography/typography";

export default function Presentation(){
    return (
        <>
            <Seo title="VocaXP Presentation" description="page de présentation"/>

            <Header/>
            <Container isWeightFull={false}  className="text-center mt-12 ">
                <div>
                    <Typography variant="h4" component="h1" className=" font-jakarta drop-shadow">
                        Avec VocaXP, enrichis ton vocabulaire 
                    </Typography>
                    <Typography variant="h4" component="h1" className=" font-jakarta drop-shadow">
                        et gagne en expérience ! 
                    </Typography>
                </div>
            </Container>

            <Container isWeightFull={false}  className="text-justify mt-10 ml-8">
                <Typography variant="body-base" component="h5" className=" font-jakarta font-semibold mr-12">
                    Fini les applications qui te mâchent le travail : ici, c'est toi qui pars à la chasse aux mots ! Que tu sois débutant ou avancé, explore, enquête et capture tous les Englishwords que tu rencontres. Que ce soit dans la presse, ta série préférée ou tes livres, les Englishwords t’attendent !
                </Typography>
                <Typography variant="body-base" component="h5" className=" font-jakarta  font-semibold mt-8 mr-12">
                Apprends en t’amusant : échange l’énergie des Englishwords contre des ressources pour progresser. Révèle leurs pouvoirs cachés, forme ton escouade et défie les autres wordseekers !                
                </Typography>
            </Container>


            <Container isWeightFull={false}  className="text-justify mt-12 ml-4">
                <Typography variant="h5" component="h3" className=" font-jakarta  font-bold">
                Conseils pour les débutants
                </Typography>
            </Container>

            <Container isWeightFull={false}  className="text-justify mt-4  ml-8 ">
                <Typography variant="body-base" component="p" className=" font-jakarta mr-12">
                Au début, il peut être difficile de trouver la motivation d’apprendre une nouvelle langue. Les personnes n’ayant jamais appris l’anglais peuvent être rapidement en manque d’inspiration d’Englishwords, surtout au début. Cependant, souviens-toi que la langue française est riche en mots provenant de l’anglais. Ceux-ci peuvent te permettre de débloquer ton premier document qui te permettra de débloquer le second, puis le troisième...                </Typography>
            </Container>

            <Container isWeightFull={false}  className="text-justify mt-12 ml-4 ">
                <Typography variant="h5" component="h3" className=" font-jakarta font-bold">
                Principe
                </Typography>
            </Container>


            <Container isWeightFull={false} className="text-justify mt-4  ml-8">
                <Typography variant="body-base" component="p" className=" font-jakarta mr-12">
                Les Englishwords libèrent des <span className="text-purple-4 italic">Ideashards (IS)</span> durant leurs captures et suivant leurs raretés. Ces <span className="text-purple-4 italic">Ideashards </span>te permettent de débloquer plusieurs types de ressources pour pouvoir trouver d’autres Englishwords ou bien gagner en expérience :                
                </Typography>

                <ul>
                    <li className="text-blue font-jakarta before:content-['•'] ml-8 text-[19px]"> Des leçons </li>
                    <li className="text-green font-jakarta before:content-['•'] ml-8 text-[19px]"> Des exercices corrigés </li>
                    <li className="text-orange font-jakarta before:content-['•'] ml-8 text-[19px]"> Des extraits littéraires </li>
                    <li className="text-red font-jakarta before:content-['•'] ml-8 text-[19px]"> Des audios</li>
                </ul>
            </Container>

            <Container isWeightFull={false}  className="text-justify mt-4  ml-8">
                <Typography variant="body-base" component="p" className=" font-jakarta mr-12">
                Ces documents sont disponibles dans le  <span className="text-purple-5 italic">shop</span>. Certains articles peuvent demander un nombre différent d’Ideashard ou être en rupture de stock. Ils sont régulièrement mis à jour.
                </Typography>
            </Container>

            <Container isWeightFull={false}  className="text-justify mt-4  ml-8">
                <Typography variant="body-base" component="p" className=" font-jakarta mr-12">
                De plus, certains Englishwords sont… magiques. Ils peuvent exercer leurs pouvoirs, bénéfiques comme néfastes, à tout moment! Personne ne sait quels sont leurs pouvoirs ni qui ils sont vraiment. Ils existent … c’est tout.                
                </Typography>
            </Container>

            
            <Container isWeightFull={false}  className="text-justify mt-12 ml-4">
                <Typography variant="h5" component="h3" className=" font-jakarta font-bold">
                Un lieu de rencontres
                </Typography>
            </Container>


            <Container isWeightFull={false}  className="text-justify mt-4  ml-8">
                <Typography variant="body-base" component="p" className=" font-jakarta mr-12">
                Dans VocaXP, tu es libre de rencontrer d’autres wordseekers si tu en as envie. Tu peux décider de mener ta propre aventure solo ou bien de créer un énorme groupe de recherches et d’entraides.  Grâce aux <span className="text-yellow italic">Englishquests</span>, tu peux également proposer à tes anciens adversaires de rejoindre ton escouade !                
                </Typography>
            </Container>

            <Container isWeightFull={false}  className="text-justify mt-4  ml-8">
                <Typography variant="body-base" component="p" className=" font-jakarta mr-12">
                Les <span className="text-yellow italic">Englishquests</span> sont des défis opposant les wordseekers. Ils permettent de mettre en pratique les notions apprises, de mettre en avant tes Englishwords et de découvrir ceux des autres. Cela garantit une rapide prise d’expérience !                 
                </Typography>
            </Container>

            <Container isWeightFull={false} className="text-justify mt-12 ml-4 ">
                <Typography variant="h5" component="h3" className=" font-jakarta font-bold">
                Une collection dynamique                
                </Typography>
            </Container>

            <Container isWeightFull={false}  className="text-justify mt-4 ml-8">
                <Typography variant="body-base" component="p" className=" font-jakarta mr-12">
                Afin d’organiser tes recherches, il est possible de consulter facilement les Englishwords déjà trouvés. Pour cela, rien de plus simple ! Il suffit d’accéder à ta collection privée. Les Englishwords y sont rangés par ordre alphabétique et une recherche rapide est prévue. Tu retrouveras alors la traduction, la définition et les informations utiles de tous tes Englishwords.                
                </Typography>
            </Container>

            <Container isWeightFull={false}  className="text-justify mt-12 ml-4">
                <Typography variant="h5" component="h3" className=" font-jakarta font-bold">
                Un univers en développement                
                </Typography>
            </Container>

            
            <Container isWeightFull={false}  className="text-justify mt-4 mr-12 ml-8">
                <Typography variant="body-base" component="p" className=" font-jakarta mr-12">
                VocaXP est un monde nouveau rempli d’imagination, de création et d’évenements en tout genre! Il a pour vocation de rassembler mais aussi d’aider autour d’une thématique commune : l’apprentissage de l’anglais.  Le développeur se tient donc à la disposition de tout wordseeker pour améliorer l’application. Tout feedback est le bienvenu !                
                </Typography>
            </Container>

            <Container isWeightFull={false}  className="text-center mt-16 mb-16 ">
                <Typography variant="h4" component="h1" className=" font-jakarta drop-shadow">
                Deviens toi aussi un wordmaster !
                </Typography>
            </Container>
        </>
    );
}