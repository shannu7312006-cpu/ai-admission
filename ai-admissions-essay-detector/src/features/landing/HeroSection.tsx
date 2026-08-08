import React from 'react';
import { motion } from 'motion/react';
import { AiCore3D } from '../../components/3D/AiCore3D';
import { ActiveTab } from '../../components/Header';
import { Sparkles, ShieldCheck, Cpu, ArrowRight, BarChart2, CheckCircle2 } from 'lucide-react';

interface HeroSectionProps {
  onStartAnalysis: () => void;
  setActiveTab: (tab: ActiveTab) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onStartAnalysis, setActiveTab }) => {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-slate-950 border border-slate-800/80 shadow-2xl p-6 sm:p-10 mb-8 backdrop-blur-xl">
      {/* Background Animated Glowing Orbs */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 left-1/3 w-80 h-80 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: Hero Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 space-y-6"
        >
          {/* Top Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-semibold backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-cyan-400 animate-spin-slow" />
            <span>Deterministic NLP Engine • Sentence-Level Explainability</span>
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-none">
            AI Admissions <br />
            <span className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Essay Detector
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
            Evaluate admissions personal statements using measurable linguistic features: <strong className="text-white">Perplexity, Burstiness, Lexical Diversity, Readability, Entropy, and Passive Voice</strong>. 100% reproducible statistical scoring without black-box LLM hallucinations.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={onStartAnalysis}
              className="group relative inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-xs font-bold text-white bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 transition-all duration-300 shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:-translate-y-0.5 cursor-pointer"
            >
              <Cpu className="w-4 h-4 text-cyan-200" />
              <span>Launch Essay Inspector</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => setActiveTab('evaluation')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl text-xs font-semibold text-slate-300 bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 transition shadow-sm cursor-pointer"
            >
              <BarChart2 className="w-4 h-4 text-indigo-400" />
              <span>Benchmark Evaluation Suite</span>
            </button>
          </div>

          {/* Trust Feature Pills */}
          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-800/80 text-xs">
            <div className="flex items-center gap-2 text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Zero LLM Decision Bias</span>
            </div>
            <div className="flex items-center gap-2 text-slate-300">
              <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0" />
              <span>Sentence Evidence Cards</span>
            </div>
            <div className="flex items-center gap-2 text-slate-300">
              <Sparkles className="w-4 h-4 text-purple-400 shrink-0" />
              <span>Tunable Weight Matrix</span>
            </div>
          </div>
        </motion.div>

        {/* Right Column: 3D AI Visualizer */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 relative"
        >
          <div className="relative rounded-2xl p-2 bg-gradient-to-b from-slate-800/50 to-slate-900/80 border border-slate-800/80 backdrop-blur-xl shadow-2xl overflow-hidden">
            <AiCore3D />

            {/* Floating Glass Badges on 3D Card */}
            <div className="absolute top-4 left-4 px-3 py-1.5 rounded-xl bg-slate-950/80 border border-slate-700/80 backdrop-blur-md text-[11px] font-mono text-cyan-300 flex items-center gap-2 shadow-md">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>Local Model Active</span>
            </div>

            <div className="absolute bottom-4 right-4 px-3 py-1.5 rounded-xl bg-slate-950/80 border border-slate-700/80 backdrop-blur-md text-[11px] font-mono text-purple-300 flex items-center gap-2 shadow-md">
              <span>N-Gram Token Entropy</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
