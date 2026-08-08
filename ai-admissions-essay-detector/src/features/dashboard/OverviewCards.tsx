import React from 'react';
import { motion } from 'motion/react';
import { EssaySummaryStats } from '../../types';
import { 
  FileText, 
  ShieldAlert, 
  ShieldCheck, 
  AlertCircle, 
  Activity, 
  BookOpen, 
  Sparkles
} from 'lucide-react';

interface OverviewCardsProps {
  summary: EssaySummaryStats;
}

export const OverviewCards: React.FC<OverviewCardsProps> = ({ summary }) => {
  const getOverallFlagBadge = () => {
    switch (summary.overallFlag) {
      case 'ai':
        return {
          label: 'Likely AI-Generated',
          bg: 'from-rose-950/60 via-slate-900/90 to-slate-900/90 border-rose-500/40 text-rose-300 shadow-rose-900/20',
          badgeBg: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
          progressBg: 'bg-gradient-to-r from-amber-500 to-rose-500',
          icon: <ShieldAlert className="w-5 h-5 text-rose-400 animate-pulse" />,
        };
      case 'review':
        return {
          label: 'Needs Review',
          bg: 'from-amber-950/60 via-slate-900/90 to-slate-900/90 border-amber-500/40 text-amber-300 shadow-amber-900/20',
          badgeBg: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
          progressBg: 'bg-gradient-to-r from-yellow-500 to-amber-500',
          icon: <AlertCircle className="w-5 h-5 text-amber-400" />,
        };
      case 'human':
        return {
          label: 'Likely Human-Written',
          bg: 'from-emerald-950/60 via-slate-900/90 to-slate-900/90 border-emerald-500/40 text-emerald-300 shadow-emerald-900/20',
          badgeBg: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
          progressBg: 'bg-gradient-to-r from-emerald-500 to-teal-400',
          icon: <ShieldCheck className="w-5 h-5 text-emerald-400" />,
        };
    }
  };

  const statusStyle = getOverallFlagBadge();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Overall Classification Card */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.05 }}
        className={`p-5 rounded-2xl bg-gradient-to-br ${statusStyle.bg} border backdrop-blur-xl shadow-xl space-y-3 flex flex-col justify-between hover:-translate-y-1 transition-all duration-300`}
      >
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400">
            Overall Decision
          </span>
          {statusStyle.icon}
        </div>

        <div>
          <div className="text-xl font-black text-white tracking-tight">
            {statusStyle.label}
          </div>
          <div className="text-xs text-slate-300 mt-1 flex items-center gap-1.5">
            <span>AI Score: <strong className="font-mono text-cyan-300">{(summary.overallAiProbability * 100).toFixed(0)}%</strong></span>
            <span>•</span>
            <span>Confidence: <strong className="font-mono text-indigo-300">{(summary.overallConfidence * 100).toFixed(0)}%</strong></span>
          </div>
        </div>

        <div className="w-full bg-slate-950/80 h-2 rounded-full overflow-hidden p-0.5 border border-slate-800">
          <div
            className={`h-full ${statusStyle.progressBg} rounded-full transition-all duration-500`}
            style={{ width: `${Math.max(5, summary.overallAiProbability * 100)}%` }}
          />
        </div>
      </motion.div>

      {/* Sentences Breakdown Card */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800/80 backdrop-blur-xl shadow-xl space-y-3 hover:-translate-y-1 transition-all duration-300"
      >
        <div className="flex items-center justify-between text-slate-400">
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider">Sentences Breakdown</span>
          <FileText className="w-4 h-4 text-indigo-400" />
        </div>

        <div className="text-3xl font-black text-white font-mono tracking-tight">
          {summary.totalSentences} <span className="text-xs font-normal text-slate-400 font-sans">sentences</span>
        </div>

        <div className="flex items-center space-x-2 text-xs font-semibold pt-1">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            🟢 {summary.humanSentenceCount} Human
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
            🟡 {summary.reviewSentenceCount} Review
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-rose-500/10 text-rose-400 border border-rose-500/20">
            🔴 {summary.aiSentenceCount} AI
          </span>
        </div>
      </motion.div>

      {/* Perplexity & Burstiness Card */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.15 }}
        className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800/80 backdrop-blur-xl shadow-xl space-y-3 hover:-translate-y-1 transition-all duration-300"
      >
        <div className="flex items-center justify-between text-slate-400">
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider">Perplexity & Burstiness</span>
          <Activity className="w-4 h-4 text-cyan-400" />
        </div>

        <div className="flex items-baseline space-x-4">
          <div>
            <div className="text-2xl font-black text-white font-mono">
              {summary.avgPerplexity}
            </div>
            <div className="text-[10px] text-slate-400 uppercase font-mono">Avg Perplexity</div>
          </div>

          <div className="h-7 w-px bg-slate-800" />

          <div>
            <div className="text-2xl font-black text-white font-mono">
              {summary.overallBurstiness}
            </div>
            <div className="text-[10px] text-slate-400 uppercase font-mono">Burstiness (CV)</div>
          </div>
        </div>

        <div className="text-[11px] text-slate-400 truncate flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-cyan-400 shrink-0" />
          <span>{summary.avgPerplexity < 30 ? 'Low Perplexity (Predictable)' : 'High Surprisal (Human rhythm)'}</span>
        </div>
      </motion.div>

      {/* Readability & Clichés Card */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800/80 backdrop-blur-xl shadow-xl space-y-3 hover:-translate-y-1 transition-all duration-300"
      >
        <div className="flex items-center justify-between text-slate-400">
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider">Readability & Clichés</span>
          <BookOpen className="w-4 h-4 text-purple-400" />
        </div>

        <div className="flex items-baseline space-x-4">
          <div>
            <div className="text-2xl font-black text-white font-mono">
              Grade {summary.avgReadabilityGrade}
            </div>
            <div className="text-[10px] text-slate-400 uppercase font-mono">Flesch Grade</div>
          </div>

          <div className="h-7 w-px bg-slate-800" />

          <div>
            <div className="text-2xl font-black text-white font-mono">
              {summary.detectedClichéCount}
            </div>
            <div className="text-[10px] text-slate-400 uppercase font-mono">AI Clichés</div>
          </div>
        </div>

        <div className="text-[11px] text-slate-400 truncate">
          {summary.detectedClichéCount > 0 ? `Detected: "delve", "tapestry"` : 'Zero AI clichés found'}
        </div>
      </motion.div>
    </div>
  );
};

