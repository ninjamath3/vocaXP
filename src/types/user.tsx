import { Timestamp } from "firebase/firestore";

export interface UserInterface{
    uid:string;
    email:string|null;
    userDocument?:UserDocument;
}

export interface UserDocument{
    email:string;
    foundEnglishWords:string[];
    foundDocuments:string[];
    nb_IS:number;
    level:number;
    uid:string;
    username:string;
    userXP:number;
}