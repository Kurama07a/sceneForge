
import React, { useState, useEffect, useMemo } from 'react';
import { Creation, Character, Environment, Scene } from '../types';
import { getCharacters, getEnvironments, getScenes } from '../services/storageService';
import PageHeader from './PageHeader';
import Card from './Card';

type FilterType = 'all' | 'characters' | 'environments' | 'scenes';

const FilterButton: React.FC<{label: string, type: FilterType, activeFilter: FilterType, onClick: (type: FilterType) => void}> = 
({ label, type, activeFilter, onClick }) => (
    <button 
        onClick={() => onClick(type)}
        className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${activeFilter === type ? 'bg-gray-200 text-black' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'}`}
    >
        {label}
    </button>
);


const Gallery: React.FC = () => {
    const [characters, setCharacters] = useState<Character[]>([]);
    const [environments, setEnvironments] = useState<Environment[]>([]);
    const [scenes, setScenes] = useState<Scene[]>([]);
    const [filter, setFilter] = useState<FilterType>('all');

    useEffect(() => {
        const loadData = async () => {
            const [loadedCharacters, loadedEnvironments, loadedScenes] = await Promise.all([
                getCharacters(),
                getEnvironments(),
                getScenes()
            ]);
            setCharacters(loadedCharacters);
            setEnvironments(loadedEnvironments);
            setScenes(loadedScenes);
        };
        loadData();
    }, []);

    const filteredItems = useMemo((): Creation[] => {
        const allItems = [...characters, ...environments, ...scenes].sort((a,b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        switch (filter) {
            case 'characters':
                return characters;
            case 'environments':
                return environments;
            case 'scenes':
                return scenes;
            case 'all':
            default:
                return allItems;
        }
    }, [filter, characters, environments, scenes]);

    return (
        <div className="space-y-8">
            <PageHeader title="Gallery" subtitle="Browse all your creations" />
            
            <Card className="p-4">
                <div className="flex flex-wrap gap-2">
                    <FilterButton label="All" type="all" activeFilter={filter} onClick={setFilter} />
                    <FilterButton label="Characters" type="characters" activeFilter={filter} onClick={setFilter} />
                    <FilterButton label="Environments" type="environments" activeFilter={filter} onClick={setFilter} />
                    <FilterButton label="Scenes" type="scenes" activeFilter={filter} onClick={setFilter} />
                </div>
            </Card>

            {filteredItems.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                    {filteredItems.map(item => (
                        <div key={item.id} className="aspect-square bg-gray-800 rounded-lg overflow-hidden group relative">
                            {item.imageUrl && <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover"/>}
                            <div className="absolute inset-0 bg-black/70 p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end">
                                <p className="text-sm font-bold text-white truncate">{item.name}</p>
                                <p className="text-xs text-gray-300 line-clamp-2">{'description' in item ? item.description : ('prompt' in item ? item.prompt : '')}</p>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <Card className="text-center py-20">
                    <p className="text-gray-400">No items found for this filter.</p>
                </Card>
            )}
        </div>
    );
};

export default Gallery;
