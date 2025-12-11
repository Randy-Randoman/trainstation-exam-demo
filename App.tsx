import React, { useState } from 'react';
import { LabConsole } from './components/LabConsole';
import { ExpertPortal } from './components/ExpertPortal';
import { OnboardingFlow } from './components/OnboardingFlow';
import { ViewState } from './types';
import { Hexagon, Users, TestTube2, Briefcase } from 'lucide-react';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>('lab');

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-100 selection:text-blue-900">
      
      {/* Top Navigation Bar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0 flex items-center space-x-2">
                <div className="bg-slate-900 p-1.5 rounded-lg">
                    <Hexagon size={20} className="text-white" fill="currentColor" />
                </div>
                <span className="font-bold text-xl tracking-tight text-slate-900">TrainStation</span>
              </div>
              <div className="hidden md:ml-10 md:flex md:space-x-8">
                {/* Proto-Nav: Switching personas */}
                <button
                    onClick={() => setCurrentView('lab')}
                    className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors ${
                    currentView === 'lab'
                        ? 'border-slate-900 text-slate-900'
                        : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                    }`}
                >
                    <TestTube2 size={16} className="mr-2" /> Lab Console
                </button>
                <button
                    onClick={() => setCurrentView('expert')}
                    className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors ${
                    currentView === 'expert'
                        ? 'border-slate-900 text-slate-900'
                        : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                    }`}
                >
                    <Briefcase size={16} className="mr-2" /> Expert Portal
                </button>
                 <button
                    onClick={() => setCurrentView('onboarding')}
                    className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors ${
                    currentView === 'onboarding'
                        ? 'border-slate-900 text-slate-900'
                        : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                    }`}
                >
                    <Users size={16} className="mr-2" /> Onboarding Flow
                </button>
              </div>
            </div>
            <div className="flex items-center">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
                Prototype v0.1
              </span>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {currentView === 'lab' && <LabConsole />}
          {currentView === 'expert' && <ExpertPortal />}
          {currentView === 'onboarding' && <OnboardingFlow />}
        </div>
      </main>

    </div>
  );
}
