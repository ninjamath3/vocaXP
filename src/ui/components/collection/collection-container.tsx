import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { Typography } from "@/ui/design-system/typography/typography";
import { Container } from "../container/container";
import Link from "next/link";
import { firestoreReadUserDocument } from "@/api/firestore";

interface Props {
    userEnglishWord: string[] | null;
    uid: string | null;
}

export const CollectionContainer = ({ userEnglishWord, uid }: Props) => {
    const [filteredWords, setFilteredWords] = useState<{ [key: string]: string[] }>({});
    const [loadingWords, setLoadingWords] = useState<boolean>(true);
    const [localUid, setLocalUid] = useState<string | null>(uid); // Utilisation d'un état pour l'UID local
    const router = useRouter();
    const letters: string[] = [
        "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"
    ];

    const getLocalWords = (letter: string): string[] | null => {
        const storedUid = localUid || localStorage.getItem("savedUid"); // Récupère l'UID du localStorage si l'uid est perdu
        if (!storedUid) return null;
        const localWords = localStorage.getItem(`words-${letter}-${storedUid}`);
        return localWords ? JSON.parse(localWords) : null;
    };

    const setLocalWords = (letter: string, words: string[]) => {
        const storedUid = localUid || localStorage.getItem("savedUid");
        if (storedUid) {
            localStorage.setItem(`words-${letter}-${storedUid}`, JSON.stringify(words));
        }
    };

    const clearLocalWords = () => {
        const storedUid = localUid || localStorage.getItem("savedUid");
        if (storedUid) {
            letters.forEach(letter => localStorage.removeItem(`words-${letter}-${storedUid}`));
        }
    };

    const verifyUserEnglishWord = async (letter: string): Promise<string[]> => {
        const cachedWords = getLocalWords(letter);

        if (cachedWords) {
            return cachedWords; // Utilise les données locales si disponibles
        }

        // Récupère les mots de Firestore si userEnglishWord est non null
        if (userEnglishWord) {
            const filtered = userEnglishWord
                .filter((word) => word.charAt(0).toLowerCase() === letter.toLowerCase())
                .sort((a, b) => a.localeCompare(b));
            setLocalWords(letter, filtered); // Mise à jour du localStorage après chaque requête Firestore
            return filtered;
        } else if (localUid) {
            const result = await firestoreReadUserDocument(localUid);
            if (result && result.foundEnglishWords) {
                const listEnglishwords: string[] = result.foundEnglishWords;
                const filtered = listEnglishwords
                    .filter((word) => word.charAt(0).toLowerCase() === letter.toLowerCase())
                    .sort((a, b) => a.localeCompare(b));
                setLocalWords(letter, filtered); // Mise à jour du localStorage après chaque requête Firestore
                return filtered;
            }
        }
        return [];
    };

    const refreshWords = async () => {
        setLoadingWords(true); // Active le chargement pendant la récupération des mots
        const newFilteredWords: { [key: string]: string[] } = {};
        for (const letter of letters) {
            const words = await verifyUserEnglishWord(letter);
            newFilteredWords[letter] = words;
        }
        setFilteredWords(newFilteredWords);
        setLoadingWords(false); // Désactive le chargement une fois terminé
    };

    useEffect(() => {
        const loadWordsFromLocalStorage = () => {
            const newFilteredWords: { [key: string]: string[] } = {};
            let hasCachedData = false;
            for (const letter of letters) {
                const cachedWords = getLocalWords(letter);
                if (cachedWords) {
                    newFilteredWords[letter] = cachedWords;
                    hasCachedData = true;
                } else {
                    newFilteredWords[letter] = [];
                }
            }
            setFilteredWords(newFilteredWords);
            return hasCachedData;
        };

        const handleVisibilityChange = () => {
            if (document.visibilityState === "visible") {
                refreshWords();  // Rafraîchit les mots lorsque l'utilisateur revient sur la page
            }
        };

        const handleRouteChange = (url: string) => {
            if (url === "/compte/collection") {
                refreshWords();
            }
        };

        document.addEventListener("visibilitychange", handleVisibilityChange);
        router.events.on("routeChangeComplete", handleRouteChange);

        // Sauvegarde l'UID dans le localStorage si présent et mis à jour
        if (uid) {
            localStorage.setItem("savedUid", uid);
            setLocalUid(uid); // Met à jour l'état localUid
        } else {
            const savedUid = localStorage.getItem("savedUid");
            if (savedUid) {
                setLocalUid(savedUid); // Récupère l'UID du localStorage si perdu
            }
        }

        if (!loadWordsFromLocalStorage()) {
            refreshWords();  // Si aucune donnée locale, récupère les mots depuis Firestore
        } else {
            setLoadingWords(false); // Si des données locales existent, on arrête le chargement
        }

        return () => {
            document.removeEventListener("visibilitychange", handleVisibilityChange);
            router.events.off("routeChangeComplete", handleRouteChange);
            clearLocalWords(); // Efface les mots spécifiques à la page de collection
        };
    }, [userEnglishWord, uid, localUid, router]);

    return (
        <Container isWeightFull={false} className="ml-56 mr-56 py-24">
            {loadingWords ? (
                <div>Chargement des EnglishWords...</div>
            ) : (
                letters.map((letter, index_letter) => (
                    <div key={index_letter} className="mb-8">
                        <Container isFlex={true} isWeightFull={false} className="justify-center">
                            <Typography variant="h4" className="font-bold font-roboto">
                                {letter}
                            </Typography>
                        </Container>

                        <div className={`grid grid-cols-3 gap-4 p-6 ${letter !== 'Z' ? 'border-black-2 border-b-[1px]' : ''}`}>
                            {(filteredWords[letter] || []).map((englishword, index_englishword) => {
                                let content;
                                switch (index_englishword % 3) {
                                    case 0:
                                        content = (
                                            <Container isWeightFull={false} className="w-28 justify-self-start ml-28">
                                                <Link href={`/compte/collection-letter?englishword=${encodeURIComponent(englishword)}`}>
                                                    <Typography variant="body-sm" className="font-jakarta">
                                                        {englishword}
                                                    </Typography>
                                                </Link>
                                            </Container>
                                        );
                                        break;

                                    case 1:
                                        content = (
                                            <Container isWeightFull={false} className="w-28 justify-self-center ml-28">
                                                <Link href={`/compte/collection-letter?englishword=${encodeURIComponent(englishword)}`}>
                                                    <Typography variant="body-sm" className="font-jakarta">
                                                        {englishword}
                                                    </Typography>
                                                </Link>
                                            </Container>
                                        );
                                        break;

                                    case 2:
                                        content = (
                                            <Container isWeightFull={false} className="w-28 justify-self-end ml-28">
                                                <Link href={`/compte/collection-letter?englishword=${encodeURIComponent(englishword)}`}>
                                                    <Typography variant="body-sm" className="font-jakarta">
                                                        {englishword}
                                                    </Typography>
                                                </Link>
                                            </Container>
                                        );
                                        break;

                                    default:
                                        content = (
                                            <div className="justify-self-center ml-10">
                                                <Typography variant="body-sm" className="font-jakarta">
                                                    défaut
                                                </Typography>
                                            </div>
                                        );
                                        break;
                                }

                                return (
                                    <div key={`${index_letter}-${index_englishword}`} className="mt-4">
                                        {content}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                ))
            )}
        </Container>
    );
};
