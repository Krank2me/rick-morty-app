import { Character } from "../../../shared/types/character";

interface CharacterInfoProps {
  character: Character;
  getStatusColor: (status: string) => string;
}

export const CharacterInfo = ({
  character,
  getStatusColor,
}: CharacterInfoProps) => {
  return (
    <>
      <div className="flex items-center space-x-2 mb-6">
        <div
          className={`w-3 h-3 rounded-full ${getStatusColor(character.status)}`}
        />
        <span className="text-lg font-medium text-gray-700">
          {character.status}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="text-sm font-medium text-gray-500 uppercase mb-1">
            Species
          </h3>
          <p className="text-lg text-gray-900">{character.species}</p>
        </div>
        {character.type && (
          <div>
            <h3 className="text-sm font-medium text-gray-500 uppercase mb-1">
              Type
            </h3>
            <p className="text-lg text-gray-900">{character.type}</p>
          </div>
        )}
        <div>
          <h3 className="text-sm font-medium text-gray-500 uppercase mb-1">
            Gender
          </h3>
          <p className="text-lg text-gray-900">{character.gender}</p>
        </div>
        <div>
          <h3 className="text-sm font-medium text-gray-500 uppercase mb-1">
            Origin
          </h3>
          <p className="text-lg text-gray-900">{character.origin.name}</p>
          {character.origin.dimension && (
            <p className="text-sm text-gray-500">{character.origin.dimension}</p>
          )}
        </div>
        <div>
          <h3 className="text-sm font-medium text-gray-500 uppercase mb-1">
            Location
          </h3>
          <p className="text-lg text-gray-900">{character.location.name}</p>
          {character.location.dimension && (
            <p className="text-sm text-gray-500">
              {character.location.dimension}
            </p>
          )}
        </div>
      </div>
    </>
  );
};
