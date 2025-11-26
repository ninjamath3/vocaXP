import { createUserWithEmailAndPassword,signInWithEmailAndPassword,signOut,sendPasswordResetEmail } from "firebase/auth";
import { auth } from "@/config/firebase-config";
import { FirebaseError } from "firebase/app";

export const firebaseCreateUser = async (email:string, password:string)=>{
    try{
        const userCredential =await createUserWithEmailAndPassword(auth,email,password)
        return {data: userCredential.user}
    } 
    
    catch(error){

        const firebaseError=error as FirebaseError

        return{error:{
            code:firebaseError.code,
            message:firebaseError.message
        }};
    }
};

export const firebaseSignInUser = async (email:string, password:string)=>{
    try{
        const userCredential =await signInWithEmailAndPassword(auth,email,password)
        return {data: userCredential.user}
    } 
    
    catch(error){

        const firebaseError=error as FirebaseError

        return{error:{
            code:firebaseError.code,
            message:firebaseError.message
        }};
    }
};

export const firebaseLogOutUser = async ()=>{
    try{
        await signOut(auth)
        return {data: true};
    } 
    
    catch(error){

        const firebaseError=error as FirebaseError

        return{error:{
            code:firebaseError.code,
            message:firebaseError.message
        }};
    }
};

export const firebaseSendEmailToResetPassword = async (email:string)=>{
    try{
        await sendPasswordResetEmail(auth,email)
        return {data: true}
    } 
    
    catch(error){

        const firebaseError=error as FirebaseError

        return{error:{
            code:firebaseError.code,
            message:firebaseError.message
        }};
    }
};

export const getUserUid= () => {
    const user = auth.currentUser;
    if (user) {
        return user.uid; 
      } 
      
    else {
        console.log("impossible de retourner l'id de l'utilisateur")
        return ''; 
      }

}