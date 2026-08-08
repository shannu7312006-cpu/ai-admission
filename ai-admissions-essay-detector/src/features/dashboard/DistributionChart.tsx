import React from 'react';
import { EssaySummaryStats } from '../../types';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { PieChart as PieIcon } from 'lucide-react';

interface DistributionChartProps {
  summary: EssaySummaryStats;
}

export const DistributionChart: React.FC<DistributionChartProps> = ({ summary }) => {
  if (!summary) return null;

  const data = [
    { name: 'Likely Human', value: summary.humanSentenceCount, color: '#10b981' },
    { name: 'Needs Review', value: summary.reviewSentenceCount, color: '#f59e0b' },
    { name: 'Likely AI', value: summary.aiSentenceCount, color: '#f43f5e' },
  ].filter(d => d.value > 0);

  return (
    <div className="bg-slate-900/90 border border-slate-800/80 rounded-2xl p-5 shadow-2xl space-y-3 backdrop-blur-xl">
      <div className="flex items-center justify-between pb-2 border-b border-slate-800/80">
        <div>
          <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
            <PieIcon className="w-4 h-4 text-cyan-400" />
            <span>Sentence Flag Distribution</span>
          </h3>
          <p className="text-xs text-slate-400">
            Proportion of sentences categorized by AI risk level
          </p>
        </div>
      </div>

      <div className="h-64 w-full flex items-center justify-center">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} stroke="#0f172a" strokeWidth={2} />
              ))}
            </Pie>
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
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

