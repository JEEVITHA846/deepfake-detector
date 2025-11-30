import React from 'react';
import { ModelResult } from '../types';

interface ResultsTableProps {
  results: ModelResult[];
}

const ResultsTable: React.FC<ResultsTableProps> = ({ results }) => {
  return (
    <div className="overflow-hidden bg-slate-800 rounded-xl border border-slate-700 shadow-lg mb-8">
      <div className="p-6 border-b border-slate-700 bg-slate-800/50">
        <h3 className="text-xl font-semibold text-slate-100 flex items-center gap-2">
            Model Performance Data
        </h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-400">
            <thead className="bg-slate-900/50 text-slate-200 uppercase tracking-wider font-semibold">
            <tr>
                <th className="px-6 py-4">Algorithm</th>
                <th className="px-6 py-4">Prediction</th>
                <th className="px-6 py-4">Confidence</th>
                <th className="px-6 py-4">Accuracy (Est.)</th>
                <th className="px-6 py-4">Processing Time</th>
            </tr>
            </thead>
            <tbody className="divide-y divide-slate-700">
            {results.map((r, i) => (
                <tr key={i} className="hover:bg-slate-700/30 transition-colors">
                <td className="px-6 py-4 font-medium text-white">{r.algorithmName}</td>
                <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    r.prediction === 'Real' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'
                    }`}>
                    {r.prediction}
                    </span>
                </td>
                <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                            <div className="h-full bg-blue-500 rounded-full" style={{ width: `${r.confidence}%` }}></div>
                        </div>
                        <span>{r.confidence}%</span>
                    </div>
                </td>
                <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                            <div className="h-full bg-purple-500 rounded-full" style={{ width: `${r.accuracy}%` }}></div>
                        </div>
                        <span>{r.accuracy}%</span>
                    </div>
                </td>
                <td className="px-6 py-4 font-mono text-xs">{r.processingTime}ms</td>
                </tr>
            ))}
            </tbody>
        </table>
      </div>
    </div>
  );
};

export default ResultsTable;