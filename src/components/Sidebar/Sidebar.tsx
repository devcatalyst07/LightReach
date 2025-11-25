import React from 'react';
import { Plus, Search, LayoutDashboard, Bell, Settings, User, Folder } from 'lucide-react';
import { SidebarItem } from './SidebarItem';

export const Sidebar: React.FC = () => (
  <div className="w-full lg:w-48 bg-white border-r border-gray-200 flex flex-col lg:h-screen">
    <nav className="p-4 space-y-1 flex lg:flex-col flex-row overflow-x-auto lg:overflow-x-visible">
      <SidebarItem icon={<LayoutDashboard size={18} />} label="Dashboard" to="/" />
      <SidebarItem icon={<Bell size={18} />} label="Alerts" to="/alerts" />
      <SidebarItem icon={<User size={18} />} label="Members" to="/members" />
      <SidebarItem icon={<Settings size={18} />} label="Settings" to="/settings" />
    </nav>

    <div className="hidden lg:block mt-6 px-4 flex-1">
      <div className="flex items-center justify-between text-xs font-medium text-gray-500 mb-2">
        <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">Projects</span>
        <button className="text-gray-400 hover:text-gray-600 p-1">
          <Search size={14} />
        </button>
        <button className="text-gray-400 hover:text-gray-600 p-1">
          <Plus size={14} />
        </button>
      </div>
      
      <div className="mt-2">
        <SidebarItem icon={<Folder size={18} />} label="All Surveys" to="/projects" />
      </div>
    </div>

    <div className="hidden lg:block p-4 border-t border-gray-200">
      <SidebarItem icon="💬" label="Support" to="/support" />
    </div>
  </div>
);