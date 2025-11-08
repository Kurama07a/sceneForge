
export enum Page {
  DASHBOARD = 'DASHBOARD',
  CHARACTERS = 'CHARACTERS',
  ENVIRONMENTS = 'ENVIRONMENTS',
  SCENES = 'SCENES',
  GALLERY = 'GALLERY',
  SETTINGS = 'SETTINGS',
}

// FIX: Added WorkflowStep enum for SceneCreator component
export enum WorkflowStep {
  CHARACTER_SETUP,
  CHARACTER_DETAILS,
  SCENE_SETUP,
  SCENE_RESULT,
}

export interface Character {
  id: string;
  name: string;
  description: string;
  artStyle: string;
  imageUrl: string | null;
  isGenerating: boolean;
  createdAt: string;
  sharpness?: 'Smooth' | 'Natural' | 'Sharp';
  zoom?: 'Close-up' | 'Medium Shot' | 'Full Body';
  aspectRatio?: '1:1' | '2:3' | '16:9';
}

export interface Environment {
  id:string;
  name: string;
  description: string;
  environmentType: string;
  imageUrl: string | null;
  isGenerating: boolean;
  createdAt: string;
  sharpness?: 'Smooth' | 'Natural' | 'Sharp';
  aspectRatio?: '1:1' | '4:5' | '16:9';
}

export interface Scene {
    id: string;
    name: string;
    prompt: string;
    characterIds: string[];
    environmentId: string;
    imageUrl: string | null;
    isGenerating: boolean;
    createdAt: string;
}

// FIX: Added Project interface for SceneCreator component
export interface Project {
  id: string;
  name: string;
  artStyle: string;
  characters: Character[];
  sceneDescription: string;
  finalSceneUrl: string;
  createdAt: string;
  // Add imageUrl for compatibility with Creation type in Gallery
  imageUrl: string | null;
}


export type Creation = Character | Environment | Scene;