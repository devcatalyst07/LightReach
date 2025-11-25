import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

interface SurveyConfigProps {
  surveyName: string;
  onSurveyNameChange: (name: string) => void;
  frequency: string;
  onFrequencyChange: (frequency: string) => void;
  models: string;
  onModelsChange: (models: string) => void;
}

export const SurveyConfig: React.FC<SurveyConfigProps> = ({ 
  surveyName, 
  onSurveyNameChange,
  frequency,
  onFrequencyChange,
  models,
  onModelsChange
}) => {
  const [showFrequencyDropdown, setShowFrequencyDropdown] = useState(false);
  const [showModelsDropdown, setShowModelsDropdown] = useState(false);
  
  const frequencyRef = useRef<HTMLDivElement>(null);
  const modelsRef = useRef<HTMLDivElement>(null);

  const frequencyOptions = ["Weekly", "Monthly", "Quarterly", "Yearly"];
  const modelsOptions = ["1 model", "2 different models", "3 different models", "4 different models", "5 different models"];

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (frequencyRef.current && !frequencyRef.current.contains(event.target as Node)) {
        setShowFrequencyDropdown(false);
      }
      if (modelsRef.current && !modelsRef.current.contains(event.target as Node)) {
        setShowModelsDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSurveyNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onSurveyNameChange(e.target.value);
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="mb-4">
        <label className="block text-xs font-medium text-gray-500 mb-2">Survey name</label>
        <input 
          type="text"
          value={surveyName}
          onChange={handleSurveyNameChange}
          placeholder="Enter survey name"
          className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div className="flex items-center gap-3 bg-orange-50 border border-orange-200 rounded-lg px-4 py-3 mb-4">
        <span className="text-orange-600">📅</span>
        <span className="text-sm text-gray-700">
          Weekly runs: <span className="font-semibold">$200</span> / month
        </span>
        <div className="ml-auto flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
          <span className="text-sm text-gray-700">Live cost</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Survey Frequency Dropdown */}
        <div ref={frequencyRef} className="relative">
          <div 
            onClick={() => setShowFrequencyDropdown(!showFrequencyDropdown)}
            className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-md cursor-pointer hover:bg-gray-50"
          >
            <span className="w-2 h-2 rounded-full bg-gray-400"></span>
            <span className="text-sm text-gray-700 flex-1">{frequency}</span>
            <ChevronDown size={16} className="text-gray-400" />
          </div>
          <div className="text-xs text-gray-500 mt-1 px-3">Survey frequency</div>
          
          {showFrequencyDropdown && (
            <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg">
              {frequencyOptions.map((option) => (
                <div
                  key={option}
                  onClick={() => {
                    onFrequencyChange(option);
                    setShowFrequencyDropdown(false);
                  }}
                  className={`px-3 py-2 text-sm cursor-pointer hover:bg-gray-50 ${
                    frequency === option ? 'bg-blue-50 text-blue-600' : 'text-gray-700'
                  }`}
                >
                  {option}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Models Dropdown */}
        <div ref={modelsRef} className="relative">
          <div 
            onClick={() => setShowModelsDropdown(!showModelsDropdown)}
            className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-md cursor-pointer hover:bg-gray-50"
          >
            <span className="text-sm text-gray-700 flex-1">{models}</span>
            <ChevronDown size={16} className="text-gray-400" />
          </div>
          <div className="text-xs text-gray-500 mt-1 px-3">Used for queries</div>
          
          {showModelsDropdown && (
            <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg">
              {modelsOptions.map((option) => (
                <div
                  key={option}
                  onClick={() => {
                    onModelsChange(option);
                    setShowModelsDropdown(false);
                  }}
                  className={`px-3 py-2 text-sm cursor-pointer hover:bg-gray-50 ${
                    models === option ? 'bg-blue-50 text-blue-600' : 'text-gray-700'
                  }`}
                >
                  {option}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};