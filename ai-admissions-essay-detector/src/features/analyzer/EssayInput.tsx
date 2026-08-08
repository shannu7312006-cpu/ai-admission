import React from 'react';
import { SAMPLE_ESSAYS, SampleEssay } from '../../data/sampleEssays';
import { Sparkles, Trash2, Clock, FileText, Hash, Layers, Zap } from 'lucide-react';

interface EssayInputProps {
  essayText: string;
  setEssayText: (text: string) => void;
  onAnalyze: () => void;
  isAnalyzing: boolean;
  onLoadSample: (sample: SampleEssay) => void;
}

export const EssayInput: React.FC<EssayInputProps> = ({
  essayText,
  setEssayText,
  onAnalyze,
  isAnalyzing,
  onLoadSample,
}) => {
  const charCount = essayText.length;
  const wordCount = essayText.trim() ? essayText.trim().split(/\s+/).filter(Boolean).length : 0;
  const paragraphCount = essayText.trim() ? essayText.split(/\n\s*\n/).filter(Boolean).length : 0;
  const readingTime = Number((wordCount / 200).toFixed(1));

  return (
    <div className="bg-slate-900/90 border border-slate-800/80 rounded-2xl p-5 shadow-2xl space-y-4 backdrop-blur-xl">
      {/* Header & Quick Sample Loader */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-3 border-b border-slate-800/80">
        <div>
          <h2 className="text-base font-extrabold text-white flex items-center gap-2">
            <FileText className="w-4 h-4 text-cyan-400" />
            <span>Admissions Essay Input & Preset Library</span>
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Paste applicant text or select a ground-truth benchmark preset
          </p>
        </div>

        {/* Preset Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto py-1 scrollbar-none">
          <span className="text-[11px] font-mono font-semibold text-slate-400 whitespace-nowrap mr-1">
            Presets:
          </span>
          {SAMPLE_ESSAYS.map(sample => (
            <button
              key={sample.id}
              onClick={() => onLoadSample(sample)}
              className="px-2.5 py-1 rounded-xl text-[11px] font-semibold bg-slate-800/80 hover:bg-indigo-600/30 text-slate-300 hover:text-white border border-slate-700/80 hover:border-indigo-500/50 transition whitespace-nowrap cursor-pointer"
            >
              {sample.title.split(' ')[0]} ({sample.type})
            </button>
          ))}
        </div>
      </div>

      {/* Textarea */}
      <div className="relative group">
        <textarea
          id="essay-textarea"
          value={essayText}
          onChange={e => setEssayText(e.target.value)}
          placeholder="Paste admissions essay here (e.g., Common App Personal Statement, Supplemental Essay)..."
          rows={9}
          className="w-full p-4.5 rounded-xl border border-slate-800 bg-slate-950/70 text-slate-100 placeholder-slate-500 font-sans text-sm leading-relaxed focus:outline-hidden focus:ring-2 focus:ring-indigo-500/80 focus:border-indigo-500/80 transition-all resize-y min-h-[200px]"
        />

        {essayText && (
          <button
            onClick={() => setEssayText('')}
            className="absolute top-3 right-3 p-1.5 rounded-lg bg-slate-800/80 text-slate-400 hover:text-white hover:bg-slate-700 transition"
            title="Clear Text"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Footer Metrics & Action Trigger */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
        {/* Real-time counters */}
        <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-400">
          <div className="flex items-center gap-1 bg-slate-950/80 border border-slate-800 px-3 py-1.5 rounded-xl">
            <Hash className="w-3.5 h-3.5 text-cyan-400" />
            <span>Words: <strong className="text-white">{wordCount}</strong></span>
          </div>

          <div className="flex items-center gap-1 bg-slate-950/80 border border-slate-800 px-3 py-1.5 rounded-xl">
            <Layers className="w-3.5 h-3.5 text-indigo-400" />
            <span>Chars: <strong className="text-white">{charCount}</strong></span>
          </div>

          <div className="flex items-center gap-1 bg-slate-950/80 border border-slate-800 px-3 py-1.5 rounded-xl">
            <FileText className="w-3.5 h-3.5 text-purple-400" />
            <span>Paras: <strong className="text-white">{paragraphCount}</strong></span>
          </div>

          <div className="flex items-center gap-1 bg-slate-950/80 border border-slate-800 px-3 py-1.5 rounded-xl">
            <Clock className="w-3.5 h-3.5 text-amber-400" />
            <span>Est. Read: <strong className="text-white">{readingTime}m</strong></span>
          </div>
        </div>

        {/* Action Button */}
        <button
          id="btn-analyze-essay"
          onClick={onAnalyze}
          disabled={isAnalyzing || !essayText.trim()}
          className="flex items-center justify-center space-x-2 px-6 py-2.5 rounded-xl font-bold text-xs text-white bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-indigo-500/20 transition-all cursor-pointer active:scale-98"
        >
          {isAnalyzing ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>Analyzing Linguistic Signals...</span>
            </>
          ) : (
            <>
              <Zap className="w-4 h-4 text-cyan-200" />
              <span>Analyze Sentence Signals</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

