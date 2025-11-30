import React, { useState, useRef, useCallback } from 'react';
import { Upload, FileImage, ShieldCheck, BarChart3, Info, AlertCircle, X, Table as TableIcon } from 'lucide-react';
import { analyzeImage } from './services/geminiService';
import { AnalysisResult } from './types';
import ComparisonCharts from './components/ComparisonCharts';
import ModelCard from './components/ModelCard';
import ResultsTable from './components/ResultsTable';

const App: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = useCallback(async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Strict MIME type check for Gemini supported formats
    const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif'];
    if (!validTypes.includes(file.type)) {
      setError('Unsupported image format. Please use JPEG, PNG, WEBP, HEIC, or HEIF.');
      return;
    }

    // Max size check (e.g., 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError('Image size too large. Please upload an image under 5MB.');
      return;
    }

    setError(null);
    setResult(null);
    setMimeType(file.type);

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      setImage(base64String);
      // Remove data URL prefix for API call
      const base64Data = base64String.split(',')[1];
      performAnalysis(base64Data, file.type);
    };
    reader.readAsDataURL(file);
  }, []);

  const performAnalysis = async (base64Data: string, type: string) => {
    setLoading(true);
    setError(null);
    try {
      const analysis = await analyzeImage(base64Data, type);
      setResult(analysis);
    } catch (err: any) {
      console.error("Analysis failed:", err);
      // Display the actual error message to help debugging
      setError(err instanceof Error ? err.message : 'Failed to analyze image. Please check your connection and API key.');
    } finally {
      setLoading(false);
    }
  };

  const triggerUpload = () => {
    fileInputRef.current?.click();
  };

  const reset = () => {
    setImage(null);
    setResult(null);
    setError(null);
    if (fileInputRef.current) {
        fileInputRef.current.value = '';
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 pb-20">
      {/* Header */}
      <header className="bg-slate-900/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-8 h-8 text-blue-500" />
            <h1 className="text-xl font-bold tracking-tight text-white">
              Veritas<span className="text-blue-500">AI</span>
            </h1>
          </div>
          <div className="flex items-center gap-6 text-sm font-medium text-slate-400">
             <span className="hidden md:block">CNN ResNet-50</span>
             <span className="hidden md:block">EfficientNet-B3</span>
             <span className="hidden md:block">Vision Transformer</span>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-white sm:text-5xl mb-4">
            Is Your Image <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Real or Fake?</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Deploy three advanced neural network architectures simultaneously to detect deepfakes, GAN artifacts, and digital manipulation.
          </p>
        </div>

        {/* Upload Section */}
        <div className="max-w-2xl mx-auto">
          {!image ? (
            <div 
              onClick={triggerUpload}
              className="border-2 border-dashed border-slate-700 hover:border-blue-500 hover:bg-slate-800/50 transition-all rounded-2xl p-12 text-center cursor-pointer group"
            >
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="image/png, image/jpeg, image/webp, image/heic, image/heif" 
                onChange={handleFileChange}
              />
              <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Upload className="w-10 h-10 text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Upload an Image for Analysis</h3>
              <p className="text-slate-400">Supports JPG, PNG, WEBP (Max 5MB)</p>
            </div>
          ) : (
             <div className="relative rounded-2xl overflow-hidden border border-slate-700 bg-slate-800 shadow-2xl">
                <img src={image} alt="Uploaded Analysis" className="w-full h-auto max-h-[500px] object-contain bg-slate-950/50" />
                
                {/* Overlay Controls */}
                <div className="absolute top-4 right-4 flex gap-2">
                   <button 
                     onClick={reset}
                     className="bg-slate-900/80 hover:bg-red-500/80 text-white p-2 rounded-full backdrop-blur transition-colors"
                     title="Remove Image"
                   >
                     <X className="w-5 h-5" />
                   </button>
                </div>

                {/* Loading Overlay */}
                {loading && (
                    <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm flex flex-col items-center justify-center z-10">
                        <div className="relative w-24 h-24 mb-4">
                            <div className="absolute inset-0 border-t-4 border-blue-500 rounded-full animate-spin"></div>
                            <div className="absolute inset-2 border-t-4 border-emerald-500 rounded-full animate-spin reverse-spin opacity-70" style={{animationDirection: 'reverse', animationDuration: '2s'}}></div>
                        </div>
                        <p className="text-xl font-semibold text-blue-100 animate-pulse">Running Neural Networks...</p>
                        <div className="flex gap-4 mt-4 text-xs text-slate-400 font-mono">
                            <span className="animate-bounce" style={{animationDelay: '0s'}}>ResNet-50</span>
                            <span className="animate-bounce" style={{animationDelay: '0.1s'}}>EfficientNet</span>
                            <span className="animate-bounce" style={{animationDelay: '0.2s'}}>ViT</span>
                        </div>
                    </div>
                )}
             </div>
          )}
          
          {error && (
            <div className="mt-4 p-4 bg-red-900/20 border border-red-500/50 rounded-lg flex items-center gap-3 text-red-200">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <p className="font-medium">{error}</p>
            </div>
          )}
        </div>

        {/* Results Section */}
        {result && !loading && (
          <div className="mt-16 animate-fade-in-up">
            
            {/* Summary Banner */}
            <div className="bg-gradient-to-r from-blue-900/40 to-indigo-900/40 border border-blue-500/30 rounded-2xl p-8 mb-12 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-32 bg-blue-500/10 blur-[100px] rounded-full"></div>
                
                <h3 className="text-2xl font-bold text-white mb-2 flex items-center gap-2 relative z-10">
                    <BarChart3 className="w-6 h-6 text-blue-400" />
                    Analysis Summary
                </h3>
                
                <div className="grid md:grid-cols-2 gap-8 relative z-10">
                    <div>
                        <p className="text-slate-300 text-lg mb-4">
                            {result.summary.explanation}
                        </p>
                    </div>
                    <div className="flex flex-col justify-center items-start md:items-end">
                        <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-700/50 backdrop-blur-sm shadow-xl">
                            <span className="block text-sm text-slate-400 mb-1">Recommended Model</span>
                            <span className="block text-2xl font-bold text-emerald-400">{result.summary.bestAlgorithm}</span>
                        </div>
                    </div>
                </div>
            </div>

             {/* Algorithm Results Table */}
             <div className="mb-12">
                 <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                    <TableIcon className="w-5 h-5 text-slate-400" />
                    Detailed Results
                </h3>
                 <ResultsTable results={result.results} />
             </div>

            {/* Model Cards Grid */}
            <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                <FileImage className="w-5 h-5 text-slate-400" />
                Individual Model Predictions
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {result.results.map((r, idx) => (
                <ModelCard key={idx} result={r} />
              ))}
            </div>

            {/* Comparison Charts */}
             <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-slate-400" />
                Performance Comparison
            </h3>
            <ComparisonCharts results={result.results} />
          </div>
        )}
        
        {/* Info / Footer */}
        <div className="mt-20 border-t border-slate-800 pt-8 text-center text-slate-500 text-sm">
            <div className="flex items-center justify-center gap-2 mb-2">
                <Info className="w-4 h-4" />
                <span>About this tool</span>
            </div>
            <p className="max-w-2xl mx-auto">
                This application simulates the output of three distinct deep learning architectures (CNN, EfficientNet, ViT) using the Gemini 2.5 Flash model to provide educational insights into how different algorithms analyze image authenticity.
            </p>
        </div>
      </main>
    </div>
  );
};

export default App;