import React from 'react';
import { User, Mail, Calendar, FileText } from 'lucide-react';

interface MembersProps {
  totalSurveys: number;
}

export const Members: React.FC<MembersProps> = ({ totalSurveys }) => {
  // Mock user data - replace with actual user data
  const user = {
    name: 'Jonathan Tweneboah',
    email: 'jonathan.tweneboah@gmail.com',
    role: 'Admin',
    joinedDate: 'January 15, 2025',
    avatar: null
  };

  return (
    <div>
      <h1 className="text-xl md:text-2xl font-semibold text-gray-900 mb-6 md:mb-8">Members</h1>

      <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6 max-w-2xl">
        <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
          {/* Avatar */}
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-xl sm:text-2xl font-semibold mx-auto sm:mx-0">
            {user.name.split(' ').map(n => n[0]).join('')}
          </div>

          {/* User Info */}
          <div className="flex-1 w-full text-center sm:text-left">
            <div className="flex items-center gap-3 mb-2">
              <h2 className="text-xl font-semibold text-gray-900">{user.name}</h2>
              <span className="px-2.5 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full">
                {user.role}
              </span>
            </div>

            <div className="space-y-3 mt-4">
              <div className="flex items-center gap-3 text-gray-600">
                <Mail size={18} className="text-gray-400" />
                <span className="text-sm">{user.email}</span>
              </div>

              <div className="flex items-center gap-3 text-gray-600">
                <Calendar size={18} className="text-gray-400" />
                <span className="text-sm">Joined {user.joinedDate}</span>
              </div>

              <div className="flex items-center gap-3 text-gray-600">
                <FileText size={18} className="text-gray-400" />
                <span className="text-sm">
                  <strong className="text-gray-900">{totalSurveys}</strong> total surveys created
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-200">
          <div className="text-center">
            <div className="text-2xl font-semibold text-gray-900">{totalSurveys}</div>
            <div className="text-sm text-gray-500 mt-1">Surveys</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-semibold text-gray-900">0</div>
            <div className="text-sm text-gray-500 mt-1">Active</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-semibold text-gray-900">0</div>
            <div className="text-sm text-gray-500 mt-1">Responses</div>
          </div>
        </div>
      </div>

      {/* Team Members Section */}
      <div className="mt-8">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Team Members</h2>
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="text-center py-8 text-gray-500">
            <User size={48} className="mx-auto text-gray-400 mb-3" />
            <p>No other team members yet</p>
            <button className="mt-4 px-4 py-2 bg-black text-white text-sm font-medium rounded-md hover:bg-gray-800 transition-colors">
              Invite Members
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};