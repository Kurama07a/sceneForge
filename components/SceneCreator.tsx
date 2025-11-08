
import React, { useState, useCallback } from 'react';
// FIX: Imported missing types and Environment
import { WorkflowStep, Character, Page, Project, Environment } from '../types';
import CharacterSetup from './CharacterSetup';
import CharacterDetailsForm from './CharacterDetailsForm';
import SceneSetup from './SceneSetup';
import { generateCharacterPortrait, generateFinalScene } from '../services/geminiService';
// FIX: Imported missing saveProject function
import { saveProject } from '../services/storageService';
import Button from './Button';
import DashboardIcon from './icons/DashboardIcon';

interface SceneCreatorProps {
  setPage: (page: Page) => void;
}

const SceneCreator: React.FC<SceneCreatorProps> = ({ setPage }) => {
  const [workflowStep, setWorkflowStep] = useState<WorkflowStep>(WorkflowStep.CHARACTER_SETUP);
  const [projectName, setProjectName] = useState<string>('');
  const [artStyle, setArtStyle] = useState<string>('hyper realistic illustration');
  const [characters, setCharacters] = useState<Character[]>([]);
  const [sceneDescription, setSceneDescription] = useState<string>('');
  const [finalSceneUrl, setFinalSceneUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadingMessage, setLoadingMessage] = useState<string>('');

  const handleCharacterSetupSubmit = useCallback((name: string, numCharacters: number, style: string) => {
    setProjectName(name);
    setArtStyle(style);
    // FIX: Correctly initialize Character objects with all required properties and string ID
    const initialCharacters: Character[] = Array.from({ length: numCharacters }, (_, i) => ({
      id: `temp-${i}`,
      name: `Character ${i + 1}`,
      description: '',
      artStyle: style,
      imageUrl: null,
      isGenerating: false,
      createdAt: new Date().toISOString(),
    }));
    setCharacters(initialCharacters);
    setWorkflowStep(WorkflowStep.CHARACTER_DETAILS);
  }, []);

  // FIX: Changed id type from number to string to match Character type
  const handleCharacterDescriptionChange = useCallback((id: string, description: string) => {
    setCharacters(prev =>
      prev.map(char => (char.id === id ? { ...char, description } : char))
    );
  }, []);

  const handleGeneratePortraits = useCallback(async () => {
    setLoadingMessage('Generating character portraits...');
    setIsLoading(true);

    const portraitPromises = characters.map(async (char) => {
      if (!char.description.trim()) return { ...char, imageUrl: null };
      setCharacters(prev => prev.map(c => c.id === char.id ? { ...c, isGenerating: true } : c));
      try {
        const imageUrl = await generateCharacterPortrait(char.description, artStyle);
        return { ...char, imageUrl, isGenerating: false };
      } catch (error) {
        console.error(`Failed to generate portrait for character ${char.id}:`, error);
        return { ...char, imageUrl: null, isGenerating: false };
      }
    });

    const updatedCharacters = await Promise.all(portraitPromises);
    setCharacters(updatedCharacters);
    setIsLoading(false);
    setLoadingMessage('');
    if (updatedCharacters.some(c => c.imageUrl)) {
        setWorkflowStep(WorkflowStep.SCENE_SETUP);
    }
  }, [characters, artStyle]);
  
  const handleGenerateScene = useCallback(async () => {
    setLoadingMessage('Generating final scene... This may take a moment.');
    setIsLoading(true);
    try {
      // FIX: Create a temporary environment object as generateFinalScene requires it
      const tempEnvironment: Environment = {
        id: `env_${Date.now()}`,
        name: 'Scene Environment',
        description: sceneDescription,
        environmentType: 'N/A',
        imageUrl: null,
        isGenerating: false,
        createdAt: new Date().toISOString(),
      };
      const imageUrl = await generateFinalScene(sceneDescription, characters, tempEnvironment);
      setFinalSceneUrl(imageUrl);
      setWorkflowStep(WorkflowStep.SCENE_RESULT);
      
      const newProject: Project = {
        id: `proj_${Date.now()}`,
        name: projectName,
        artStyle,
        characters,
        sceneDescription,
        finalSceneUrl: imageUrl,
        imageUrl: imageUrl,
        createdAt: new Date().toISOString(),
      };
      await saveProject(newProject);

    } catch (error) {
      console.error('Failed to generate final scene:', error);
    } finally {
      setIsLoading(false);
      setLoadingMessage('');
    }
  }, [projectName, sceneDescription, characters, artStyle]);

  const handleResetWorkflow = useCallback(() => {
    setWorkflowStep(WorkflowStep.CHARACTER_SETUP);
    setProjectName('');
    setArtStyle('hyper realistic illustration');
    setCharacters([]);
    setSceneDescription('');
    setFinalSceneUrl(null);
  }, []);

  const renderContent = () => {
    switch (workflowStep) {
      case WorkflowStep.CHARACTER_SETUP:
        return <CharacterSetup onSubmit={handleCharacterSetupSubmit} />;
      case WorkflowStep.CHARACTER_DETAILS:
        return <CharacterDetailsForm characters={characters} onDescriptionChange={handleCharacterDescriptionChange} onGenerate={handleGeneratePortraits} />;
      case WorkflowStep.SCENE_SETUP:
        return <SceneSetup characters={characters} sceneDescription={sceneDescription} onSceneDescriptionChange={setSceneDescription} onGenerate={handleGenerateScene} />;
      case WorkflowStep.SCENE_RESULT:
        return (
          <div className="flex flex-col items-center gap-8 w-full">
            <h2 className="text-3xl font-bold text-gray-100">Your Scene is Ready!</h2>
            {finalSceneUrl && <img src={finalSceneUrl} alt="Final generated scene" className="rounded-lg shadow-2xl max-w-full lg:max-w-4xl border-2 border-white/20"/>}
            <div className="flex flex-wrap gap-4 mt-4">
               <Button onClick={() => setPage(Page.DASHBOARD)} variant="secondary" icon={<DashboardIcon />}>
                View Dashboard
              </Button>
              <Button onClick={handleResetWorkflow}>
                Create Another Scene
              </Button>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-full h-full flex flex-col items-center">
      {isLoading && (
        <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center z-50 backdrop-blur-sm">
          <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-indigo-500"></div>
          <p className="mt-4 text-lg text-gray-200">{loadingMessage}</p>
        </div>
      )}
      
      <header className="w-full max-w-6xl mb-8 text-center">
        <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500">
          Create New Scene
        </h1>
        <p className="text-gray-400 mt-2">Bring your creative visions to life with generative AI.</p>
      </header>

      <div className="w-full max-w-6xl flex justify-center flex-1">
        {renderContent()}
      </div>
    </div>
  );
};

export default SceneCreator;