import React from 'react';
import { ModelResult } from '../types';
import { Activity, Clock, AlertTriangle, CheckCircle } from 'lucide-react';

interface ModelCardProps {
  result: ModelResult;
}

const ModelCard: React.FC<ModelCardProps> = ({ result }) => {
  const isReal = result.prediction === 'Real';
  const borderColor = isReal ? 'border-green-500/50' : 'border-red-500/50';
  const bgColor = isReal ? 'bg-green-500/10' : 'bg-red-500/10';
  const textColor = isReal ? 'text-green-400' : 'text-red-400';
  
  // We don't use the Icon variable, but we could if we wanted to add an icon next to the prediction
  // const Icon = isReal ? CheckCircle : AlertTriangle;

  return (
    <div className={`relative flex flex-col h-full overflow-hidden rounded-xl border ${borderColor} bg-slate-800/50 p-6 transition-all hover:scale-[1.02] hover:shadow-xl`}>
      <div className={`absolute top-0 right-0 p-3 rounded-bl-xl ${bgColor} ${textColor} font-bold text-sm tracking-wider uppercase`}>
        {result.prediction}
      </div>

      <h4 className="text-lg font-bold text-slate-100 mb-2 pr-16">{result.algorithmName}</h4>
      
      {/* Removed line-clamp-2 and min-h to allow full text display */}
      <p className="text-sm text-slate-400 mb-6 flex-grow">
        {result.details}
      </p>

      <div className="flex items-center justify-between pt-4 border-t border-slate-700/50 mt-auto">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-blue-400" />
          <div className="flex flex-col">
            <span className="text-xs text-slate-500">Confidence</span>
            <span className="text-lg font-bold text-slate-200">{result.confidence}%</span>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-emerald-400" />
          <div className="flex flex-col text-right">
            <span className="text-xs text-slate-500">Time</span>
            <span className="text-lg font-bold text-slate-200">{result.processingTime}ms</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModelCard;