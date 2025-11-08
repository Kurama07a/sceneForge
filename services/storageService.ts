
import { Character, Environment, Scene, Project } from '../types';

const DB_NAME = 'scene_forge_db';
const DB_VERSION = 1;

const STORES = {
    characters: 'characters',
    environments: 'environments',
    scenes: 'scenes',
    projects: 'projects'
};

type Item = Character | Environment | Scene | Project;

// Open or create the IndexedDB database
const openDB = (): Promise<IDBDatabase> => {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, DB_VERSION);
        
        request.onerror = () => {
            console.error('Error opening IndexedDB:', request.error);
            reject(request.error);
        };
        
        request.onsuccess = () => {
            resolve(request.result);
        };
        
        request.onupgradeneeded = (event) => {
            const db = (event.target as IDBOpenDBRequest).result;
            
            // Create object stores if they don't exist
            Object.values(STORES).forEach(storeName => {
                if (!db.objectStoreNames.contains(storeName)) {
                    db.createObjectStore(storeName, { keyPath: 'id' });
                }
            });
        };
    });
};

// Generic function to get all items from a store
const getItems = async <T extends Item>(storeName: string): Promise<T[]> => {
    try {
        const db = await openDB();
        
        return new Promise((resolve, reject) => {
            const transaction = db.transaction(storeName, 'readonly');
            const store = transaction.objectStore(storeName);
            const request = store.getAll();
            
            request.onsuccess = () => {
                const items = request.result as T[];
                // Sort by createdAt date (newest first)
                const sorted = items.sort((a, b) => 
                    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
                );
                resolve(sorted);
            };
            
            request.onerror = () => {
                console.error(`Error fetching items from store (${storeName}):`, request.error);
                reject(request.error);
            };
        });
    } catch (error) {
        console.error(`Error in getItems for store ${storeName}:`, error);
        return [];
    }
};

// Generic function to save an item to a store
const saveItem = async <T extends Item>(storeName: string, item: T): Promise<void> => {
    try {
        const db = await openDB();
        
        return new Promise((resolve, reject) => {
            const transaction = db.transaction(storeName, 'readwrite');
            const store = transaction.objectStore(storeName);
            const request = store.put(item);
            
            request.onsuccess = () => {
                resolve();
            };
            
            request.onerror = () => {
                console.error(`Error saving item to store (${storeName}):`, request.error);
                reject(request.error);
            };
        });
    } catch (error) {
        console.error(`Error in saveItem for store ${storeName}:`, error);
        throw error;
    }
};

// Characters
export const getCharacters = (): Promise<Character[]> => getItems<Character>(STORES.characters);
export const saveCharacter = (character: Character): Promise<void> => saveItem<Character>(STORES.characters, character);

// Environments
export const getEnvironments = (): Promise<Environment[]> => getItems<Environment>(STORES.environments);
export const saveEnvironment = (environment: Environment): Promise<void> => saveItem<Environment>(STORES.environments, environment);

// Scenes
export const getScenes = (): Promise<Scene[]> => getItems<Scene>(STORES.scenes);
export const saveScene = (scene: Scene): Promise<void> => saveItem<Scene>(STORES.scenes, scene);

// Projects
export const getProjects = (): Promise<Project[]> => getItems<Project>(STORES.projects);
export const saveProject = (project: Project): Promise<void> => saveItem<Project>(STORES.projects, project);