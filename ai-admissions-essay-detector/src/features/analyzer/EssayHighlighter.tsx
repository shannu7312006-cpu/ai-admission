import React, { useState } from 'react';
import { motion } from 'motion/react';
import { SentenceAnalysis, FlagLevel } from '../../types';
import { ShieldAlert, ShieldCheck, AlertCircle, Filter, Eye } from 'lucide-react';

interface EssayHighlighterProps {
  sentences: SentenceAnalysis[];
  selectedSentenceIndex: number | null;
  onSelectSentence: (index: number) => void;
}

export const EssayHighlighter: React.FC<EssayHighlighterProps> = ({
  sentences,
  selectedSentenceIndex,
  onSelectSentence,
}) => {
  const [filter, setFilter] = useState<'all' | FlagLevel>('all');

  if (!sentences || sentences.length === 0) return null;

  const filteredSentences = sentences.filter(s => {
    if (filter === 'all') return true;
    return s.flag === filter;
  });

  const getFlagBadge = (flag: FlagLevel) => {
    switch (flag) {
      case 'ai':
        return {
          bg: 'bg-rose-950/40 hover:bg-rose-900/60 border-rose-500/40 text-rose-100 shadow-rose-950/30',
          pill: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
          label: 'Likely AI',
        };
      case 'review':
        return {
          bg: 'bg-amber-950/40 hover:bg-amber-900/60 border-amber-500/40 text-amber-100 shadow-amber-950/30',
          pill: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
          label: 'Needs Review',
        };
      case 'human':
        return {
          bg: 'bg-emerald-950/30 hover:bg-emerald-900/50 border-emerald-500/40 text-emerald-100 shadow-emerald-950/30',
          pill: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
          label: 'Likely Human',
        };
    }
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800/80 rounded-2xl p-5 shadow-2xl space-y-4 backdrop-blur-xl">
      {/* Header & Filter Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800/80">
        <div>
          <h3 className="text-base font-extrabold text-white flex items-center gap-2">
            <Eye className="w-4 h-4 text-cyan-400" />
            <span>Sentence-Level Evidence Inspector</span>
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Click any sentence block to view detailed mathematical feature triggers
          </p>
        </div>

        {/* Legend Filters */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs text-slate-400 flex items-center gap-1 mr-1">
            <Filter className="w-3 h-3 text-cyan-400" /> Filter:
          </span>

          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1 rounded-xl text-xs font-semibold border transition cursor-pointer ${
              filter === 'all'
                ? 'bg-indigo-600 text-white border-indigo-500 shadow-md shadow-indigo-500/20'
                : 'bg-slate-800/80 text-slate-300 border-slate-700/80 hover:bg-slate-700'
            }`}
          >
            All ({sentences.length})
          </button>

          <button
            onClick={() => setFilter('ai')}
            className={`flex items-center gap-1 px-3 py-1 rounded-xl text-xs font-semibold border transition cursor-pointer ${
              filter === 'ai'
                ? 'bg-rose-600 text-white border-rose-500 shadow-md shadow-rose-500/20'
                : 'bg-rose-950/40 text-rose-300 border-rose-800/60 hover:bg-rose-900/60'
            }`}
          >
            <ShieldAlert className="w-3 h-3" />
            <span>AI ({sentences.filter(s => s.flag === 'ai').length})</span>
          </button>

          <button
            onClick={() => setFilter('review')}
            className={`flex items-center gap-1 px-3 py-1 rounded-xl text-xs font-semibold border transition cursor-pointer ${
              filter === 'review'
                ? 'bg-amber-600 text-white border-amber-500 shadow-md shadow-amber-500/20'
                : 'bg-amber-950/40 text-amber-300 border-amber-800/60 hover:bg-amber-900/60'
            }`}
          >
            <AlertCircle className="w-3 h-3" />
            <span>Review ({sentences.filter(s => s.flag === 'review').length})</span>
          </button>

          <button
            onClick={() => setFilter('human')}
            className={`flex items-center gap-1 px-3 py-1 rounded-xl text-xs font-semibold border transition cursor-pointer ${
              filter === 'human'
                ? 'bg-emerald-600 text-white border-emerald-500 shadow-md shadow-emerald-500/20'
                : 'bg-emerald-950/40 text-emerald-300 border-emerald-800/60 hover:bg-emerald-900/60'
            }`}
          >
            <ShieldCheck className="w-3 h-3" />
            <span>Human ({sentences.filter(s => s.flag === 'human').length})</span>
          </button>
        </div>
      </div>

      {/* Rendered Sentence Glass Blocks */}
      <div className="p-4.5 rounded-xl bg-slate-950/80 border border-slate-800/90 min-h-[200px] leading-relaxed space-y-2.5 font-sans text-slate-200 text-sm">
        {filteredSentences.map((sentence) => {
          const isSelected = selectedSentenceIndex === sentence.index;
          const styleConfig = getFlagBadge(sentence.flag);

          return (
            <motion.span
              key={`sentence_${sentence.index}`}
              id={`sentence-pill-${sentence.index}`}
              onClick={() => onSelectSentence(sentence.index)}
              whileHover={{ scale: 1.008 }}
              className={`inline-block cursor-pointer transition-all duration-200 rounded-xl px-2.5 py-1.5 mx-1 my-1 border backdrop-blur-md ${styleConfig.bg} ${
                isSelected
                  ? 'ring-2 ring-indigo-400 ring-offset-2 ring-offset-slate-950 font-medium scale-[1.01] shadow-lg'
                  : 'opacity-90 hover:opacity-100'
              }`}
            >
              <span className="mr-1.5">{sentence.text}</span>
              <span className={`inline-flex items-center text-[10px] font-mono font-bold px-2 py-0.5 rounded-lg border align-middle ${styleConfig.pill}`}>
                {(sentence.aiProbability * 100).toFixed(0)}% AI
              </span>
            </motion.span>
          );
        })}
      </div>

      <div className="text-xs font-mono text-slate-400 flex flex-col sm:flex-row sm:items-center justify-between gap-1 px-1">
        <span>* Sentence score computed using 6 weighted NLP heuristics.</span>
        <span className="text-cyan-400">Click any sentence block to load diagnostic card below.</span>
      </div>
    </div>
  );
};

