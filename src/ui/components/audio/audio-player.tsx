import React from "react";
import { Container } from "../container/container";
import { Typography } from "@/ui/design-system/typography/typography";
import { FaLock, FaLockOpen } from "react-icons/fa"; // Importation des icônes

interface AudioPlayerProps {
  src: string; // URL ou chemin du fichier audio
  isLocked?: boolean; // Nouvelle propriété pour verrouiller ou déverrouiller la lecture
}

const AudioPlayer: React.FC<AudioPlayerProps> = ({ src,  isLocked = true }) => {
  return (

      <Container className="w-full flex justify-center items-center">
        {isLocked ? (
          <div className="flex items-center">
            <FaLock className="mr-2 text-gray-600" />
            <audio controls className="opacity-50 cursor-not-allowed">
              <source src={src} type="audio/mpeg" />
              Your browser does not support the audio element.
            </audio>
          </div>
        ) : (
          <div className="flex items-center">
            <FaLockOpen className="mr-2 text-green-600" />
            <audio controls>
              <source src={src} type="audio/mpeg" />
              Your browser does not support the audio element.
            </audio>
          </div>
        )}
      </Container>
  );
};

export default AudioPlayer;
