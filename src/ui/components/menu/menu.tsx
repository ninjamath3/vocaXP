import { useState, useEffect, useRef } from "react";
import clsx from "clsx";
import Link from "next/link";
import { Container } from "../container/container";
import { Typography } from "@/ui/design-system/typography/typography";

export default function Menu() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleClickOutside = (event: MouseEvent) => {
    if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="relative inline-block">
      {/* Bouton icône pour ouvrir le menu déroulant */}
      <button onClick={toggleMenu} className="focus:outline-none">
        <svg
          className="h-8 w-8 text-black"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 6h16M4 12h16m-7 6h7"
          />
        </svg>
      </button>

      {/* Menu déroulant à côté de l'icône */}
      <div
        ref={menuRef}
        className={clsx(
          "absolute top-0 left-12 w-80 bg-white/50 text-black rounded-lg shadow-lg",
          isOpen ? "block" : "hidden"
        )}
      >
        <Link href="/compte/collection" className="block px-4 py-2 hover:bg-gray-200 rounded-t-lg mt-2">
            <Container className="hover:bg-gray-500/50 px-3 py-2 border-b border-black-3/20 ">
                <Typography variant="body-base" className="font-jakarta text-center text-black-3">
                    Collection
                </Typography>
                <Typography variant="body-sm" className="font-jakarta text-center italic text-black-3/75">
                    Voir tous tes englishwords capturés
                </Typography>
            </Container>  
        </Link>

        <Link href="/compte/shop" className="block px-4 py-2 hover:bg-gray-200 rounded-t-lg mt-1">
            <Container className="hover:bg-gray-500/50 px-3 py-2 border-b border-black-3/20">
                <Typography variant="body-base" className="font-jakarta text-center text-black-3">
                    Shop
                </Typography>
                <Typography variant="body-sm" className="font-jakarta text-center italic text-black-3/75">
                    Aller au shop
                </Typography>
            </Container>  
        </Link>

        <Link href="/compte/entrainement" className="block px-4 py-2 hover:bg-gray-200 rounded-t-lg mt-1">
            <Container className="hover:bg-gray-500/50 px-3 py-2 border-b border-black-3/20">
                <Typography variant="body-base" className="font-jakarta text-center text-black-3">
                    Entraînement
                </Typography>
                <Typography variant="body-sm" className="font-jakarta text-center italic  text-black-3/75">
                    Consulter les ressources achetées
                </Typography>
            </Container>  
        </Link>

        <Link href="/compte/arene" className="block px-4 py-2 hover:bg-gray-200 rounded-t-lg mt-1">
            <Container className="hover:bg-gray-500/50 px-3 py-2 ">
                <Typography variant="body-base" className="font-jakarta text-center text-black-3">
                    Arène
                </Typography>
                <Typography variant="body-sm" className="font-jakarta text-center italic text-black-3/75">
                    Défier les autres joueurs
                </Typography>
            </Container>  
        </Link>
      </div>
    </div>
  );
}
