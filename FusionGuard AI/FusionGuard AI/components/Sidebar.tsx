
import React from 'react';
import { Page } from '../types';
import { ShieldIcon, DashboardIcon, SearchIcon, AnalyticsIcon, SettingsIcon } from './Icons';

interface SidebarProps {
  currentPage: Page;
  onPageChange: (page: Page) => void;
  isOpen: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ currentPage, onPageChange, isOpen }) => {
  const navItems = [
    { id: Page.DASHBOARD, label: 'Dashboard', icon: DashboardIcon },
    { id: Page.MODERATION, label: 'Content Review', icon: SearchIcon },
    { id: Page.ANALYTICS, label: 'Analytics', icon: AnalyticsIcon },
    { id: Page.ADMIN, label: 'Admin Panel', icon: ShieldIcon },
  ];

  return (
    <aside className={`bg-[#181A1A] border-r border-white/5 transition-all duration-300 ${isOpen ? 'w-64' : 'w-20'} flex flex-col overflow-hidden`}>
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-[#32B8C6] flex items-center justify-center text-white glow-teal">
          <ShieldIcon className="w-5 h-5" />
        </div>
        {isOpen && <span className="font-bold text-lg tracking-tight text-white">TamilGuard AI</span>}
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id)}
              className={`w-full flex items-center gap-4 px-3 py-3 rounded-xl transition-all ${
                isActive 
                ? 'bg-[#32B8C6]/10 text-[#32B8C6] border border-[#32B8C6]/20' 
                : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Icon className="w-5 h-5" />
              {isOpen && <span className="font-medium">{item.label}</span>}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/5">
        <div className={`flex items-center gap-3 ${!isOpen && 'justify-center'}`}>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#32B8C6] to-[#3B82F6]" />
          {isOpen && (
            <div className="flex flex-col">
              <span className="text-sm font-semibold">Admin User</span>
              <span className="text-xs text-gray-500">Enterprise Plan</span>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
