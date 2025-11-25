import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface Question {
  id: string;
  text: string;
}

interface SurveyData {
  id: string;
  title: string;
  questions: Question[];
  createdAt: string;
  frequency: string;
  models: string;
}

interface SurveyResponseProps {
  survey: SurveyData | null;
}

export const SurveyResponse: React.FC<SurveyResponseProps> = ({ survey }) => {
  const navigate = useNavigate();

  if (!survey) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">Survey not found</p>
        <button
          onClick={() => navigate('/projects')}
          className="mt-4 text-blue-600 hover:text-blue-700"
        >
          Back to Projects
        </button>
      </div>
    );
  }

  return (
    <div>
      <button
        onClick={() => navigate('/projects')}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
      >
        <ArrowLeft size={18} />
        <span>Back to Projects</span>
      </button>

      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">{survey.title}</h1>
        <div className="flex items-center gap-4 text-sm text-gray-600">
          <span>Created: {survey.createdAt}</span>
          <span>•</span>
          <span>Frequency: {survey.frequency}</span>
          <span>•</span>
          <span>Models: {survey.models}</span>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Survey Questions</h2>
        <div className="space-y-4">
          {survey.questions.map((question, index) => (
            <div key={question.id} className="flex gap-3">
              <span className="text-gray-500 font-medium">{index + 1}.</span>
              <p className="text-gray-700">{question.text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-blue-800">
          Response data will be collected based on your survey frequency settings.
        </p>
      </div>
    </div>
  );
};