import {doc,updateDoc,setDoc,getDoc,onSnapshot} from "firebase/firestore";
import {db} from "@/config/firebase-config";
import { FirebaseError } from "firebase/app";
import { UserDocument } from "@/types/user";

export const firestoreCreateDocument = async (collectionName:string,documentID:string,data:object)=>{
    try{
        const documentRef=doc(db,collectionName,documentID);
        await setDoc(documentRef,data);
        return {data: true};
    } 
    
    catch(error){

        const firebaseError=error as FirebaseError;

        return{error:{
            code:firebaseError.code,
            message:firebaseError.message
        }};
    }
}

export const firestoreUpdateDocument = async (collectionName:string,documentID:string,data:object)=>{
    try{
        const documentRef=doc(db,collectionName,documentID);
        await updateDoc(documentRef,data);
        return {data: true};
    } 
    
    catch(error){

        const firebaseError=error as FirebaseError;

        return{error:{
            code:firebaseError.code,
            message:firebaseError.message
        }};
    }
}


export const firestoreReadUserDocument = async (userID: string) => {
  if (userID){
    try {
      const documentRef = doc(db, "users", userID);
      const docSnapshot = await getDoc(documentRef);
  
      if (docSnapshot.exists()) {
        const userData = docSnapshot.data();
        console.log("User data: ", userData);
        return userData;
      } else {
        console.log("No such document!");
        return null;
      }
    } 
    
    catch (error) {
      const firebaseError = error as FirebaseError;
      console.error("Error reading document: ", firebaseError);
      return {
        error: {
          code: firebaseError.code,
          message: firebaseError.message,
        },
      };
    };
  }
  else{
    console.warn("userID est vide",userID)
  };
    
};


  
  export const firestoreReadUserDocumentRealTime = (uid: string, callback: (data: UserDocument) => void) => {
    if (uid){
      const userDocRef = doc(db, "users", uid);
  
      const unsubscribe = onSnapshot(userDocRef, (docSnapshot) => {
          if (docSnapshot.exists()) {
              callback(docSnapshot.data() as UserDocument);
          }
      });
  
      return unsubscribe; 
    }else{
    console.warn("userID est vide",uid)
  };

  }