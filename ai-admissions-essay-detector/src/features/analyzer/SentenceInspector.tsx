import React from 'react';
import { motion } from 'motion/react';
import { SentenceAnalysis } from '../../types';
import { 
  ShieldAlert, 
  ShieldCheck, 
  AlertCircle, 
  CheckCircle2, 
  X, 
  Info, 
  Activity, 
  Zap
} from 'lucide-react';

interface SentenceInspectorProps {
  sentence: SentenceAnalysis | null;
  onClose: () => void;
}

export const SentenceInspector: React.FC<SentenceInspectorProps> = ({
  sentence,
  onClose,
}) => {
  if (!sentence) {
    return (
      <div className="bg-slate-900/80 border border-slate-800/80 rounded-2xl p-8 text-center text-slate-400 h-full flex flex-col items-center justify-center space-y-3 backdrop-blur-xl min-h-[300px]">
        <Info className="w-10 h-10 text-cyan-400 opacity-60 animate-bounce" />
        <p className="text-sm font-medium">Click any sentence in the highlighted breakdown to inspect mathematical evidence triggers & feature metrics.</p>
      </div>
    );
  }

  const getHeaderBadge = () => {
    switch (sentence.flag) {
      case 'ai':
        return {
          icon: <ShieldAlert className="w-5 h-5 text-rose-400 animate-pulse" />,
          title: 'Likely AI-Generated',
          bg: 'bg-rose-950/40 border-rose-500/40 text-rose-200',
        };
      case 'review':
        return {
          icon: <AlertCircle className="w-5 h-5 text-amber-400" />,
          title: 'Needs Review / Mixed Signals',
          bg: 'bg-amber-950/40 border-amber-500/40 text-amber-200',
        };
      case 'human':
        return {
          icon: <ShieldCheck className="w-5 h-5 text-emerald-400" />,
          title: 'Likely Human-Written',
          bg: 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200',
        };
    }
  };

  const headerStyle = getHeaderBadge();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      id="sentence-inspector-panel"
      className="bg-slate-900/90 border border-slate-800/80 rounded-2xl p-5 shadow-2xl space-y-5 backdrop-blur-xl"
    >
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
        <div className="flex items-center space-x-2">
          {headerStyle.icon}
          <div>
            <h3 className="text-sm font-extrabold text-white">
              Sentence #{sentence.index + 1} Diagnostic Card
            </h3>
            <span className="text-xs font-mono font-semibold text-cyan-400">
              Confidence: {(sentence.confidence * 100).toFixed(0)}%
            </span>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Quote Block */}
      <div className={`p-4 rounded-xl border ${headerStyle.bg} text-sm font-sans leading-relaxed shadow-inner`}>
        "{sentence.text}"
      </div>

      {/* AI Probability Score Bar */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-xs font-mono font-semibold text-slate-300">
          <span>AI Probability Score</span>
          <span className="text-cyan-400 font-bold">
            {(sentence.aiProbability * 100).toFixed(1)}%
          </span>
        </div>
        <div className="w-full bg-slate-950/80 h-2.5 rounded-full overflow-hidden p-0.5 border border-slate-800">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              sentence.aiProbability > 0.62
                ? 'bg-gradient-to-r from-amber-500 to-rose-500'
                : sentence.aiProbability > 0.38
                ? 'bg-gradient-to-r from-yellow-500 to-amber-500'
                : 'bg-gradient-to-r from-emerald-500 to-teal-400'
            }`}
            style={{ width: `${Math.max(4, sentence.aiProbability * 100)}%` }}
          />
        </div>
      </div>

      {/* Evidence Triggers List */}
      <div className="space-y-2">
        <h4 className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
          <Zap className="w-3.5 h-3.5 text-amber-400" />
          <span>Evidence Triggers ({sentence.evidence.length})</span>
        </h4>

        {sentence.evidence.length === 0 ? (
          <p className="text-xs text-slate-500 italic">No suspicious AI or human trigger anomalies detected for this sentence.</p>
        ) : (
          <div className="space-y-2">
            {sentence.evidence.map((item) => (
              <div
                key={item.id}
                className={`p-3 rounded-xl border text-xs space-y-1.5 ${
                  item.type === 'ai_signal'
                    ? 'bg-rose-950/30 border-rose-500/30 text-rose-200'
                    : 'bg-emerald-950/30 border-emerald-500/30 text-emerald-200'
                }`}
              >
                <div className="flex items-center justify-between font-bold">
                  <div className="flex items-center gap-1.5">
                    {item.type === 'ai_signal' ? (
                      <AlertCircle className="w-3.5 h-3.5 text-rose-400" />
                    ) : (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    )}
                    <span>{item.label}</span>
                  </div>
                  <span className="font-mono text-[11px] opacity-80">
                    Val: {item.metricValue}
                  </span>
                </div>
                <p className="text-[11px] opacity-90 leading-normal">{item.description}</p>
                {item.benchmarkValue && (
                  <div className="text-[10px] opacity-75 font-mono pt-0.5">
                    Benchmark Target: <span className="font-bold text-white">{item.benchmarkValue}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Raw Metrics Grid */}
      <div className="space-y-2 pt-2 border-t border-slate-800/80">
        <h4 className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
          <Activity className="w-3.5 h-3.5 text-indigo-400" />
          <span>Extracted Feature Metrics</span>
        </h4>

        <div className="grid grid-cols-2 gap-2 text-xs font-mono">
          <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800/80 space-y-0.5">
            <div className="text-[10px] text-slate-500 uppercase">Word Count</div>
            <div className="font-bold text-white">{sentence.wordCount} words</div>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800/80 space-y-0.5">
            <div className="text-[10px] text-slate-500 uppercase">Perplexity (PPL)</div>
            <div className="font-bold text-cyan-300">{sentence.perplexityScore}</div>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800/80 space-y-0.5">
            <div className="text-[10px] text-slate-500 uppercase">Burstiness (CV)</div>
            <div className="font-bold text-indigo-300">{sentence.burstiness}</div>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800/80 space-y-0.5">
            <div className="text-[10px] text-slate-500 uppercase">Lexical TTR</div>
            <div className="font-bold text-purple-300">{sentence.lexicalDiversity}</div>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800/80 space-y-0.5">
            <div className="text-[10px] text-slate-500 uppercase">Readability Grade</div>
            <div className="font-bold text-amber-300">{sentence.readabilityGrade}</div>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800/80 space-y-0.5">
            <div className="text-[10px] text-slate-500 uppercase">Entropy Score</div>
            <div className="font-bold text-emerald-300">{sentence.entropyScore}</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

