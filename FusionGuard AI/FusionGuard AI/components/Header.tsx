
import React from 'react';
import { Page } from '../types';
import { BellIcon } from './Icons';

interface HeaderProps {
  currentPage: Page;
  onToggleSidebar: () => void;
}

const Header: React.FC<HeaderProps> = ({ currentPage, onToggleSidebar }) => {
  return (
    <header className="h-16 border-b border-white/5 bg-[#1F2121]/50 backdrop-blur-sm flex items-center justify-between px-8 z-10">
      <div className="flex items-center gap-4">
        <button 
          onClick={onToggleSidebar}
          className="p-2 hover:bg-white/5 rounded-lg text-gray-400"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
          </svg>
        </button>
        <h1 className="text-lg font-semibold capitalize text-white">
          {currentPage.toLowerCase().replace('_', ' ')}
        </h1>
      </div>

      <div className="flex items-center gap-6">
        <div className="relative group">
          <button className="p-2 text-gray-400 hover:text-white transition-colors relative">
            <BellIcon className="w-6 h-6" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-[#FF5459] rounded-full ring-2 ring-[#1F2121]" />
          </button>
        </div>
        
        <div className="h-8 w-[1px] bg-white/10" />
        
        <button className="flex items-center gap-2 group">
          <span className="text-sm text-gray-400 group-hover:text-white transition-colors">v1.0 (BERT Ensemble)</span>
          <div className="px-2 py-0.5 rounded-full bg-[#32B8C6]/10 text-[#32B8C6] text-[10px] font-bold border border-[#32B8C6]/20">
            STABLE
          </div>
        </button>
      </div>
    </header>
  );
};

export default Header;
