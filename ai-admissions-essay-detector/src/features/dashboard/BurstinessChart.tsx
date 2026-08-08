import React from 'react';
import { SentenceAnalysis } from '../../types';
import { 
  ComposedChart, 
  Bar, 
  Line, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  CartesianGrid, 
  Legend 
} from 'recharts';
import { Activity } from 'lucide-react';

interface BurstinessChartProps {
  sentences: SentenceAnalysis[];
}

export const BurstinessChart: React.FC<BurstinessChartProps> = ({ sentences }) => {
  if (!sentences || sentences.length === 0) return null;

  const data = sentences.map((s) => ({
    sentence: `S${s.index + 1}`,
    wordCount: s.wordCount,
    aiProbability: Number((s.aiProbability * 100).toFixed(0)),
    perplexity: s.perplexityScore,
  }));

  return (
    <div className="bg-slate-900/90 border border-slate-800/80 rounded-2xl p-5 shadow-2xl space-y-3 backdrop-blur-xl">
      <div className="flex items-center justify-between pb-2 border-b border-slate-800/80">
        <div>
          <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-cyan-400" />
            <span>Sentence Rhythm Flow & AI Risk Progression</span>
          </h3>
          <p className="text-xs text-slate-400">
            Bars measure sentence length rhythm; red line tracks AI probability progression
          </p>
        </div>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.4} />
            <XAxis dataKey="sentence" stroke="#64748b" fontSize={11} />
            <YAxis yAxisId="left" stroke="#64748b" fontSize={11} label={{ value: 'Words', angle: -90, position: 'insideLeft', fontSize: 10, fill: '#64748b' }} />
            <YAxis yAxisId="right" orientation="right" domain={[0, 100]} stroke="#64748b" fontSize={11} unit="%" />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(5, 8, 22, 0.95)',
                borderColor: '#1e293b',
                borderRadius: '16px',
                color: '#fff',
                fontSize: '12px',
                boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.5)',
              }}
            />
            <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px', color: '#cbd5e1' }} />
            <Bar yAxisId="left" dataKey="wordCount" name="Word Count (Rhythm)" fill="#6366f1" radius={[6, 6, 0, 0]} opacity={0.85} />
            <Line yAxisId="right" type="monotone" dataKey="aiProbability" name="AI Probability %" stroke="#f43f5e" strokeWidth={3} dot={{ r: 4, fill: '#f43f5e' }} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

