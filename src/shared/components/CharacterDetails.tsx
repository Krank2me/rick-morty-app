import { MessageSquare, Send } from "lucide-react";
import { Character } from "../types/character";
import { Comment } from "../types/character";

interface CharacterDetailsProps {
  character: Character | null;
  comments: Comment[];
  newComment: string;
  onCommentChange: (value: string) => void;
  onAddComment: () => void;
  formatDate: (timestamp: string) => string;
}

export const CharacterDetails = ({
  character,
  comments,
  newComment,
  onCommentChange,
  onAddComment,
  formatDate,
}: CharacterDetailsProps) => {
  if (!character) {
    return (
      <div className="hidden lg:flex flex-1 bg-white items-center justify-center h-full text-gray-400">
        Select a character to view details
      </div>
    );
  }

  return (
    <div className="hidden lg:block flex-1 bg-white p-12 overflow-y-auto">
      <div className="max-w-2xl">
        <div className="flex items-start space-x-6 mb-8">
          <div className="relative">
            <img
              src={character.image}
              alt={character.name}
              className="w-24 h-24 rounded-full"
            />
            {character.status === "Alive" && (
              <div className="absolute bottom-1 right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white"></div>
            )}
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              {character.name}
            </h2>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <div className="text-sm font-semibold text-gray-900 mb-1">
              Specie
            </div>
            <div className="text-gray-600">{character.species}</div>
          </div>

          <div>
            <div className="text-sm font-semibold text-gray-900 mb-1">
              Status
            </div>
            <div className="text-gray-600">{character.status}</div>
          </div>

          <div>
            <div className="text-sm font-semibold text-gray-900 mb-1">
              Occupation
            </div>
            <div className="text-gray-600">{character.type || "Unknown"}</div>
          </div>
        </div>

        <div className="mt-8 border-t border-gray-200 pt-8">
          <div className="flex items-center space-x-2 mb-4">
            <MessageSquare size={24} className="text-purple-600" />
            <h3 className="text-xl font-bold text-gray-900">
              Comments ({comments.length})
            </h3>
          </div>

          <div className="mb-6">
            <div className="flex space-x-2">
              <input
                type="text"
                value={newComment}
                onChange={(e) => onCommentChange(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === "Enter") {
                    onAddComment();
                  }
                }}
                placeholder="Add a comment..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
              <button
                onClick={onAddComment}
                className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center space-x-2"
              >
                <Send size={18} />
                <span>Send</span>
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {comments.length === 0 ? (
              <p className="text-gray-500 text-center py-8">
                No comments yet. Be the first to comment!
              </p>
            ) : (
              comments.map((comment) => (
                <div
                  key={comment.id}
                  className="bg-gray-50 rounded-lg p-4 border border-gray-200"
                >
                  <p className="text-gray-900 mb-2">{comment.text}</p>
                  <p className="text-xs text-gray-500">
                    {formatDate(comment.timestamp)}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
