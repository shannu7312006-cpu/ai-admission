import React from 'react';
import { EssaySummaryStats } from '../../types';
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  ResponsiveContainer, 
  Legend, 
  Tooltip 
} from 'recharts';
import { Compass } from 'lucide-react';

interface FeatureRadarChartProps {
  summary: EssaySummaryStats;
}

export const FeatureRadarChart: React.FC<FeatureRadarChartProps> = ({ summary }) => {
  if (!summary) return null;

  // Normalize current essay metrics to a 0 - 100 scale
  const normPerplexity = Math.min(100, (summary.avgPerplexity / 70) * 100);
  const normBurstiness = Math.min(100, (summary.overallBurstiness / 0.6) * 100);
  const normLexical = Math.min(100, summary.avgLexicalDiversity * 100);
  const normClicheInverted = Math.max(0, 100 - summary.detectedClichéCount * 25);
  const normRichness = Math.min(100, summary.overallVocabularyRichness * 200);

  const radarData = [
    { feature: 'Perplexity Surprisal', Current: normPerplexity, AIBaseline: 25, HumanBaseline: 80 },
    { feature: 'Sentence Burstiness', Current: normBurstiness, AIBaseline: 20, HumanBaseline: 75 },
    { feature: 'Lexical Diversity', Current: normLexical, AIBaseline: 65, HumanBaseline: 85 },
    { feature: 'Cliché Cleanliness', Current: normClicheInverted, AIBaseline: 30, HumanBaseline: 95 },
    { feature: 'Vocabulary Richness', Current: normRichness, AIBaseline: 50, HumanBaseline: 70 },
  ];

  return (
    <div className="bg-slate-900/90 border border-slate-800/80 rounded-2xl p-5 shadow-2xl space-y-3 backdrop-blur-xl">
      <div className="flex items-center justify-between pb-2 border-b border-slate-800/80">
        <div>
          <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
            <Compass className="w-4 h-4 text-cyan-400" />
            <span>Linguistic Vector Profile vs Baselines</span>
          </h3>
          <p className="text-xs text-slate-400">
            Multi-signal radar plot vs Typical AI Baseline and Human Baseline
          </p>
        </div>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
            <PolarGrid stroke="#334155" opacity={0.6} />
            <PolarAngleAxis dataKey="feature" tick={{ fontSize: 10, fill: '#94a3b8' }} />
            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 8, fill: '#64748b' }} />
            <Radar name="Current Essay" dataKey="Current" stroke="#38bdf8" fill="#38bdf8" fillOpacity={0.45} />
            <Radar name="AI Baseline" dataKey="AIBaseline" stroke="#f43f5e" fill="#f43f5e" fillOpacity={0.2} />
            <Radar name="Human Baseline" dataKey="HumanBaseline" stroke="#10b981" fill="#10b981" fillOpacity={0.2} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(5, 8, 22, 0.95)',
                borderColor: '#1e293b',
                borderRadius: '16px',
                color: '#fff',
                fontSize: '11px',
                boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.5)',
              }}
            />
            <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px', color: '#cbd5e1' }} />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

