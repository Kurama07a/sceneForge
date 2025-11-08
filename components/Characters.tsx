
import React, { useState, useEffect } from 'react';
import { Character } from '../types';
import { generateCharacterPortrait } from '../services/geminiService';
import { getCharacters, saveCharacter } from '../services/storageService';
import PageHeader from './PageHeader';
import Card from './Card';
import Button from './Button';
import ImagePreview from './ImagePreview';

const ArtStyleButton: React.FC<{ style: string, selectedStyle: string, setStyle: (style: string) => void, title: string, subtitle: string }> = 
({ style, selectedStyle, setStyle, title, subtitle }) => (
    <button
        onClick={() => setStyle(style)}
        className={`p-4 border rounded-lg text-left transition-colors duration-200 w-full h-full flex flex-col justify-between ${selectedStyle === style ? 'bg-gray-700 border-gray-500' : 'bg-gray-800/50 border-gray-700 hover:border-gray-600'}`}
    >
        <div>
            <p className="font-semibold text-white">{title}</p>
            <p className="text-xs text-gray-400 mt-1">{subtitle}</p>
        </div>
    </button>
);

const OptionSelector: React.FC<{
  label: string;
  options: string[];
  selectedValue: string;
  onSelect: (value: string) => void;
}> = ({ label, options, selectedValue, onSelect }) => (
  <div>
    <label className="block text-sm font-medium text-gray-300 mb-2">{label}</label>
    <div className="flex bg-gray-800 border border-gray-700 rounded-md p-1 space-x-1">
      {options.map(option => (
        <button
          key={option}
          onClick={() => onSelect(option)}
          className={`w-full text-center text-xs font-semibold px-2 py-1.5 rounded transition-colors duration-200 ${
            selectedValue === option ? 'bg-gray-600 text-white' : 'text-gray-400 hover:bg-gray-700'
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  </div>
);


const Characters: React.FC = () => {
    const [characters, setCharacters] = useState<Character[]>([]);
    const [description, setDescription] = useState('');
    const [artStyle, setArtStyle] = useState('Realistic');
    const [isGenerating, setIsGenerating] = useState(false);
    const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);

    const [zoom, setZoom] = useState<'Close-up' | 'Medium Shot' | 'Full Body'>('Medium Shot');
    const [aspectRatio, setAspectRatio] = useState<'1:1' | '2:3' | '16:9'>('1:1');
    const [sharpness, setSharpness] = useState<'Smooth' | 'Natural' | 'Sharp'>('Natural');


    useEffect(() => {
        const loadCharacters = async () => {
            const loadedCharacters = await getCharacters();
            setCharacters(loadedCharacters);
        };
        loadCharacters();
    }, []);

    const handleGenerate = async () => {
        if (!description.trim()) return;
        setIsGenerating(true);
        setGeneratedImageUrl(null);
        try {
            const imageUrl = await generateCharacterPortrait(description, artStyle, sharpness, zoom, aspectRatio);
            setGeneratedImageUrl(imageUrl);
            const newCharacter: Character = {
                id: `char_${Date.now()}`,
                name: `Character ${characters.length + 1}`,
                description,
                artStyle,
                imageUrl,
                isGenerating: false,
                createdAt: new Date().toISOString(),
                zoom,
                aspectRatio,
                sharpness
            };
            await saveCharacter(newCharacter);
            setCharacters(prev => [newCharacter, ...prev]);
            setDescription(''); // Clear form for next one
        } catch (error) {
            console.error("Failed to generate character:", error);
        } finally {
            setIsGenerating(false);
        }
    };

    const artStyles = [
        { key: 'Realistic', title: 'Realistic', subtitle: 'Stunning photorealism, lifelike textures and lighting.' },
        { key: 'Hyper-realism', title: 'Hyper-realism', subtitle: 'Exaggerated reality, intense detail and clarity.' },
        { key: 'Anime', title: 'Anime', subtitle: 'Classic Japanese anime style, vibrant and expressive.' },
        { key: 'Manga', title: 'Manga', subtitle: 'Monochromatic, inked style of Japanese comics.' },
        { key: 'Cartoon', title: 'Cartoon', subtitle: 'Bold outlines and simplified, stylized shapes.' },
        { key: '3D Render', title: '3D Render', subtitle: 'Polished, digital look of modern 3D animation.' },
        { key: 'Pixel Art', title: 'Pixel Art', subtitle: 'Retro, blocky aesthetic of classic video games.' },
        { key: 'Comic Book', title: 'Comic Book', subtitle: 'Dynamic inks and half-tone colors of American comics.' },
        { key: 'Fantasy Art', title: 'Fantasy Art', subtitle: 'Epic, painterly style with dramatic flair.' },
        { key: 'Modern Illustration', title: 'Modern Illustration', subtitle: 'Contemporary digital art with bold colors and clean lines.' },
        { key: 'Concept Art', title: 'Concept Art', subtitle: 'Sketched, illustrative style used in production.' },
        { key: 'Watercolor', title: 'Watercolor', subtitle: 'Soft, translucent washes of color and delicate lines.' },
        { key: 'Oil Painting', title: 'Oil Painting', subtitle: 'Rich, textured brushstrokes and deep, blended colors.' },
    ];

    return (
        <div className="space-y-8">
            <PageHeader title="Create Character" subtitle="Generate unique characters with AI" />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                <div className="lg:col-span-2 space-y-6">
                    <Card className="p-6">
                        <label htmlFor="description" className="block text-sm font-medium text-gray-300 mb-2">Character Description</label>
                        <textarea
                            id="description"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Describe your character in detail... e.g., 'A young warrior with silver hair and blue eyes, wearing medieval fantasy armor.'"
                            className="w-full h-32 bg-gray-800 border border-gray-700 rounded-md px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-600 resize-none"
                        />
                    </Card>

                    <Card className="p-6">
                        <label className="block text-sm font-medium text-gray-300 mb-4">Art Style</label>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                            {artStyles.map(s => <ArtStyleButton key={s.key} style={s.key} selectedStyle={artStyle} setStyle={setArtStyle} title={s.title} subtitle={s.subtitle}/>)}
                        </div>
                    </Card>

                    <Card className="p-6">
                         <h3 className="text-base font-medium text-gray-100 mb-4">Image Composition</h3>
                         <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                             <OptionSelector
                                 label="Framing"
                                 options={['Close-up', 'Medium Shot', 'Full Body']}
                                 selectedValue={zoom}
                                 onSelect={(val) => setZoom(val as any)}
                             />
                             <OptionSelector
                                 label="Aspect Ratio"
                                 options={['1:1', '2:3', '16:9']}
                                 selectedValue={aspectRatio}
                                 onSelect={(val) => setAspectRatio(val as any)}
                             />
                             <OptionSelector
                                 label="Texture"
                                 options={['Smooth', 'Natural', 'Sharp']}
                                 selectedValue={sharpness}
                                 onSelect={(val) => setSharpness(val as any)}
                             />
                         </div>
                    </Card>
                    
                    <Button onClick={handleGenerate} disabled={isGenerating || !description.trim()}>
                        {isGenerating ? 'Generating...' : 'Generate Character'}
                    </Button>
                </div>

                <div className="lg:col-span-1">
                     <Card className="p-6 space-y-4">
                         <h3 className="font-semibold text-white">Preview</h3>
                         <ImagePreview imageUrl={generatedImageUrl} isGenerating={isGenerating} type="character"/>
                    </Card>
                </div>
            </div>

            <div>
                <h2 className="text-xl font-semibold text-white mb-4 mt-8">Your Characters</h2>
                 {characters.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
                        {characters.map(char => (
                            <div key={char.id} className="aspect-square bg-gray-800 rounded-lg overflow-hidden group relative">
                                {char.imageUrl && <img src={char.imageUrl} alt={char.name} className="w-full h-full object-cover"/>}
                                <div className="absolute bottom-0 left-0 right-0 bg-black/70 p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                                    <p className="text-xs text-white truncate">{char.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <Card className="text-center py-12">
                        <p className="text-gray-400">You haven't generated any characters yet.</p>
                    </Card>
                )}
            </div>
        </div>
    );
};

export default Characters;