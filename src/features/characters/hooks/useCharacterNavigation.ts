import { useNavigate } from "react-router-dom";
import { Character } from "../../../shared/types/character";

export const useCharacterNavigation = (
  setSelectedCharacter: (character: Character) => void
) => {
  const navigate = useNavigate();

  const handleCharacterClick = (character: Character) => {
    if (window.innerWidth < 1024) {
      navigate(`/character/${character.id}`);
    } else {
      setSelectedCharacter(character);
    }
  };

  return { handleCharacterClick };
};
