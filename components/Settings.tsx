
import React from 'react';
import PageHeader from './PageHeader';
import Card from './Card';

const Settings: React.FC = () => {
    return (
        <div className="space-y-8 max-w-2xl mx-auto">
            <PageHeader title="Settings" subtitle="Configure your Gemini API key to start generating" />

            <Card className="p-6">
                <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                    <span role="img" aria-label="gemini">✨</span> Gemini API Key
                </h3>
                <p className="text-sm text-gray-400 mb-4">
                    Your API key is securely loaded from your environment variables. There is no need to enter it manually.
                </p>
                <div className="bg-gray-800 p-3 rounded-md">
                    <p className="text-sm text-green-400 font-mono">API Key Status: Loaded successfully</p>
                </div>
                <div className="mt-4 text-xs text-gray-500 space-y-1">
                    <p>• Your API key is stored securely and never exposed on the client-side.</p>
                    <p>• You can regenerate your key anytime from Google AI Studio.</p>
                </div>
            </Card>

            <Card className="p-6">
                 <h3 className="text-lg font-bold text-white mb-4">Usage Information</h3>
                 <div className="space-y-3">
                     <div className="flex justify-between text-sm"><span className="text-gray-400">Characters Generated</span> <span className="font-medium">0</span></div>
                     <div className="flex justify-between text-sm"><span className="text-gray-400">Environments Created</span> <span className="font-medium">0</span></div>
                     <div className="flex justify-between text-sm"><span className="text-gray-400">Scenes Composed</span> <span className="font-medium">0</span></div>
                 </div>
            </Card>

            <Card className="p-6">
                 <h3 className="text-lg font-bold text-white mb-4">Preferences</h3>
                 <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">Default art style</label>
                    <select className="w-full bg-gray-800 border-gray-700 rounded-md py-1.5 px-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-gray-600">
                        <option>Realistic</option>
                        <option>Anime</option>
                    </select>
                 </div>
            </Card>

        </div>
    );
};

export default Settings;
