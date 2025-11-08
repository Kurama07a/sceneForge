
import React, { useState, useEffect } from 'react';
import { Character, Environment, Scene } from '../types';
import { getCharacters, saveCharacter } from '../services/storageService';
import { getEnvironments, saveEnvironment } from '../services/storageService';
import { getScenes, saveScene } from '../services/storageService';
import { generateFinalScene } from '../services/geminiService';
import PageHeader from './PageHeader';
import Card from './Card';
import Button from './Button';
import ImagePreview from './ImagePreview';

const SelectInput: React.FC<{ label: string, children: React.ReactNode, value: string, onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void }> = 
({ label, children, value, onChange }) => (
    <div>
        <label className="block text-sm font-medium text-gray-400 mb-1">{label}</label>
        <select value={value} onChange={onChange} className="w-full bg-gray-900 border border-gray-700 rounded-md py-1.5 px-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-gray-600">
            {children}
        </select>
    </div>
);


const Scenes: React.FC = () => {
    const [characters, setCharacters] = useState<Character[]>([]);
    const [environments, setEnvironments] = useState<Environment[]>([]);
    const [selectedCharacterIds, setSelectedCharacterIds] = useState<string[]>([]);
    const [selectedEnvironmentId, setSelectedEnvironmentId] = useState<string>('');
    const [prompt, setPrompt] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);
    const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);

    useEffect(() => {
        const loadData = async () => {
            const [loadedCharacters, loadedEnvironments] = await Promise.all([
                getCharacters(),
                getEnvironments()
            ]);
            setCharacters(loadedCharacters);
            setEnvironments(loadedEnvironments);
        };
        loadData();
    }, []);

    const handleCharacterToggle = (id: string) => {
        setSelectedCharacterIds(prev =>
            prev.includes(id) ? prev.filter(charId => charId !== id) : [...prev, id]
        );
    };

    const handleGenerate = async () => {
        const selectedChars = characters.filter(c => selectedCharacterIds.includes(c.id));
        const selectedEnv = environments.find(e => e.id === selectedEnvironmentId);

        if (!prompt.trim() || selectedChars.length === 0 || !selectedEnv) {
            alert('Please provide a prompt, select at least one character, and an environment.');
            return;
        }

        setIsGenerating(true);
        setGeneratedImageUrl(null);
        try {
            const imageUrl = await generateFinalScene(prompt, selectedChars, selectedEnv);
            setGeneratedImageUrl(imageUrl);
            const existingScenes = await getScenes();
            const newScene: Scene = {
                id: `scene_${Date.now()}`,
                name: `Scene ${existingScenes.length + 1}`,
                prompt,
                characterIds: selectedCharacterIds,
                environmentId: selectedEnvironmentId,
                imageUrl,
                isGenerating: false,
                createdAt: new Date().toISOString(),
            };
            await saveScene(newScene);
        } catch (error) {
            console.error("Failed to generate scene:", error);
        } finally {
            setIsGenerating(false);
        }
    };


    return (
        <div className="w-full h-full">
            <PageHeader title="Compose Scene" subtitle="Create scenes with your characters and environments" />

            <div className="flex flex-col lg:flex-row gap-8 items-start">
                <div className="flex-1 w-full space-y-6">
                   <div className="w-full aspect-[16/9]">
                    <ImagePreview imageUrl={generatedImageUrl} isGenerating={isGenerating} type="scene" />
                   </div>
                    <Card className="p-6">
                        <label htmlFor="prompt" className="block text-sm font-medium text-gray-300 mb-2">Scene Prompt</label>
                        <textarea
                            id="prompt"
                            value={prompt}
                            onChange={e => setPrompt(e.target.value)}
                            placeholder="Describe the scene you want to create... e.g., 'A warrior standing in a mythical forest at sunset, dramatic lighting.'"
                            className="w-full h-24 bg-gray-800 border border-gray-700 rounded-md px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-600 resize-none"
                        />
                    </Card>
                    <div className="text-right">
                         <Button onClick={handleGenerate} disabled={isGenerating}>
                             {isGenerating ? 'Generating Scene...' : 'Generate Scene'}
                         </Button>
                    </div>
                </div>

                <aside className="w-full lg:w-80 flex-shrink-0 space-y-6">
                    <Card className="p-4 space-y-4">
                        <h3 className="font-semibold text-white">Scene Options</h3>
                         <SelectInput label="Composition" value="Dynamic" onChange={()=>{}}><option>Dynamic</option><option>Static</option></SelectInput>
                         <SelectInput label="Camera" value="Eye-level" onChange={()=>{}}><option>Eye-level</option><option>High-angle</option></SelectInput>
                         <SelectInput label="Aspect Ratio" value="16:9" onChange={()=>{}}><option>16:9</option><option>1:1</option></SelectInput>
                    </Card>
                    <Card className="p-4 space-y-2">
                        <h3 className="font-semibold text-white">Characters</h3>
                        <div className="max-h-48 overflow-y-auto space-y-2 pr-1">
                            {characters.map(char => (
                                <div key={char.id} onClick={() => handleCharacterToggle(char.id)} 
                                className={`flex items-center gap-3 p-2 rounded-md cursor-pointer ${selectedCharacterIds.includes(char.id) ? 'bg-gray-700' : 'hover:bg-gray-800'}`}>
                                    <img src={char.imageUrl ?? ''} className="w-10 h-10 rounded-md object-cover flex-shrink-0"/>
                                    <p className="text-sm text-white truncate flex-1">{char.description}</p>
                                </div>
                            ))}
                        </div>
                    </Card>
                     <Card className="p-4 space-y-2">
                        <h3 className="font-semibold text-white">Environments</h3>
                        <div className="max-h-48 overflow-y-auto space-y-2 pr-1">
                            {environments.map(env => (
                                 <div key={env.id} onClick={() => setSelectedEnvironmentId(env.id)} 
                                className={`flex items-center gap-3 p-2 rounded-md cursor-pointer ${selectedEnvironmentId === env.id ? 'bg-gray-700' : 'hover:bg-gray-800'}`}>
                                    <img src={env.imageUrl ?? ''} className="w-10 h-10 rounded-md object-cover flex-shrink-0"/>
                                    <p className="text-sm text-white truncate flex-1">{env.description}</p>
                                </div>
                            ))}
                        </div>
                    </Card>
                </aside>
            </div>
        </div>
    );
};

export default Scenes;
