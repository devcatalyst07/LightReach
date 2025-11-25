import React, { useState, useCallback } from 'react';
import { Routes, Route, Outlet, useNavigate } from 'react-router-dom';
import { Sidebar } from './components/Sidebar/Sidebar';
import { SurveyConfig } from './components/SurveyConfig/SurveyConfig';
import { QuestionsPanel } from './components/Questions/QuestionsPanel';
import { Projects } from './components/Projects/Projects';
import { SurveyResponse } from './components/Projects/SurveyResponse';
import { Alerts } from './components/Alerts/Alerts';
import { Members } from './components/Members/Members';
import { Settings } from './components/Settings/Settings';

// Other pages
const SupportPage = () => <div>Support Page</div>;

interface Alert {
  id: string;
  message: string;
  timestamp: string;
  type: 'success' | 'info' | 'warning';
  read: boolean;
}

interface Survey {
  id: string;
  title: string;
  createdAt: string;
  questionsCount: number;
  responses: number;
  questions: { id: string; text: string }[];
  frequency: string;
  models: string;
}

interface DashboardProps {
  surveyName: string;
  onSurveyNameChange: (name: string) => void;
  frequency: string;
  onFrequencyChange: (frequency: string) => void;
  models: string;
  onModelsChange: (models: string) => void;
  onFinishAndSave: () => void;
}

// Dashboard component
const Dashboard: React.FC<DashboardProps> = ({ 
  surveyName, 
  onSurveyNameChange, 
  frequency,
  onFrequencyChange,
  models,
  onModelsChange,
  onFinishAndSave 
}) => {
  const isSaveDisabled = !surveyName.trim();

  return (
    <>
      <h1 className="text-xl md:text-2xl font-semibold text-gray-900 mb-6 md:mb-8">Review & refine</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        <div className="space-y-4 md:space-y-6">
          <SurveyConfig 
            surveyName={surveyName} 
            onSurveyNameChange={onSurveyNameChange}
            frequency={frequency}
            onFrequencyChange={onFrequencyChange}
            models={models}
            onModelsChange={onModelsChange}
          />

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-6 border-t border-gray-200">
            <button className="flex items-center justify-center gap-2 text-sm text-gray-600 hover:text-gray-900 px-4 py-2 hover:bg-white rounded-md transition-colors">
              <span>←</span>
              <span>Go back</span>
            </button>
            <button
              onClick={onFinishAndSave}
              disabled={isSaveDisabled}
              className={`flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-medium rounded-md transition-colors ${
                isSaveDisabled
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-black text-white hover:bg-gray-800'
              }`}
            >
              <span>Finish & save</span>
              <span>→</span>
            </button>
          </div>
        </div>

        <div className="order-first lg:order-last">
          <QuestionsPanel />
        </div>
      </div>
    </>
  );
};

