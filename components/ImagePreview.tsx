
import React from 'react';
import SceneIcon from './icons/SceneIcon'; // Reusing SceneIcon for a generic image placeholder

interface ImagePreviewProps {
  imageUrl: string | null;
  isGenerating: boolean;
  type?: 'character' | 'environment' | 'scene';
}

const ImagePreview: React.FC<ImagePreviewProps> = ({ imageUrl, isGenerating, type = 'character' }) => {
  const placeholderText = `Your ${type} will appear here`;
  
  return (
    <div className="aspect-square w-full bg-gray-900 rounded-lg flex items-center justify-center border border-gray-700 overflow-hidden">
      {isGenerating ? (
        <div className="flex flex-col items-center justify-center text-gray-400">
          <div className="w-8 h-8 border-2 border-dashed rounded-full animate-spin border-gray-400"></div>
          <p className="mt-3 text-sm">Generating...</p>
        </div>
      ) : imageUrl ? (
        <img src={imageUrl} alt={`Generated ${type}`} className="w-full h-full object-cover" />
      ) : (
        <div className="text-center text-gray-500 p-4 flex flex-col items-center justify-center">
          <SceneIcon className="w-10 h-10 mb-2" />
          <p className="mt-2 text-sm">{placeholderText}</p>
        </div>
      )}
    </div>
  );
};

export default ImagePreview;
