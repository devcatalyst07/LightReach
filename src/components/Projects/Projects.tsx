import React, { useState } from 'react';
import { Folder, Search, Plus } from 'lucide-react';

interface Survey {
  id: string;
  title: string;
  createdAt: string;
  questionsCount: number;
  responses: number;
}

interface ProjectsProps {
  surveys: Survey[];
  onSurveyClick: (surveyId: string) => void;
  onNewSurvey: () => void;
}

export const Projects: React.FC<ProjectsProps> = ({ surveys, onSurveyClick, onNewSurvey }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSurveys = surveys.filter(survey =>
    survey.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">Projects</h1>
        <button 
          onClick={onNewSurvey}
          className="flex items-center gap-2 px-4 py-2 bg-black text-white text-sm font-medium rounded-md hover:bg-gray-800 transition-colors"
        >
          <Plus size={16} />
          New Survey
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative mb-4 md:mb-6">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
        <input
          type="text"
          placeholder="Search surveys..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      {/* Surveys List */}
      {filteredSurveys.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
          <Folder className="mx-auto text-gray-400 mb-3" size={48} />
          <p className="text-gray-600 mb-2">
            {searchTerm ? 'No surveys found' : 'No surveys yet'}
          </p>
          <p className="text-sm text-gray-500">
            {searchTerm ? 'Try a different search term' : 'Create your first survey to get started'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSurveys.map((survey) => (
            <div
              key={survey.id}
              onClick={() => onSurveyClick(survey.id)}
              className="bg-white border border-gray-200 rounded-lg p-5 hover:shadow-md hover:border-gray-300 transition-all cursor-pointer"
            >
              <div className="flex items-start justify-between mb-3">
                <Folder className="text-blue-500" size={24} />
                <span className="text-xs text-gray-500">{survey.createdAt}</span>
              </div>
              
              <h3 className="font-semibold text-gray-900 mb-2 truncate">
                {survey.title}
              </h3>
              
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <span>{survey.questionsCount} questions</span>
                <span>•</span>
                <span>{survey.responses} responses</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};