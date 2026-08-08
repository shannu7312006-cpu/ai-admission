import React, { useState } from 'react';
import { BENCHMARK_DATASET } from '../../data/benchmarkDataset';
import { DatasetEntry } from '../../types';
import { Database, Tag, FileText, ArrowRight, Layers, UserCheck, Bot } from 'lucide-react';

interface DatasetExplorerProps {
  onSelectEssayForAnalysis: (content: string) => void;
}

export const DatasetExplorer: React.FC<DatasetExplorerProps> = ({
  onSelectEssayForAnalysis,
}) => {
  const [filterTag, setFilterTag] = useState<string>('all');

  const filtered = BENCHMARK_DATASET.filter((entry) => {
    if (filterTag === 'all') return true;
    if (filterTag === 'human') return entry.groundTruthLabel === 'human';
    if (filterTag === 'ai') return entry.groundTruthLabel === 'ai';
    return true;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs">
        <div>
          <div className="flex items-center space-x-2">
            <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400">
              <Database className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
              Benchmark Dataset Explorer (`datasets/`)
            </h2>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Browse admissions essay samples across human narratives, AI models (GPT-4o, Claude, Gemini), and validation corpora
          </p>
        </div>

        {/* Filters */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setFilterTag('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
              filterTag === 'all'
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300 hover:bg-slate-200'
            }`}
          >
            All ({BENCHMARK_DATASET.length})
          </button>
          <button
            onClick={() => setFilterTag('human')}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
              filterTag === 'human'
                ? 'bg-emerald-600 text-white'
                : 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 hover:bg-emerald-100'
            }`}
          >
            <UserCheck className="w-3.5 h-3.5" />
            <span>Human Essays</span>
          </button>
          <button
            onClick={() => setFilterTag('ai')}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
              filterTag === 'ai'
                ? 'bg-rose-600 text-white'
                : 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300 hover:bg-rose-100'
            }`}
          >
            <Bot className="w-3.5 h-3.5" />
            <span>AI Essays</span>
          </button>
        </div>
      </div>

      {/* Dataset Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((entry) => (
          <div
            key={entry.id}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-xs space-y-3 flex flex-col justify-between hover:border-indigo-300 dark:hover:border-indigo-700 transition"
          >
            <div className="space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[10px] font-mono text-indigo-500 font-bold uppercase tracking-wider">
                    {entry.source}
                  </span>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {entry.title}
                  </h3>
                </div>

                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold uppercase ${
                    entry.groundTruthLabel === 'ai'
                      ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                      : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                  }`}
                >
                  {entry.groundTruthLabel}
                </span>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                <span className="text-slate-400 font-semibold flex items-center gap-1">
                  <Tag className="w-3 h-3" /> Topic: <strong className="text-slate-700 dark:text-slate-300">{entry.topic}</strong>
                </span>
                <span className="text-slate-300 dark:text-slate-700">•</span>
                <span className="text-slate-400 font-semibold">
                  Words: <strong className="text-slate-700 dark:text-slate-300 font-mono">{entry.wordCount}</strong>
                </span>
              </div>

              {/* Excerpt */}
              <p className="text-xs text-slate-600 dark:text-slate-300 font-serif leading-relaxed italic bg-slate-50 dark:bg-slate-950/60 p-3 rounded-xl border border-slate-100 dark:border-slate-800 line-clamp-4">
                "{entry.content}"
              </p>
            </div>

            {/* Load Button */}
            <div className="pt-2">
              <button
                onClick={() => onSelectEssayForAnalysis(entry.content)}
                className="w-full flex items-center justify-center space-x-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-900/80 border border-indigo-200/80 dark:border-indigo-800/80 transition"
              >
                <span>Load into Essay Analyzer</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
