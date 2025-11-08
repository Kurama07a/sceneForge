
import React, { useState, useEffect } from 'react';
import { Environment } from '../types';
import { generateEnvironment } from '../services/geminiService';
import { getEnvironments, saveEnvironment } from '../services/storageService';
import PageHeader from './PageHeader';
import Card from './Card';
import Button from './Button';
import ImagePreview from './ImagePreview';

const EnvTypeButton: React.FC<{ type: string, selectedType: string, setType: (type: string) => void, title: string, subtitle: string }> =
({ type, selectedType, setType, title, subtitle }) => (
    <button
        onClick={() => setType(type)}
        className={`p-4 border rounded-lg text-left transition-colors duration-200 w-full ${selectedType === type ? 'bg-gray-700 border-gray-500' : 'bg-gray-800/50 border-gray-700 hover:border-gray-600'}`}
    >
        <p className="font-semibold text-white">{title}</p>
        <p className="text-xs text-gray-400 mt-1">{subtitle}</p>
    </button>
);

const SelectInput: React.FC<{ label: string, children: React.ReactNode }> = ({ label, children }) => (
    <div>
        <label className="block text-sm font-medium text-gray-400 mb-1">{label}</label>
        <select className="w-full bg-gray-800 border-gray-700 rounded-md py-1.5 px-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-gray-600">
            {children}
        </select>
    </div>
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


const Environments: React.FC = () => {
    const [environments, setEnvironments] = useState<Environment[]>([]);
    const [description, setDescription] = useState('');
    const [envType, setEnvType] = useState('Outdoor');
    const [isGenerating, setIsGenerating] = useState(false);
    const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);

    const [aspectRatio, setAspectRatio] = useState<'16:9' | '4:5' | '1:1'>('16:9');
    const [sharpness, setSharpness] = useState<'Smooth' | 'Natural' | 'Sharp'>('Natural');

    useEffect(() => {
        const loadEnvironments = async () => {
            const loadedEnvironments = await getEnvironments();
            setEnvironments(loadedEnvironments);
        };
        loadEnvironments();
    }, []);

    const handleGenerate = async () => {
        if (!description.trim()) return;
        setIsGenerating(true);
        setGeneratedImageUrl(null);
        try {
            const imageUrl = await generateEnvironment(description, envType, sharpness, aspectRatio);
            setGeneratedImageUrl(imageUrl);
            const newEnvironment: Environment = {
                id: `env_${Date.now()}`,
                name: `Environment ${environments.length + 1}`,
                description,
                environmentType: envType,
                imageUrl,
                isGenerating: false,
                createdAt: new Date().toISOString(),
                aspectRatio,
                sharpness
            };
            await saveEnvironment(newEnvironment);
            setEnvironments(prev => [newEnvironment, ...prev]);
            setDescription('');
        } catch (error) {
            console.error("Failed to generate environment:", error);
        } finally {
            setIsGenerating(false);
        }
    };

    const envTypes = [
        { key: 'Indoor', title: 'Indoor', subtitle: 'Interior environments and rooms' },
        { key: 'Outdoor', title: 'Outdoor', subtitle: 'Outdoor landscapes and settings' },
        { key: 'Fantasy', title: 'Fantasy', subtitle: 'Fantastical and magical environments' },
        { key: 'Sci-Fi', title: 'Sci-Fi', subtitle: 'Futuristic and sci-fi settings' },
        { key: 'Urban', title: 'Urban', subtitle: 'City and urban environments' },
        { key: 'Nature', title: 'Nature', subtitle: 'Natural environments' },
    ];

    return (
        <div className="space-y-8">
            <PageHeader title="Create Environment" subtitle="Design stunning environments and settings" />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                <div className="lg:col-span-2 space-y-6">
                    <Card className="p-6">
                        <label htmlFor="description" className="block text-sm font-medium text-gray-300 mb-2">Environment Description</label>
                        <textarea
                            id="description"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Describe the environment... e.g., 'A cozy coffee shop with wooden furniture and warm lighting.'"
                            className="w-full h-32 bg-gray-800 border border-gray-700 rounded-md px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-600 resize-none"
                        />
                    </Card>

                    <Card className="p-6">
                        <label className="block text-sm font-medium text-gray-300 mb-4">Environment Type</label>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                             {envTypes.map(e => <EnvTypeButton key={e.key} type={e.key} selectedType={envType} setType={setEnvType} title={e.title} subtitle={e.subtitle}/>)}
                        </div>
                    </Card>

                    <Card className="p-6">
                        <label className="block text-sm font-medium text-gray-300 mb-4">Settings</label>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <SelectInput label="Lighting"><option>Natural</option><option>Cinematic</option></SelectInput>
                            <SelectInput label="Time of Day"><option>Morning</option><option>Noon</option><option>Evening</option><option>Night</option></SelectInput>
                            <SelectInput label="Weather"><option>Clear</option><option>Rainy</option><option>Snowy</option><option>Foggy</option></SelectInput>
                            <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-gray-700 mt-2">
                                <OptionSelector
                                    label="Aspect Ratio"
                                    options={['16:9', '4:5', '1:1']}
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
                        </div>
                    </Card>
                    
                    <Button onClick={handleGenerate} disabled={isGenerating || !description.trim()}>
                        {isGenerating ? 'Generating...' : 'Generate Environment'}
                    </Button>
                </div>

                <div className="lg:col-span-1">
                     <Card className="p-6 space-y-4">
                         <h3 className="font-semibold text-white">Preview</h3>
                         <ImagePreview imageUrl={generatedImageUrl} isGenerating={isGenerating} type="environment"/>
                    </Card>
                </div>
            </div>

            <div>
                <h2 className="text-xl font-semibold text-white mb-4 mt-8">Your Environments</h2>
                 {environments.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
                        {environments.map(env => (
                            <div key={env.id} className="aspect-square bg-gray-800 rounded-lg overflow-hidden group relative">
                                {env.imageUrl && <img src={env.imageUrl} alt={env.name} className="w-full h-full object-cover"/>}
                                <div className="absolute bottom-0 left-0 right-0 bg-black/70 p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                                    <p className="text-xs text-white truncate">{env.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <Card className="text-center py-12">
                        <p className="text-gray-400">You haven't generated any environments yet.</p>
                    </Card>
                )}
            </div>
        </div>
    );
};

export default Environments;