
import React from 'react';
import Sidebar from './Sidebar';
import { Page } from '../types';
import TopBar from './TopBar';

interface LayoutProps {
  children: React.ReactNode;
  currentPage: Page;
  setPage: (page: Page) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, currentPage, setPage }) => {
  return (
    <div className="min-h-screen w-full flex bg-black text-gray-200 antialiased">
      <Sidebar currentPage={currentPage} setPage={setPage} />
      <div className="flex-1 flex flex-col h-screen">
        <TopBar />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
