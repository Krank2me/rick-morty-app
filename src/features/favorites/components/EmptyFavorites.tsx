import { Heart } from "lucide-react";

export const EmptyFavorites = () => {
  return (
    <div className="text-center py-12 bg-white rounded-lg shadow-md">
      <Heart size={64} className="mx-auto text-gray-300 mb-4" />
      <p className="text-gray-500 text-lg mb-2">No favorites yet</p>
      <p className="text-gray-400 text-sm">
        Start adding characters to your favorites by clicking the heart icon
      </p>
    </div>
  );
};
