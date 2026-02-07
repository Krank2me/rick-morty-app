import { Heart } from "lucide-react";

export const FavoritesHeader = () => {
  return (
    <div className="mb-6">
      <div className="flex items-center space-x-2 mb-2">
        <Heart size={32} className="text-red-500" fill="currentColor" />
        <h1 className="text-3xl font-bold text-gray-900">
          Favorite Characters
        </h1>
      </div>
      <p className="text-gray-600">
        Your collection of favorite Rick and Morty characters
      </p>
    </div>
  );
};
