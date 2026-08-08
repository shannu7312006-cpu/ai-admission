import React, { useState, useEffect } from 'react';
import { EvaluationResult, FeatureWeights } from '../../types';
import { runDatasetEvaluation } from '../../lib/evaluator';
import { BENCHMARK_DATASET } from '../../data/benchmarkDataset';
import { 
  BarChart2, 
  CheckCircle2, 
  XCircle, 
  RefreshCw, 
  Award, 
  Target, 
  Activity, 
  FileText 
} from 'lucide-react';

interface EvaluationDashboardProps {
  weights: FeatureWeights;
}

export const EvaluationDashboard: React.FC<EvaluationDashboardProps> = ({ weights }) => {
  const [evaluation, setEvaluation] = useState<EvaluationResult | null>(null);
  const [isRunning, setIsRunning] = useState(false);

  const runEval = () => {
    setIsRunning(true);
    setTimeout(() => {
      const res = runDatasetEvaluation(BENCHMARK_DATASET, weights);
      setEvaluation(res);
      setIsRunning(false);
    }, 300);
  };

  useEffect(() => {
    runEval();
  }, [weights]);

  if (!evaluation) return null;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/90 border border-slate-800/80 rounded-2xl p-6 shadow-2xl backdrop-blur-xl">
        <div>
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-cyan-400">
              <BarChart2 className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black text-white">
                Benchmark Dataset Evaluation Suite
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Evaluates deterministic NLP detector performance against ground-truth human & AI benchmark corpus
              </p>
            </div>
          </div>
        </div>

        <button
          onClick={runEval}
          disabled={isRunning}
          className="flex items-center justify-center space-x-2 px-5 py-2.5 rounded-xl font-bold text-xs text-slate-950 bg-gradient-to-r from-cyan-400 to-indigo-400 hover:from-cyan-300 hover:to-indigo-300 disabled:opacity-50 transition shadow-lg shadow-cyan-500/20 cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isRunning ? 'animate-spin' : ''}`} />
          <span>Re-Run Evaluation</span>
        </button>
      </div>

      {/* Metric KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Accuracy */}
        <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800/80 shadow-xl space-y-1 backdrop-blur-xl">
          <div className="flex items-center justify-between text-slate-400 text-xs font-mono font-bold uppercase tracking-wider">
            <span>Accuracy</span>
            <Award className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-3xl font-black text-white font-mono">
            {(evaluation.accuracy * 100).toFixed(1)}%
          </div>
          <div className="text-[11px] text-slate-500">Correct classifications / total</div>
        </div>

        {/* Precision */}
        <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800/80 shadow-xl space-y-1 backdrop-blur-xl">
          <div className="flex items-center justify-between text-slate-400 text-xs font-mono font-bold uppercase tracking-wider">
            <span>Precision</span>
            <Target className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-3xl font-black text-white font-mono">
            {(evaluation.precision * 100).toFixed(1)}%
          </div>
          <div className="text-[11px] text-slate-500">True AI / All Flagged AI</div>
        </div>

        {/* Recall */}
        <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800/80 shadow-xl space-y-1 backdrop-blur-xl">
          <div className="flex items-center justify-between text-slate-400 text-xs font-mono font-bold uppercase tracking-wider">
            <span>Recall</span>
            <Activity className="w-4 h-4 text-indigo-400" />
          </div>
          <div className="text-3xl font-black text-white font-mono">
            {(evaluation.recall * 100).toFixed(1)}%
          </div>
          <div className="text-[11px] text-slate-500">True AI Detected / Actual AI</div>
        </div>

        {/* F1 Score */}
        <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800/80 shadow-xl space-y-1 backdrop-blur-xl">
          <div className="flex items-center justify-between text-slate-400 text-xs font-mono font-bold uppercase tracking-wider">
            <span>F1 Score</span>
            <BarChart2 className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-3xl font-black text-white font-mono">
            {(evaluation.f1Score * 100).toFixed(1)}%
          </div>
          <div className="text-[11px] text-slate-500">Harmonic Mean of Precision & Recall</div>
        </div>
      </div>

      {/* Confusion Matrix Visualizer */}
      <div className="bg-slate-900/90 border border-slate-800/80 rounded-2xl p-6 shadow-2xl space-y-4 backdrop-blur-xl">
        <div>
          <h3 className="text-base font-extrabold text-white">
            Confusion Matrix Analysis
          </h3>
          <p className="text-xs text-slate-400">
            Categorization matrix comparing Ground Truth labels vs Algorithm Predictions
          </p>
        </div>

        <div className="max-w-xl mx-auto grid grid-cols-3 gap-3 text-center text-xs font-semibold">
          {/* Header Row */}
          <div className="p-2 text-slate-500 font-mono text-[11px] flex items-center justify-center">Actual \ Predicted</div>
          <div className="p-2.5 bg-indigo-950/60 border border-indigo-500/30 text-cyan-300 rounded-xl">
            Predicted AI
          </div>
          <div className="p-2.5 bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 rounded-xl">
            Predicted Human
          </div>

          {/* Actual AI Row */}
          <div className="p-3 bg-indigo-950/60 border border-indigo-500/30 text-cyan-300 rounded-xl flex items-center justify-center font-mono">
            Actual AI
          </div>
          <div className="p-4 bg-emerald-950/80 text-emerald-100 border border-emerald-500/50 rounded-xl shadow-lg shadow-emerald-950/50">
            <div className="text-2xl font-black font-mono">{evaluation.confusionMatrix.predictedAI.actualAI}</div>
            <div className="text-[10px] text-emerald-300 font-mono mt-0.5">True Positives (TP)</div>
          </div>
          <div className="p-4 bg-rose-950/80 text-rose-100 border border-rose-500/50 rounded-xl shadow-lg shadow-rose-950/50">
            <div className="text-2xl font-black font-mono">{evaluation.confusionMatrix.predictedHuman.actualAI}</div>
            <div className="text-[10px] text-rose-300 font-mono mt-0.5">False Negatives (FN)</div>
          </div>

          {/* Actual Human Row */}
          <div className="p-3 bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 rounded-xl flex items-center justify-center font-mono">
            Actual Human
          </div>
          <div className="p-4 bg-rose-950/80 text-rose-100 border border-rose-500/50 rounded-xl shadow-lg shadow-rose-950/50">
            <div className="text-2xl font-black font-mono">{evaluation.confusionMatrix.predictedAI.actualHuman}</div>
            <div className="text-[10px] text-rose-300 font-mono mt-0.5">False Positives (FP)</div>
          </div>
          <div className="p-4 bg-emerald-950/80 text-emerald-100 border border-emerald-500/50 rounded-xl shadow-lg shadow-emerald-950/50">
            <div className="text-2xl font-black font-mono">{evaluation.confusionMatrix.predictedHuman.actualHuman}</div>
            <div className="text-[10px] text-emerald-300 font-mono mt-0.5">True Negatives (TN)</div>
          </div>
        </div>
      </div>

      {/* Detailed Benchmark Samples Table */}
      <div className="bg-slate-900/90 border border-slate-800/80 rounded-2xl p-6 shadow-2xl space-y-4 backdrop-blur-xl">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-extrabold text-white">
              Per-Sample Evaluation Log ({evaluation.sampleDetails.length} Essays)
            </h3>
            <p className="text-xs text-slate-400">
              Detailed predictions across benchmark corpus
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-950/80 text-slate-400 font-mono font-bold uppercase tracking-wider border-b border-slate-800/80">
              <tr>
                <th className="p-3.5 rounded-l-xl">Essay Title</th>
                <th className="p-3.5">Ground Truth</th>
                <th className="p-3.5">Predicted</th>
                <th className="p-3.5">AI Score</th>
                <th className="p-3.5 rounded-r-xl">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {evaluation.sampleDetails.map((sample) => (
                <tr key={sample.id} className="hover:bg-slate-800/40 transition">
                  <td className="p-3.5 font-semibold text-white flex items-center gap-2">
                    <FileText className="w-4 h-4 text-cyan-400" />
                    <span>{sample.title}</span>
                  </td>
                  <td className="p-3.5 font-mono uppercase font-bold text-slate-300">
                    {sample.groundTruth}
                  </td>
                  <td className="p-3.5 font-mono uppercase font-bold text-cyan-400">
                    {sample.predicted}
                  </td>
                  <td className="p-3.5 font-mono font-bold text-white">
                    {(sample.score * 100).toFixed(0)}%
                  </td>
                  <td className="p-3.5">
                    {sample.correct ? (
                      <span className="inline-flex items-center gap-1.5 text-emerald-400 font-bold bg-emerald-950/40 px-2.5 py-1 rounded-lg border border-emerald-500/30">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Correct
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-rose-400 font-bold bg-rose-950/40 px-2.5 py-1 rounded-lg border border-rose-500/30">
                        <XCircle className="w-3.5 h-3.5" /> Misclassified
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

