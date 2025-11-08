
import React, { useState, useEffect } from 'react';
import { Page, Character, Environment, Scene, Creation } from '../types';
import { getCharacters } from '../services/storageService';
import { getEnvironments } from '../services/storageService';
import { getScenes } from '../services/storageService';
import Card from './Card';
import CharactersIcon from './icons/CharactersIcon';
import EnvironmentsIcon from './icons/EnvironmentsIcon';
import ComposeIcon from './icons/ComposeIcon';
// FIX: Added missing import for ScenesIcon
import ScenesIcon from './icons/ScenesIcon';

interface DashboardProps {
  setPage: (page: Page) => void;
}

const StatCard: React.FC<{ title: string; value: string | number; change?: string; icon: React.ReactNode }> = ({ title, value, change, icon }) => (
    <Card className="p-5">
        <div className="flex justify-between items-start">
            <div>
                <p className="text-sm text-gray-400">{title}</p>
                <p className="text-2xl font-bold text-white mt-1">{value}</p>
                {change && <p className="text-xs text-gray-500 mt-1">{change}</p>}
            </div>
            <div className="bg-gray-800 p-2 rounded-lg">
                {icon}
            </div>
        </div>
    </Card>
);

const QuickActionCard: React.FC<{ title: string; description: string; onClick: () => void; icon: React.ReactNode }> = ({ title, description, onClick, icon }) => (
    <Card onClick={onClick} className="p-5 cursor-pointer hover:bg-gray-800/80 transition-colors duration-200">
        <div className="flex items-start gap-4">
            <div className="text-gray-400 mt-1">
                {icon}
            </div>
            <div>
                <h3 className="font-semibold text-white">{title}</h3>
                <p className="text-sm text-gray-400 mt-1">{description}</p>
                <span className="text-sm font-semibold text-white mt-3 inline-block">Get started →</span>
            </div>
        </div>
    </Card>
);

const Dashboard: React.FC<DashboardProps> = ({ setPage }) => {
    const [characters, setCharacters] = useState<Character[]>([]);
    const [environments, setEnvironments] = useState<Environment[]>([]);
    const [scenes, setScenes] = useState<Scene[]>([]);
    const [recentCreations, setRecentCreations] = useState<Creation[]>([]);

    useEffect(() => {
        const loadData = async () => {
            const [chars, envs, scns] = await Promise.all([
                getCharacters(),
                getEnvironments(),
                getScenes()
            ]);
            setCharacters(chars);
            setEnvironments(envs);
            setScenes(scns);

            const allCreations = [...chars, ...envs, ...scns];
            allCreations.sort((a,b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
            setRecentCreations(allCreations.slice(0, 6));
        };
        loadData();
    }, []);

    return (
        <div className="w-full h-full space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-white">Welcome back!</h1>
                <p className="text-gray-400">Here's what's happening with your creations.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Total Characters" value={characters.length} icon={<CharactersIcon/>} />
                <StatCard title="Environments" value={environments.length} icon={<EnvironmentsIcon/>} />
                <StatCard title="Scenes Created" value={scenes.length} icon={<ScenesIcon/>} />
                <StatCard title="Total Generations" value={characters.length + environments.length + scenes.length} change="All time" icon={<ComposeIcon/>} />
            </div>

            <div>
                <h2 className="text-xl font-semibold text-white mb-4">Quick Actions</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <QuickActionCard title="Create Character" description="Generate a new character with AI." icon={<CharactersIcon className="w-8 h-8"/>} onClick={() => setPage(Page.CHARACTERS)} />
                    <QuickActionCard title="Create Environment" description="Design a new environment or scene." icon={<EnvironmentsIcon className="w-8 h-8"/>} onClick={() => setPage(Page.ENVIRONMENTS)} />
                    <QuickActionCard title="Compose Scene" description="Combine characters and environments." icon={<ComposeIcon className="w-8 h-8"/>} onClick={() => setPage(Page.SCENES)} />
                </div>
            </div>

             <div>
                <div className="flex justify-between items-center mb-4">
                     <h2 className="text-xl font-semibold text-white">Recent Creations</h2>
                     <button onClick={() => setPage(Page.GALLERY)} className="text-sm font-medium text-gray-300 hover:text-white">View all →</button>
                </div>
                {recentCreations.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                        {recentCreations.map(item => (
                            <div key={item.id} className="aspect-square bg-gray-800 rounded-lg overflow-hidden">
                                {item.imageUrl && <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover"/>}
                            </div>
                        ))}
                    </div>
                ) : (
                    <Card className="text-center py-12">
                        <p className="text-gray-400">You haven't generated any creations yet.</p>
                    </Card>
                )}
            </div>
        </div>
    );
};

export default Dashboard;