import { Container } from "@/ui/components/container/container";
import { Typography } from "@/ui/design-system/typography/typography";
import clsx from 'clsx';

interface Props {
    level: number,
    userIS: number,
    userXP: number
};

export const XPBarView = ({ level = 0, userIS = 0, userXP = 0 }: Props) => {
    // Calcul de la largeur de la barre XP verte
    const greenXPBarWidth = Number(((userXP * 270) / (800 + level * 50)).toFixed(0));

    return (
        <>
            {/* Conteneur flex pour aligner "Niveau 3" et "33 IS" verticalement */}
            <Container isFlex={true} isWeightFull={false} className={clsx("flex", "items-center", "justify-between", "w-[280px]", "mt-4", "ml-12")}>
                <Typography className={clsx("px-0", "font-jakarta", "text-[16px]", "font-bold")}>
                    Niveau {level}
                </Typography>

                <Typography theme="text-purple-4" className={clsx("px-0", "font-jakarta", "text-[16px]", "font-bold", "mr-2")}>
                    {userIS} IS
                </Typography>
            </Container>

            <Container className={clsx('relative')}>
                {/* Conteneur gris en arrière-plan */}
                <Container isFlex={true} isWeightFull={false}
                    className={clsx(
                        "absolute",
                        "z-10",
                        "left-12",
                        "top-0",
                        "flex",
                        "bg-gradient-to-r",
                        "from-gray-400",
                        "to-gray-500",
                        "rounded-full",
                        "w-[270px]",
                        "justify-between",
                        "px-0",
                        "border",
                        "border-gray-800/50",
                        "items-center"
                    )}>
                    <Typography variant="body-base" theme="text-red-2" className={clsx("px-0", "font-jakarta", "text-[16px]", "font-bold")}>
                        {level}
                    </Typography>

                    <Typography variant="body-base" theme="text-red-2" className={clsx("px-0", "font-jakarta", "text-[16px]", "font-bold")}>
                        {level + 1}
                    </Typography>
                </Container>

                {/* Affichage de la barre XP verte si la largeur est supérieure à 5 */}
                {greenXPBarWidth >= 5 && (
                    <Container isFlex={true} isWeightFull={false}
                        style={{ width: `${greenXPBarWidth}px` }}  // Utilisation du style inline pour la largeur
                        className={clsx(
                            "absolute",
                            "z-20",
                            "left-[48px]",
                            "top-0",
                            "flex",
                            "bg-gradient-to-r",
                            "from-green-4/30",
                            "to-green-5/30",
                            "rounded-full",
                            "justify-between",
                            "px-0",
                            "border",
                            "border-gray-800/50",
                            "items-center"
                        )}>
                        <Typography variant="body-base" theme="text-red-2" className={clsx("px-0", "font-jakarta", "text-[16px]", "font-bold")}>
                            {level}
                        </Typography>
                    </Container>
                )}
            </Container>
        </>
    );
}