// Main App Component
export default function App() {
  const [surveyName, setSurveyName] = useState("");
  const [frequency, setFrequency] = useState("Weekly");
  const [models, setModels] = useState("2 different models");
  const [showModal, setShowModal] = useState(false);
  const [savedSurveys, setSavedSurveys] = useState<Survey[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [theme, setTheme] = useState<'light' | 'dark' | 'system'>('light');
  const navigate = useNavigate();

  const handleSurveyNameChange = useCallback((name: string) => {
    setSurveyName(name);
  }, []);

  const handleFrequencyChange = useCallback((freq: string) => {
    setFrequency(freq);
  }, []);

  const handleModelsChange = useCallback((model: string) => {
    setModels(model);
  }, []);

  const handleFinishAndSave = useCallback(() => {
    if (!surveyName.trim()) return;

    const mockQuestions = [
      { id: '1', text: 'How is the new pricing for baked.design perceived by startup founders?' },
      { id: '2', text: 'Is the value proposition of the new "Pro" tier clear?' },
      { id: '3', text: 'What are the main points of confusion or criticism regarding the new pricing?' },
      { id: '4', text: 'How does our new pricing compare to agencies like MetaLab?' },
      { id: '5', text: 'Are customers mentioning features they feel are missing from the tiers?' }
    ];

    const now = new Date();
    const timestamp = now.toLocaleString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    const newSurvey: Survey = {
      id: Date.now().toString(),
      title: surveyName,
      createdAt: now.toLocaleDateString(),
      questionsCount: mockQuestions.length,
      responses: 0,
      questions: mockQuestions,
      frequency: frequency,
      models: models
    };

    // Create alert notification
    const newAlert: Alert = {
      id: Date.now().toString(),
      message: `You just created new survey "${surveyName}" at ${timestamp}`,
      timestamp: timestamp,
      type: 'success',
      read: false
    };

    setSavedSurveys(prev => [...prev, newSurvey]);
    setAlerts(prev => [newAlert, ...prev]);
    setShowModal(true);
  }, [surveyName, frequency, models]);

  const handleModalClose = useCallback(() => {
    setShowModal(false);
    setSurveyName("");
    setFrequency("Weekly");
    setModels("2 different models");
    navigate('/projects');
  }, [navigate]);

  const handleSurveyClick = useCallback((surveyId: string) => {
    navigate(`/projects/${surveyId}`);
  }, [navigate]);

  const handleNewSurvey = useCallback(() => {
    navigate('/');
  }, [navigate]);

  const handleMarkAsRead = useCallback((alertId: string) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === alertId ? { ...alert, read: true } : alert
    ));
  }, []);

  const handleClearAllAlerts = useCallback(() => {
    setAlerts([]);
  }, []);

  const handleThemeChange = useCallback((newTheme: 'light' | 'dark' | 'system') => {
    setTheme(newTheme);
    // Here you would typically apply the theme to the document
    // For now, we'll just store it in state
  }, []);

  return (
    <div className="flex flex-col lg:flex-row h-screen bg-gray-50 overflow-hidden">
      <Sidebar />

      <main className="flex-1 overflow-auto">
        <div className="max-w-7xl mx-auto p-4 sm:p-6 md:p-8">
          <Routes>
            <Route 
              path="/" 
              element={
                <Dashboard 
                  surveyName={surveyName}
                  onSurveyNameChange={handleSurveyNameChange}
                  frequency={frequency}
                  onFrequencyChange={handleFrequencyChange}
                  models={models}
                  onModelsChange={handleModelsChange}
                  onFinishAndSave={handleFinishAndSave}
                />
              } 
            />
            <Route path="/alerts" element={
              <Alerts 
                alerts={alerts}
                onMarkAsRead={handleMarkAsRead}
                onClearAll={handleClearAllAlerts}
              />
            } />
            <Route path="/members" element={<Members totalSurveys={savedSurveys.length} />} />
            <Route path="/settings" element={
              <Settings 
                theme={theme}
                onThemeChange={handleThemeChange}
              />
            } />
            <Route path="/support" element={<SupportPage />} />
            <Route 
              path="/projects" 
              element={
                <Projects 
                  surveys={savedSurveys} 
                  onSurveyClick={handleSurveyClick} 
                  onNewSurvey={handleNewSurvey} 
                />
              } 
            />
            <Route 
              path="/projects/:surveyId" 
              element={
                <SurveyResponse 
                  survey={savedSurveys.find(s => s.id === window.location.pathname.split('/')[2]) || null} 
                />
              } 
            />
          </Routes>
        </div>
      </main>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl p-6 sm:p-8 max-w-md w-full mx-4 animate-fadeIn">
            <div className="text-center">
              <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-4">
                <svg className="h-8 w-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                </svg>
              </div>

              <h3 className="text-xl font-semibold text-gray-900 mb-2">Success!</h3>
              <p className="text-gray-600 mb-6">Your survey has been saved successfully.</p>

              <button
                onClick={handleModalClose}
                className="w-full px-6 py-3 bg-black text-white font-medium rounded-md hover:bg-gray-800 transition-colors"
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}