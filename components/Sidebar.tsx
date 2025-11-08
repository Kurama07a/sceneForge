
import React from 'react';
import { Page } from '../types';
import DashboardIcon from './icons/DashboardIcon';
import CharactersIcon from './icons/CharactersIcon';
import EnvironmentsIcon from './icons/EnvironmentsIcon';
import ScenesIcon from './icons/ScenesIcon';
import GalleryIcon from './icons/GalleryIcon';
import SettingsIcon from './icons/SettingsIcon';
import Logo from './icons/Logo';

interface SidebarProps {
  currentPage: Page;
  setPage: (page: Page) => void;
}

const navItems = [
    { page: Page.DASHBOARD, label: 'Dashboard', icon: <DashboardIcon /> },
    { page: Page.CHARACTERS, label: 'Characters', icon: <CharactersIcon /> },
    { page: Page.ENVIRONMENTS, label: 'Environments', icon: <EnvironmentsIcon /> },
    { page: Page.SCENES, label: 'Scenes', icon: <ScenesIcon /> },
    { page: Page.GALLERY, label: 'Gallery', icon: <GalleryIcon /> },
    { page: Page.SETTINGS, label: 'Settings', icon: <SettingsIcon /> },
]

const NavItem: React.FC<{
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  onClick: () => void;
}> = ({ icon, label, isActive, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-md transition-colors duration-200 text-sm ${
        isActive
          ? 'bg-gray-800 text-white'
          : 'text-gray-400 hover:bg-gray-800/50 hover:text-white'
      }`}
    >
      {/* FIX: Cast icon to ReactElement<any> to allow passing className prop */}
      {React.cloneElement(icon as React.ReactElement<any>, { className: 'w-5 h-5' })}
      <span className="font-medium">{label}</span>
    </button>
  );
};

const Sidebar: React.FC<SidebarProps> = ({ currentPage, setPage }) => {
  return (
    <aside className="w-60 bg-black border-r border-gray-800 p-4 flex-shrink-0 flex flex-col h-screen">
      <div className="flex items-center gap-2 mb-8 px-2 h-10">
        <Logo className="w-8 h-8"/>
        <h1 className="text-xl font-bold text-white">
          SceneForge
        </h1>
      </div>
      <nav className="flex flex-col gap-1.5">
        {navItems.map(item => (
            <NavItem
                key={item.page}
                icon={item.icon}
                label={item.label}
                isActive={currentPage === item.page}
                onClick={() => setPage(item.page)}
            />
        ))}
      </nav>
      <div className="mt-auto bg-gray-900/70 p-4 rounded-lg">
        <h4 className="font-semibold text-white text-sm">Quick Tip</h4>
        <p className="text-xs text-gray-400 mt-1">
            Your Gemini API key is loaded securely. Go to settings to add it if you haven't already.
        </p>
        <button onClick={() => setPage(Page.SETTINGS)} className="text-xs font-semibold text-white mt-3 bg-gray-700 w-full py-1.5 rounded-md hover:bg-gray-600">
            Go to Settings
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;