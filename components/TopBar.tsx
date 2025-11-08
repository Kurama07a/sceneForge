
import React from 'react';
import SearchIcon from './icons/SearchIcon';
import UserCircleIcon from './icons/UserCircleIcon';

const TopBar: React.FC = () => {
  return (
    <header className="h-16 flex-shrink-0 bg-black border-b border-gray-800 flex items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="relative w-full max-w-xs">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <SearchIcon className="w-5 h-5 text-gray-500" />
            </div>
            <input
                type="text"
                placeholder="Search your creations..."
                className="w-full bg-gray-900 border border-gray-700 rounded-md pl-10 pr-4 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-600 focus:border-gray-600"
            />
        </div>
        <div>
            <UserCircleIcon className="w-8 h-8 text-gray-400" />
        </div>
    </header>
  );
};

export default TopBar;
