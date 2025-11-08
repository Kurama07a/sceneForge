
import React from 'react';
import { Character } from '../types';
import GlassCard from './GlassCard';
import Button from './Button';
import ImagePreview from './ImagePreview';
import SparklesIcon from './icons/SparklesIcon';

interface CharacterDetailsFormProps {
  characters: Character[];
  // FIX: Changed id type from number to string to match Character type
  onDescriptionChange: (id: string, description: string) => void;
  onGenerate: () => void;
}

const CharacterDetailsForm: React.FC<CharacterDetailsFormProps> = ({
  characters,
  onDescriptionChange,
  onGenerate,
}) => {
  const allDescriptionsFilled = characters.every(c => c.description.trim() !== '');

  return (
    <div className="w-full flex flex-col items-center gap-8">
      <h2 className="text-2xl font-bold text-center text-gray-100">Describe Your Characters</h2>
      <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {characters.map((character, index) => (
          <GlassCard key={character.id} className="flex flex-col gap-4">
            {/* FIX: Used index for display number instead of character.id which is a string */}
            <h3 className="text-lg font-semibold text-white">Character {index + 1}</h3>
            <div className="flex-grow">
              <textarea
                value={character.description}
                onChange={(e) => onDescriptionChange(character.id, e.target.value)}
                placeholder={`Detailed appearance: face, hair, body type, clothing, age, special features...`}
                className="w-full h-40 bg-gray-900/50 border border-white/20 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-indigo-500 focus:outline-none resize-none"
              />
            </div>
             <ImagePreview imageUrl={character.imageUrl} isGenerating={character.isGenerating} />
          </GlassCard>
        ))}
      </div>
      <Button onClick={onGenerate} disabled={!allDescriptionsFilled} icon={<SparklesIcon />}>
        Generate All Portraits
      </Button>
    </div>
  );
};

export default CharacterDetailsForm;