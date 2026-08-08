import React from 'react';
import { FeatureWeights } from '../types';
import { DEFAULT_WEIGHTS } from '../lib/scorer';
import { Sliders, RotateCcw, Check, X } from 'lucide-react';

interface WeightTunerModalProps {
  isOpen: boolean;
  onClose: () => void;
  weights: FeatureWeights;
  onUpdateWeights: (weights: FeatureWeights) => void;
}

export const WeightTunerModal: React.FC<WeightTunerModalProps> = ({
  isOpen,
  onClose,
  weights,
  onUpdateWeights,
}) => {
  if (!isOpen) return null;

  const handleSliderChange = (key: keyof FeatureWeights, value: number) => {
    onUpdateWeights({
      ...weights,
      [key]: value,
    });
  };

  const handleReset = () => {
    onUpdateWeights(DEFAULT_WEIGHTS);
  };

  const totalWeight = (Object.values(weights) as number[]).reduce((a: number, b: number) => a + b, 0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
      <div 
        id="modal-weight-tuner"
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-lg w-full p-6 shadow-2xl relative space-y-5 overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
          <div className="flex items-center space-x-2">
            <div className="p-2 rounded-lg bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400">
              <Sliders className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Scoring Model Weight Tuner
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Customize feature signal multipliers for the deterministic algorithm
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Weights Sliders List */}
        <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-1">
          
          {/* Perplexity Weight */}
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              <span>Perplexity (N-Gram Surprisal)</span>
              <span className="font-mono text-indigo-600 dark:text-indigo-400">{(weights.perplexityWeight * 100).toFixed(0)}%</span>
            </div>
            <input
              type="range"
              min="0.05"
              max="0.40"
              step="0.01"
              value={weights.perplexityWeight}
              onChange={e => handleSliderChange('perplexityWeight', parseFloat(e.target.value))}
              className="w-full accent-indigo-600 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg cursor-pointer"
            />
          </div>

          {/* Burstiness Weight */}
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              <span>Length Burstiness (Rhythm Variance)</span>
              <span className="font-mono text-indigo-600 dark:text-indigo-400">{(weights.burstinessWeight * 100).toFixed(0)}%</span>
            </div>
            <input
              type="range"
              min="0.05"
              max="0.40"
              step="0.01"
              value={weights.burstinessWeight}
              onChange={e => handleSliderChange('burstinessWeight', parseFloat(e.target.value))}
              className="w-full accent-indigo-600 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg cursor-pointer"
            />
          </div>

          {/* AI Clichés / Transition Phrase Weight */}
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              <span>AI Clichés & Transitions ("delve", "tapestry")</span>
              <span className="font-mono text-indigo-600 dark:text-indigo-400">{(weights.transitionPhraseWeight * 100).toFixed(0)}%</span>
            </div>
            <input
              type="range"
              min="0.05"
              max="0.35"
              step="0.01"
              value={weights.transitionPhraseWeight}
              onChange={e => handleSliderChange('transitionPhraseWeight', parseFloat(e.target.value))}
              className="w-full accent-indigo-600 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg cursor-pointer"
            />
          </div>

          {/* Lexical Diversity Weight */}
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              <span>Lexical Diversity (Type-Token Ratio)</span>
              <span className="font-mono text-indigo-600 dark:text-indigo-400">{(weights.lexicalDiversityWeight * 100).toFixed(0)}%</span>
            </div>
            <input
              type="range"
              min="0.05"
              max="0.30"
              step="0.01"
              value={weights.lexicalDiversityWeight}
              onChange={e => handleSliderChange('lexicalDiversityWeight', parseFloat(e.target.value))}
              className="w-full accent-indigo-600 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg cursor-pointer"
            />
          </div>

          {/* Rhythm Variance Weight */}
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              <span>Rhythm Cadence Variance</span>
              <span className="font-mono text-indigo-600 dark:text-indigo-400">{(weights.rhythmVarianceWeight * 100).toFixed(0)}%</span>
            </div>
            <input
              type="range"
              min="0.05"
              max="0.25"
              step="0.01"
              value={weights.rhythmVarianceWeight}
              onChange={e => handleSliderChange('rhythmVarianceWeight', parseFloat(e.target.value))}
              className="w-full accent-indigo-600 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg cursor-pointer"
            />
          </div>

          {/* Grammar Parallelism Weight */}
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              <span>Grammar Consistency & Parallelism</span>
              <span className="font-mono text-indigo-600 dark:text-indigo-400">{(weights.grammarConsistencyWeight * 100).toFixed(0)}%</span>
            </div>
            <input
              type="range"
              min="0.02"
              max="0.20"
              step="0.01"
              value={weights.grammarConsistencyWeight}
              onChange={e => handleSliderChange('grammarConsistencyWeight', parseFloat(e.target.value))}
              className="w-full accent-indigo-600 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg cursor-pointer"
            />
          </div>

          {/* Shannon Entropy Weight */}
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              <span>Shannon Character Entropy</span>
              <span className="font-mono text-indigo-600 dark:text-indigo-400">{(weights.entropyWeight * 100).toFixed(0)}%</span>
            </div>
            <input
              type="range"
              min="0.02"
              max="0.20"
              step="0.01"
              value={weights.entropyWeight}
              onChange={e => handleSliderChange('entropyWeight', parseFloat(e.target.value))}
              className="w-full accent-indigo-600 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg cursor-pointer"
            />
          </div>

          {/* Passive Voice Weight */}
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              <span>Passive Voice Ratio</span>
              <span className="font-mono text-indigo-600 dark:text-indigo-400">{(weights.passiveVoiceWeight * 100).toFixed(0)}%</span>
            </div>
            <input
              type="range"
              min="0.02"
              max="0.20"
              step="0.01"
              value={weights.passiveVoiceWeight}
              onChange={e => handleSliderChange('passiveVoiceWeight', parseFloat(e.target.value))}
              className="w-full accent-indigo-600 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg cursor-pointer"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-800">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            Sum of weights: <span className="font-mono font-bold text-slate-800 dark:text-slate-200">{(totalWeight * 100).toFixed(0)}%</span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleReset}
              className="flex items-center space-x-1 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Defaults</span>
            </button>

            <button
              onClick={onClose}
              className="flex items-center space-x-1 px-4 py-1.5 rounded-lg text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 transition shadow-sm"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Apply</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
