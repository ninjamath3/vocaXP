import { firestoreUpdateDocument } from "@/api/firestore";
import { UserDocument } from "@/types/user";
import { Button } from "@/ui/design-system/button/button";

interface Props {
    price: number;
    userData: UserDocument;
    onBuyClick: () => void;
    reference:string  
}

export const BuyButton = ({ price = 1, userData, onBuyClick,reference}: Props) => {
    let variantStyle: "abled" | "disabled";

    const verifyIS = () => {
        if (userData) {
            return userData.nb_IS >= price;
        }
        return false;
    };

    const handleBuyAction = async () => {
        if (userData) {
            if (verifyIS()) {

                const updatedFoundDocuments = Array.isArray(userData.foundDocuments)
                    ? [...userData.foundDocuments, reference] 
                    : [reference];  

                const result = await firestoreUpdateDocument("users", userData.uid,
                  { nb_IS: userData.nb_IS - price , 
                    foundDocuments:updatedFoundDocuments});

                if (result.data !== true) {
                    console.log("Erreur d'actualisation des données :", result.error);
                } else {
                    onBuyClick(); 
                }
            }
        } else {
            console.log("userData est vide");
        }
    };

    variantStyle = verifyIS() ? "abled" : "disabled";

    return (
        <div>
            <Button action={handleBuyAction} theme="purple" size="medium" className="p-0.5" type="submit" variant={variantStyle} disabled={!verifyIS()}>
                Acheter ({price} IS)
            </Button>
        </div>
    );
};
