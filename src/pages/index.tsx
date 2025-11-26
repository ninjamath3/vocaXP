import { Container } from "@/ui/components/container/container";
import { Header } from "@/ui/components/header/header";
import {Seo} from "@/ui/components/seo/seo"



export default function Home() {
  return (
      <>
        <Seo title="VocaXP" description="page d'accueil"/>

        <Header/>

        <Container  className="justify-center">

          <h3 className="mt-10 font-bold ">Niveau code à faire et futur proche</h3>
          <div className="flex"> Soigner l'esthétique de la page de présentation</div>
          <div className="flex">Créer un système de signalement des englishwords</div>
          <div className="flex"> Se mettre d'accord sur une uniformité des marges </div>
          <div className="flex"> Faire une page entrainement ou figurent tous les documents </div>
          <div className="flex"> <span className="text-red">en Novembre : </span> Reessayer de faire le back de la page Contact </div>
          <div className="flex"> Mettre des cadenas sur les documents bloqués par XP dans le shop</div>
          <div className="flex"> Gerer mieux l'animation des IS </div>

          <h3 className="mt-10 font-bold">Suite de projet et futur éloigné</h3>
          <div> Creer un systeme de messageerie pour permettre aux users de s'envoyer des msg entre eux ? Creer une communauté ? </div>
          <div> Faire l'affichage des message par ordre chronologique inverse</div>
          <div className="flex"> Remplir le shop de vrais documents et réfléchir à des prix convenables</div>
          <div className="flex"> Rendre l'appli plus joli (animation,esthétique,image,lore)</div>
          <div className="flex"> Creer un Lore ?</div>
          <div className="flex"> technique pour les pouvoirs : un nouveau csv ? </div>
          <div className="flex"> Réflechir aux pouvoirs des englishwords et aussi à différent type de pouvoirs (+gameplay, +esthétique, +Lore,+trol,positif ou négatif ?)</div>
          <div className="flex"> Ajout des vidéos ? ajout de description d'images ?</div>
          <div className="flex"> Des evenements pourront-ils être prévus ? (un intervenant fait une conférence ou bien event de Noel)</div>
          <div className="flex"> Des missions, des chasses aux EnglishWords pour une récompense bonus ? </div>
          <div className="flex"> Partie PVP ? Entrainement des Englishwords ? </div>
          <div className="flex"> Augmentation des EnglishWords lors des maj ? aspect mémoire du site ? </div>
          <div className="flex"> Marketting/ communication</div>
          <div className="flex"> Page de don et sécurité/ ouverture d'un nouveau compte bancaire dédié ? </div>
          <div className="flex"> Ecriture d'un réglement lors de l'inscription</div>
          <div className="flex"> Changement complet de tous les comptes pour passer à un compte pro VocaXP (CB compris sur firebase) </div>
          <div className="flex"> Déploiement/ nom de domaine / version alpha de test</div>
          <div className="flex"> Se renseigner sur les droits (bdd Linguee pour les def et exploitation de vrais articles pour les extraits et de vrais audios ? )</div>
          <div className="flex"> Sons de l'appli ? </div>
          <div className="flex"> Gestion du budget pour les requetes des fonctions back et bloquage de l'appli pour compenser avec les dons</div>
          <div className="flex"> Event mois caritatif ? </div>
          <div className="flex"> Clin d'oeil sealusion ? </div>
          <div className="flex"> Les documents peuvent-ils avoir un fond faux (lié au Lore ? ) exemple : un article de journal de la presse VocaXP</div>
          <div className="flex"> Gestion planning quand le projet sera plus concret </div>
          <div className="flex"> Public cible ?  </div>
          <div className="flex"> Ouverture à d'autre langues (espagnol par exemple) ? </div>

        </Container>

      </>
  );
}
