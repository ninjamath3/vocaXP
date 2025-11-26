import { EnglishWord } from "@/types/forms";
import {  SubmitHandler, useForm } from "react-hook-form";
import { UserAccountView } from "./user-account.view";
import { useEffect, useState } from "react";
import { getResultVerifEnglishWordCSV } from "@/api/vocaXP";
import { CsvEnglishWordRow } from "@/types/csv-englishWord";
import { firestoreReadUserDocumentRealTime, firestoreUpdateDocument } from "@/api/firestore";
import { UserDocument } from "@/types/user";
import { getUserUid } from "@/api/firebase";


export let themeInputContainer: "red" | "blue" = "red";

export let CSVLine: CsvEnglishWordRow = {
  Englishword: "",
  traduction: "",
  definition: "",
  IS: 0,
};


export const UserAccountContainer = () => {
  const {
    handleSubmit,
    formState: { errors },
    register,
    setError,
    reset,
  } = useForm<EnglishWord>();

  const [isLoading, setIsLoading] = useState<boolean>(false);

  const [userData, setUserData] = useState<UserDocument | null>(null);

  useEffect(() => {
    const uid = getUserUid();
    const unsubscribe = firestoreReadUserDocumentRealTime(uid, (doc: UserDocument) => {
        setUserData(doc);
    });

    return () => {
        if (typeof unsubscribe === 'function') {
            unsubscribe();
        }
    };
  }, []);
  
  const nextLevel=(level:number,englishWordIS:number,userXP:number)=>{
    if (userXP+englishWordIS*30<800 + level * 50){
      return {
        newUserXP:userXP+englishWordIS*30,
        newLevel:0
      };
    }
    else{
      return {
        newUserXP:(userXP+englishWordIS*30)-(800 + level * 50),
        newLevel:1,
      };
    }
  };
  // Fonction mise à jour des données utilisateur
  const updateUserDataInFirestore = async (nb_IS_arg: number, level:number,userXP:number,foundEnglishWord_arg: string, uid: string) => {
    
    if (!userData) {
      return;
    }
  
    // Correction du champ foundEnglishWords 
    const updatedFoundEnglishWords = Array.isArray(userData.foundEnglishWords)
      ? [...userData.foundEnglishWords, foundEnglishWord_arg] 
      : [foundEnglishWord_arg];  
  
    // Correction du champ nb_IS 
    const updatedNbIS = Number(userData.nb_IS) + Number(nb_IS_arg);
  
    // Calcul du nouvel userXP
    const nextLevelData=nextLevel(level,Number(nb_IS_arg),userXP);
    const updatedUserXP = nextLevelData.newUserXP;
    const updatedLevel=level+nextLevelData.newLevel;
  
    // Suppression du champ erroné foundEnglishwords si présent
    const updateData: Partial<UserDocument> = {
      nb_IS: updatedNbIS, 
      foundEnglishWords: updatedFoundEnglishWords,  
      userXP: updatedUserXP,  
      level:updatedLevel,
    };
  
    // Mise à jour dans Firestore
    const result = await firestoreUpdateDocument("users", uid, updateData);
  
    if (result.data !== true) {
      console.log("Erreur d'actualisation des données :", result.error);
    }
  };

  const verifyEnglishWord = async (foundEnglishWord: string) => {
    if (!userData) {
      return false;
    }
  
    // Utilisation de `includes()` pour vérifier si le mot existe dans le tableau
    if (userData.foundEnglishWords.includes(foundEnglishWord)) {
      return false;
    } else {
      return true;
    }
  };



  // Gestion de la soumission du formulaire
  const onSubmit: SubmitHandler<EnglishWord> = async (formData) => {
    setIsLoading(true);
    let isAlreadyFound:boolean=await verifyEnglishWord(formData.englishWord);
    if (!isAlreadyFound) {
      themeInputContainer = "red";

      CSVLine = {
        Englishword: formData.englishWord,
        traduction: "",
        definition: "",
        IS: 0,
      };

      setError("englishWord", {
        type: "normal",
        message: "Tu ad déjà trouvé cet englishword!",
      });
      setIsLoading(false);

    } 

    else {

      const result = await getResultVerifEnglishWordCSV(formData.englishWord);

      if (!result.found){

        themeInputContainer = "red";

        setError("englishWord", {
          type: "normal",
          message: "Cet englishword n'existe pas!",
        });

        CSVLine = {
          Englishword: formData.englishWord,
          traduction: "",
          definition: "",
          IS: 0,
        };

        setIsLoading(false);
      }

      else{
        themeInputContainer = "blue";

        CSVLine = {
          Englishword: formData.englishWord,
          traduction: result.traduction,
          definition: result.definition,
          IS: result.IS,
        };
        if(!userData){
          return;
        }
        await updateUserDataInFirestore(CSVLine.IS,userData.level,userData.userXP, CSVLine.Englishword, userData.uid);

        setError("englishWord", {
          type: "normal",
          message: "Bravo! Tu as trouvé un englishword!",
        });
        setIsLoading(false);
      }
    setIsLoading(false);
    }
      
  };

  if (!userData){
    return;
  }
  
  else{
    return (
      <UserAccountView form={{errors,register,handleSubmit,onSubmit,isLoading,}} userData={userData}/>
    );
  }
};
