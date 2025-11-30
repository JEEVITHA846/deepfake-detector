import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { ModelResult } from '../types';

interface ComparisonChartsProps {
  results: ModelResult[];
}

const ComparisonCharts: React.FC<ComparisonChartsProps> = ({ results }) => {
  const confidenceData = results.map((r) => ({
    name: r.algorithmName.split(' ')[0], // Shorten name for x-axis
    Confidence: r.confidence,
  }));

  const accuracyData = results.map((r) => ({
    name: r.algorithmName.split(' ')[0],
    Accuracy: r.accuracy,
  }));

  const speedData = results.map((r) => ({
    name: r.algorithmName.split(' ')[0],
    Speed: r.processingTime,
  }));

  // Calculate Consensus Logic
  const realCount = results.filter((r) => r.prediction === 'Real').length;
  const fakeCount = results.filter((r) => r.prediction === 'Fake').length;
  const consensus = realCount > fakeCount ? 'Real' : 'Fake';
  const agreementCount = Math.max(realCount, fakeCount);
  
  const avgConfidence = Math.round(
    results.reduce((acc, curr) => acc + curr.confidence, 0) / results.length
  );

  const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899']; // Blue, Violet, Pink

  return (
    <div className="space-y-8 mt-8">
        
      {/* Chart Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Confidence Chart */}
          <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 shadow-lg overflow-hidden flex flex-col">
            <h3 className="text-lg font-semibold mb-4 text-slate-100 flex items-center gap-2">
              <span className="w-2 h-5 bg-blue-500 rounded-full"></span>
              Confidence (%)
            </h3>
            <div className="h-48 w-full flex-grow">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={confidenceData} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                  <XAxis dataKey="name" stroke="#94a3b8" tick={{fill: '#e2e8f0', fontSize: 10}} />
                  <YAxis stroke="#94a3b8" tick={{fontSize: 10}} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#475569', color: '#f1f5f9', fontSize: '12px' }}
                    cursor={{ fill: '#334155', opacity: 0.4 }}
                  />
                  <Bar dataKey="Confidence" radius={[4, 4, 0, 0]}>
                    {confidenceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Accuracy Chart (New) */}
          <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 shadow-lg overflow-hidden flex flex-col">
            <h3 className="text-lg font-semibold mb-4 text-slate-100 flex items-center gap-2">
              <span className="w-2 h-5 bg-purple-500 rounded-full"></span>
              Model Accuracy (%)
            </h3>
            <div className="h-48 w-full flex-grow">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={accuracyData} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                  <XAxis dataKey="name" stroke="#94a3b8" tick={{fill: '#e2e8f0', fontSize: 10}} />
                  <YAxis stroke="#94a3b8" tick={{fontSize: 10}} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#475569', color: '#f1f5f9', fontSize: '12px' }}
                    cursor={{ fill: '#334155', opacity: 0.4 }}
                  />
                  <Bar dataKey="Accuracy" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Speed Chart */}
          <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 shadow-lg overflow-hidden flex flex-col">
            <h3 className="text-lg font-semibold mb-4 text-slate-100 flex items-center gap-2">
              <span className="w-2 h-5 bg-emerald-500 rounded-full"></span>
              Speed (ms)
            </h3>
            <div className="h-48 w-full flex-grow">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={speedData} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                  <XAxis dataKey="name" stroke="#94a3b8" tick={{fill: '#e2e8f0', fontSize: 10}} />
                  <YAxis stroke="#94a3b8" tick={{fontSize: 10}} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#475569', color: '#f1f5f9', fontSize: '12px' }}
                    cursor={{ fill: '#334155', opacity: 0.4 }}
                  />
                  <Bar dataKey="Speed" fill="#10b981" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
      </div>

      {/* Consensus Dashboard (Bottom) */}
      <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg">
        <h3 className="text-xl font-semibold mb-6 text-slate-100 flex items-center gap-2">
          <span className="w-2 h-6 bg-slate-400 rounded-full"></span>
          Consensus & Breakdown
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-slate-900/50 rounded-xl p-6 border border-slate-700/50 flex flex-col items-center justify-center text-center shadow-inner">
            <h4 className="text-slate-400 text-xs uppercase tracking-widest font-bold mb-3">Majority Vote</h4>
            <div className={`text-4xl md:text-5xl font-extrabold mb-2 ${consensus === 'Real' ? 'text-emerald-400' : 'text-red-400'}`}>
              {consensus}
            </div>
            <p className="text-slate-400 text-xs font-medium">{agreementCount} out of {results.length} models agree</p>
          </div>

          <div className="bg-slate-900/50 rounded-xl p-6 border border-slate-700/50 flex flex-col items-center justify-center text-center shadow-inner">
            <h4 className="text-slate-400 text-xs uppercase tracking-widest font-bold mb-3">Avg. Confidence</h4>
            <div className="text-4xl md:text-5xl font-extrabold text-blue-400 mb-2">
              {avgConfidence}%
            </div>
            <p className="text-slate-400 text-xs font-medium">Mean confidence score</p>
          </div>

          <div className="bg-slate-900/50 rounded-xl p-6 border border-slate-700/50 flex flex-col justify-center shadow-inner">
            <h4 className="text-slate-400 text-xs uppercase tracking-widest font-bold mb-4 text-center">Predictions</h4>
            <div className="space-y-3 w-full">
              {results.map((r, i) => (
                <div key={i} className="flex items-center justify-between w-full">
                  <span className="text-slate-300 text-sm font-semibold">{r.algorithmName.split(' ')[0]}</span>
                  <span className={`text-sm font-bold ${r.prediction === 'Real' ? 'text-emerald-400' : 'text-red-400'}`}>
                    {r.prediction}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComparisonCharts;