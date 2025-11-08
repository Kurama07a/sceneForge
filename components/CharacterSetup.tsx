
import React, { useState } from 'react';
import GlassCard from './GlassCard';
import Button from './Button';
import UserIcon from './icons/UserIcon';

interface CharacterSetupProps {
  onSubmit: (projectName: string, numCharacters: number, artStyle: string) => void;
}

const CharacterSetup: React.FC<CharacterSetupProps> = ({ onSubmit }) => {
  const [projectName, setProjectName] = useState<string>('');
  const [numCharacters, setNumCharacters] = useState<number>(1);
  const [artStyle, setArtStyle] = useState<string>('hyper realistic illustration');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (numCharacters > 0 && projectName.trim()) {
      onSubmit(projectName, numCharacters, artStyle);
    }
  };

  const artStyleSuggestions = [
    'anime', 'realism', 'stylized 3D', 'comic book', 'hyper realistic illustration', 'fantasy art', 'cyberpunk'
  ];

  return (
    <GlassCard className="w-full max-w-lg">
      <form onSubmit={handleSubmit} className="space-y-6">
        <h2 className="text-2xl font-bold text-center text-gray-100">Start Your Scene</h2>
        
        <div>
          <label htmlFor="projectName" className="block text-sm font-medium text-gray-300 mb-2">
            Project Name
          </label>
          <input
            id="projectName"
            type="text"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            placeholder="e.g., 'Cyberpunk Alley Chase'"
            className="w-full bg-gray-900/50 border border-white/20 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            required
          />
        </div>

        <div>
          <label htmlFor="numCharacters" className="block text-sm font-medium text-gray-300 mb-2">
            Number of Characters
          </label>
          <input
            id="numCharacters"
            type="number"
            min="1"
            max="5"
            value={numCharacters}
            onChange={(e) => setNumCharacters(parseInt(e.target.value, 10))}
            className="w-full bg-gray-900/50 border border-white/20 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="artStyle" className="block text-sm font-medium text-gray-300 mb-2">
            Art Style
          </label>
          <input
            id="artStyle"
            type="text"
            value={artStyle}
            onChange={(e) => setArtStyle(e.target.value)}
            placeholder="e.g., anime, realism, comic book..."
            className="w-full bg-gray-900/50 border border-white/20 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          />
          <div className="flex flex-wrap gap-2 mt-2">
            {artStyleSuggestions.map(style => (
              <button
                type="button"
                key={style}
                onClick={() => setArtStyle(style)}
                className={`text-xs px-3 py-1 rounded-full transition-colors duration-200 ${artStyle === style ? 'bg-indigo-600 text-white' : 'bg-gray-700/50 text-gray-300 hover:bg-gray-600/50'}`}
              >
                {style}
              </button>
            ))}
          </div>
        </div>
        
        <Button type="submit" className="w-full" icon={<UserIcon />} disabled={!projectName.trim()}>
          Define Characters
        </Button>
      </form>
    </GlassCard>
  );
};

export default CharacterSetup;
