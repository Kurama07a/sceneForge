
import React from 'react';
import { Character } from '../types';
import GlassCard from './GlassCard';
import Button from './Button';
import SceneIcon from './icons/SceneIcon';

interface SceneSetupProps {
  characters: Character[];
  sceneDescription: string;
  onSceneDescriptionChange: (description: string) => void;
  onGenerate: () => void;
}

const SceneSetup: React.FC<SceneSetupProps> = ({
  characters,
  sceneDescription,
  onSceneDescriptionChange,
  onGenerate,
}) => {
  return (
    <GlassCard className="w-full max-w-5xl flex flex-col gap-6">
      <h2 className="text-2xl font-bold text-center text-gray-100">Describe the Final Scene</h2>
      
      <div>
        <h3 className="text-lg font-semibold text-white mb-3">Your Characters</h3>
        <div className="flex flex-wrap justify-center gap-4 p-4 bg-black/20 rounded-lg">
          {characters.map((char) => (
            <div key={char.id} className="flex-shrink-0">
              {char.imageUrl && (
                <img
                  src={char.imageUrl}
                  alt={`Character ${char.id + 1}`}
                  className="w-24 h-24 rounded-md object-cover border-2 border-white/30"
                />
              )}
            </div>
          ))}
        </div>
      </div>
      
      <div>
        <label htmlFor="sceneDescription" className="block text-sm font-medium text-gray-300 mb-2">
          Scene Details
        </label>
        <textarea
          id="sceneDescription"
          value={sceneDescription}
          onChange={(e) => onSceneDescriptionChange(e.target.value)}
          placeholder="Describe the environment, action, mood, camera angle, lighting, props..."
          className="w-full h-48 bg-gray-900/50 border border-white/20 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-indigo-500 focus:outline-none resize-y"
        />
      </div>
      
      <Button onClick={onGenerate} disabled={!sceneDescription.trim()} className="w-full sm:w-auto sm:self-center" icon={<SceneIcon />}>
        Generate Scene
      </Button>
    </GlassCard>
  );
};

export default SceneSetup;
