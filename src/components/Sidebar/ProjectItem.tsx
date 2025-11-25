import React from 'react';
import { ProjectItemProps } from '../../../types';

export const ProjectItem: React.FC<ProjectItemProps> = ({ name, icon, active = false }) => (
  <div className={`flex items-center gap-2 px-3 py-1.5 text-sm rounded cursor-pointer transition-colors ${
    active ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'
  }`}>
    {icon && <span className="text-xs">{icon}</span>}
    <span>{name}</span>
  </div>
);