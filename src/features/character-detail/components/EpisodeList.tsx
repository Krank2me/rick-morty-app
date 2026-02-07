interface Episode {
  id: string;
  name: string;
  episode: string;
}

interface EpisodeListProps {
  episodes: Episode[];
}

export const EpisodeList = ({ episodes }: EpisodeListProps) => {
  if (!episodes || episodes.length === 0) return null;

  return (
    <div className="mt-8">
      <h3 className="text-lg font-bold text-white mb-4">
        Episodes <span className="text-accent-400">({episodes.length})</span>
      </h3>
      <div className="max-h-64 overflow-y-auto space-y-2 pr-2 custom-scrollbar">
        {episodes.map((ep) => (
          <div
            key={ep.id}
            className="bg-dark-900/50 rounded-lg p-3 border border-primary-500/20 hover:border-accent-500/30 transition-colors"
          >
            <p className="font-semibold text-gray-200">{ep.name}</p>
            <p className="text-sm text-primary-400 font-medium">{ep.episode}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
