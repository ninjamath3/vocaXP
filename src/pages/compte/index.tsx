import { Header } from "@/ui/components/header/header";
import { Typography } from "@/ui/design-system/typography/typography";
import { Container } from "@/ui/components/container/container";
import { Button } from "@/ui/design-system/button/button";
import { Seo } from "@/ui/components/seo/seo";
import Link from "next/link";

import { useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from "@/config/firebase-config";
import { UserAccountContainer } from "@/ui/modules/user-profile/user-account/user-account.container";

export default function Compte() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setIsAuthenticated(true);  // utilisateur connecté
      } else {
        setIsAuthenticated(false); // utilisateur non connecté
      }
    });

    // Nettoyage de l'observateur d'état
    return () => unsubscribe();
  }, []);

  if (isAuthenticated === null) {
    return <p>Chargement...</p>;  // Pendant la vérification
  }

  return (
    <>
      {isAuthenticated 
      
    //L'utilisateur est  connecté 

      ? (
        <>
          <Seo title="Connexion sur VocaXP" description="page de connexion"/>

          <Header/>
          <UserAccountContainer/>

        </>
      ) 
      
      
    //L'utilisateur n'est pas connecté 
      
      : (
        <>
            <Seo title="VocaXP mon compte" description="page de compte"/>

            <Header/>
            <Container className="text-center mt-12">
                <div>
                    <Typography variant="h4" component="h1" className=" font-jakarta drop-shadow">
                        Capture des mots, augmente ton niveau !
                    </Typography>
                </div>
            </Container>

            <Container className="flex justify-between mt-32">
                <div  className="flex-1 flex justify-start">
                <Container>
                        <Typography variant="body-lg" component="div" theme="text-black-2" className="flex font-roboto font-bold ">Deviens maître du Vocabulary:</Typography>
                        <Typography variant="body-lg" component="div" theme="text-orange-1" className="flex font-roboto ml-8">Trouve des Englishwords</Typography>
                        <Typography variant="body-lg" component="div" theme="text-red-1" className="flex font-roboto ml-8">Révèle leurs pouvoirs cachés</Typography>
                        <Typography variant="body-lg" component="div" theme="text-blue-1" className="flex font-roboto ml-8">Défis d'autres joueurs</Typography>
                        <Typography variant="body-lg" component="div" theme="text-green-1" className="flex font-roboto ml-8">Forme ta propre escouade</Typography>                        
                </Container>
                </div>

                <div className="flex-1 flex justify-center"> 
                <Container className="flex flex-col items-center gap-4 mt-2">
                    <Button baseUrl="/connexion/inscription" size="medium" theme="blue-2" className="font-roboto h-16 w-36"> Inscription </Button>                    
                    <Button baseUrl="/connexion" size="medium" theme="green-2" className="font-roboto h-16 w-36"> Connexion </Button>
                    <Link href="/connexion/recuperer-mot-de-passe">Mot de passe perdu</Link>
                </Container>
                </div>

                <div className="flex-1 flex justify-end">
                <Container>
                        <Typography variant="body-lg" component="div" theme="text-black-2" className="flex font-roboto font-bold  ml-24 mt-4">Boost ton anglais:</Typography>
                        <Typography variant="body-lg" component="div" theme="text-blue" className="flex font-roboto ml-32">Des leçons de grammaire</Typography>
                        <Typography variant="body-lg" component="div" theme="text-green" className="flex font-robot ml-32">Des exercices corrigés</Typography>
                        <Typography variant="body-lg" component="div" theme="text-orange" className="flex font-roboto  ml-32">Des extraits littéraires</Typography>
                        <Typography variant="body-lg" component="div" theme="text-red" className="flex font-roboto ml-32">Des audios</Typography>                        
                </Container>
        
                </div>
            </Container>


            <Container className="text-center mt-32">
                <div>
                    <Typography variant="h4" theme="text-black-2" component="h3" className="font-jakarta drop-shadow">
                        Que la chasse commence !
                    </Typography>
                </div>
            </Container>
        </>
      )}
    </>
  );
}

