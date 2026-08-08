import React from 'react';
import { 
  FileText, 
  BarChart2, 
  Database, 
  AlertTriangle, 
  BookOpen, 
  Sliders, 
  Sun, 
  Moon, 
  Sparkles,
  Cpu
} from 'lucide-react';

export type ActiveTab = 'analyzer' | 'evaluation' | 'dataset' | 'results' | 'docs';

interface HeaderProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  onOpenWeightTuner: () => void;
  isDarkMode: boolean;
  setIsDarkMode: (val: boolean | ((prev: boolean) => boolean)) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onOpenWeightTuner,
  isDarkMode,
  setIsDarkMode,
}) => {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-2xl transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Brand & Logo */}
          <div className="flex items-center space-x-3 cursor-pointer group" onClick={() => setActiveTab('analyzer')}>
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-cyan-400 flex items-center justify-center text-white shadow-lg shadow-indigo-500/30 group-hover:scale-105 transition-transform duration-300">
              <Cpu className="w-5 h-5 text-cyan-200" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base sm:text-lg font-black text-white tracking-tight flex items-center gap-1.5">
                  <span>AI Admissions Essay Detector</span>
                </h1>
                <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-indigo-500/20 text-cyan-300 border border-indigo-500/30">
                  Deterministic NLP
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-sans hidden sm:block">
                Sentence-level evidence engine • Zero LLM decision dependencies
              </p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="hidden md:flex items-center space-x-1.5 p-1 rounded-2xl bg-slate-900/90 border border-slate-800/90 shadow-inner">
            <button
              id="nav-tab-analyzer"
              onClick={() => setActiveTab('analyzer')}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'analyzer'
                  ? 'bg-gradient-to-r from-indigo-600 to-cyan-500 text-white shadow-lg shadow-indigo-500/25 border border-indigo-400/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Analyzer & Dashboard</span>
            </button>

            <button
              id="nav-tab-evaluation"
              onClick={() => setActiveTab('evaluation')}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'evaluation'
                  ? 'bg-gradient-to-r from-indigo-600 to-cyan-500 text-white shadow-lg shadow-indigo-500/25 border border-indigo-400/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <BarChart2 className="w-4 h-4" />
              <span>Evaluation Suite</span>
            </button>

            <button
              id="nav-tab-dataset"
              onClick={() => setActiveTab('dataset')}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'dataset'
                  ? 'bg-gradient-to-r from-indigo-600 to-cyan-500 text-white shadow-lg shadow-indigo-500/25 border border-indigo-400/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Database className="w-4 h-4" />
              <span>Datasets</span>
            </button>

            <button
              id="nav-tab-results"
              onClick={() => setActiveTab('results')}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'results'
                  ? 'bg-gradient-to-r from-amber-600 to-amber-500 text-white shadow-lg shadow-amber-500/25 border border-amber-400/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              <span>Honest Reporting</span>
            </button>

            <button
              id="nav-tab-docs"
              onClick={() => setActiveTab('docs')}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'docs'
                  ? 'bg-gradient-to-r from-indigo-600 to-cyan-500 text-white shadow-lg shadow-indigo-500/25 border border-indigo-400/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Docs</span>
            </button>
          </nav>

          {/* Controls */}
          <div className="flex items-center space-x-2">
            <button
              id="btn-open-weights"
              onClick={onOpenWeightTuner}
              className="flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border border-slate-700/80 bg-slate-900/80 text-slate-200 hover:bg-slate-800 hover:border-indigo-500/50 transition cursor-pointer shadow-md"
              title="Tune Scoring Weights"
            >
              <Sliders className="w-3.5 h-3.5 text-cyan-400" />
              <span className="hidden sm:inline">Tuner Matrix</span>
            </button>

            <button
              id="btn-toggle-theme"
              onClick={() => setIsDarkMode(prev => !prev)}
              className="p-2 rounded-xl border border-slate-700/80 bg-slate-900/80 text-slate-200 hover:bg-slate-800 transition cursor-pointer"
              aria-label="Toggle Theme"
            >
              {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-400" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Row */}
        <div className="flex md:hidden overflow-x-auto py-2 space-x-1 border-t border-slate-800/80 scrollbar-none">
          <button
            onClick={() => setActiveTab('analyzer')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-xl whitespace-nowrap ${
              activeTab === 'analyzer' ? 'bg-indigo-600 text-white' : 'text-slate-400'
            }`}
          >
            Analyzer
          </button>
          <button
            onClick={() => setActiveTab('evaluation')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-xl whitespace-nowrap ${
              activeTab === 'evaluation' ? 'bg-indigo-600 text-white' : 'text-slate-400'
            }`}
          >
            Evaluation
          </button>
          <button
            onClick={() => setActiveTab('dataset')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-xl whitespace-nowrap ${
              activeTab === 'dataset' ? 'bg-indigo-600 text-white' : 'text-slate-400'
            }`}
          >
            Dataset
          </button>
          <button
            onClick={() => setActiveTab('results')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-xl whitespace-nowrap ${
              activeTab === 'results' ? 'bg-amber-600 text-white' : 'text-slate-400'
            }`}
          >
            Honest Reporting
          </button>
          <button
            onClick={() => setActiveTab('docs')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-xl whitespace-nowrap ${
              activeTab === 'docs' ? 'bg-indigo-600 text-white' : 'text-slate-400'
            }`}
          >
            Docs
          </button>
        </div>
      </div>
    </header>
  );
};

