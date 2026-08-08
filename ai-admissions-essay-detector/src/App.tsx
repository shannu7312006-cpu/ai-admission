import React, { useState, useEffect } from 'react';
import { Header, ActiveTab } from './components/Header';
import { WeightTunerModal } from './components/WeightTunerModal';
import { HeroSection } from './features/landing/HeroSection';
import { EssayInput } from './features/analyzer/EssayInput';
import { EssayHighlighter } from './features/analyzer/EssayHighlighter';
import { SentenceInspector } from './features/analyzer/SentenceInspector';
import { OverviewCards } from './features/dashboard/OverviewCards';
import { BurstinessChart } from './features/dashboard/BurstinessChart';
import { FeatureRadarChart } from './features/dashboard/FeatureRadarChart';
import { DistributionChart } from './features/dashboard/DistributionChart';
import { EvaluationDashboard } from './features/evaluation/EvaluationDashboard';
import { DatasetExplorer } from './features/dataset/DatasetExplorer';
import { HonestReporting } from './features/results/HonestReporting';
import { DocumentationViewer } from './features/docs/DocumentationViewer';

import { EssayAnalysisReport, FeatureWeights } from './types';
import { analyzeEssay, DEFAULT_WEIGHTS } from './lib/scorer';
import { SAMPLE_ESSAYS, SampleEssay } from './data/sampleEssays';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('analyzer');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);
  const [weights, setWeights] = useState<FeatureWeights>(DEFAULT_WEIGHTS);
  const [isWeightTunerOpen, setIsWeightTunerOpen] = useState<boolean>(false);

  // Analyzer state
  const defaultSample = SAMPLE_ESSAYS[0]; // Human Ivy League Essay
  const [essayText, setEssayText] = useState<string>(defaultSample.text);
  const [essayReport, setEssayReport] = useState<EssayAnalysisReport | null>(null);
  const [selectedSentenceIndex, setSelectedSentenceIndex] = useState<number | null>(0);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);

  // Sync Dark Mode class
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Initial analysis on load
  useEffect(() => {
    handleRunAnalysis(defaultSample.text, weights);
  }, []);

  const handleRunAnalysis = (textToAnalyze: string = essayText, activeWeights: FeatureWeights = weights) => {
    if (!textToAnalyze.trim()) return;
    setIsAnalyzing(true);

    setTimeout(() => {
      const report = analyzeEssay(textToAnalyze, activeWeights);
      setEssayReport(report);
      setSelectedSentenceIndex(report.sentences.length > 0 ? 0 : null);
      setIsAnalyzing(false);
    }, 250);
  };

  const handleLoadSample = (sample: SampleEssay) => {
    setEssayText(sample.text);
    handleRunAnalysis(sample.text, weights);
  };

  const handleWeightsUpdate = (newWeights: FeatureWeights) => {
    setWeights(newWeights);
    if (essayText.trim()) {
      handleRunAnalysis(essayText, newWeights);
    }
  };

  const selectedSentence =
    essayReport && selectedSentenceIndex !== null
      ? essayReport.sentences[selectedSentenceIndex] || null
      : null;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans transition-colors duration-200 selection:bg-cyan-500 selection:text-slate-950">
      {/* Top Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenWeightTuner={() => setIsWeightTunerOpen(true)}
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
      />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
        
        {/* Tab 1: Essay Analyzer & Dashboard */}
        {activeTab === 'analyzer' && (
          <div className="space-y-8 animate-fade-in">
            
            {/* Landing Hero Section with 3D Neural Core */}
            <HeroSection
              onStartAnalysis={() => {
                const el = document.getElementById('essay-input-section');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              onExploreEvaluation={() => setActiveTab('evaluation')}
            />

            {/* KPI Cards */}
            {essayReport && <OverviewCards summary={essayReport.summary} />}

            {/* Input & Inspector Split */}
            <div id="essay-input-section" className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Left 2 Columns: Input & Highlighter */}
              <div className="lg:col-span-2 space-y-6">
                <EssayInput
                  essayText={essayText}
                  setEssayText={setEssayText}
                  onAnalyze={() => handleRunAnalysis(essayText, weights)}
                  isAnalyzing={isAnalyzing}
                  onLoadSample={handleLoadSample}
                />

                {essayReport && (
                  <EssayHighlighter
                    sentences={essayReport.sentences}
                    selectedSentenceIndex={selectedSentenceIndex}
                    onSelectSentence={setSelectedSentenceIndex}
                  />
                )}
              </div>

              {/* Right 1 Column: Evidence Inspector Panel */}
              <div className="lg:col-span-1">
                <div className="sticky top-20">
                  <SentenceInspector
                    sentence={selectedSentence}
                    onClose={() => setSelectedSentenceIndex(null)}
                  />
                </div>
              </div>
            </div>

            {/* Dashboard Visualizations Grid */}
            {essayReport && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
                <div className="md:col-span-2">
                  <BurstinessChart sentences={essayReport.sentences} />
                </div>
                <div className="md:col-span-1">
                  <DistributionChart summary={essayReport.summary} />
                </div>
                <div className="md:col-span-3">
                  <FeatureRadarChart summary={essayReport.summary} />
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Evaluation Suite */}
        {activeTab === 'evaluation' && (
          <EvaluationDashboard weights={weights} />
        )}

        {/* Tab 3: Dataset Explorer */}
        {activeTab === 'dataset' && (
          <DatasetExplorer
            onSelectEssayForAnalysis={(content) => {
              setEssayText(content);
              setActiveTab('analyzer');
              handleRunAnalysis(content, weights);
            }}
          />
        )}

        {/* Tab 4: Honest Reporting (/results) */}
        {activeTab === 'results' && (
          <HonestReporting />
        )}

        {/* Tab 5: System Documentation */}
        {activeTab === 'docs' && (
          <DocumentationViewer />
        )}
      </main>

      {/* Weight Tuner Modal */}
      <WeightTunerModal
        isOpen={isWeightTunerOpen}
        onClose={() => setIsWeightTunerOpen(false)}
        weights={weights}
        onUpdateWeights={handleWeightsUpdate}
      />
    </div>
  );
}

