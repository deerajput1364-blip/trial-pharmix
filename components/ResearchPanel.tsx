
import React, { useState } from 'react';
import { Microscope, Send, Loader2, Sparkles, BrainCircuit, AlertCircle } from 'lucide-react';
import { GeminiService } from '../services/geminiService';

const ResearchPanel: React.FC = () => {
  const [query, setQuery] = useState('');
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setAnalysis(null);
    try {
      const result = await GeminiService.deepAnalysis(query);
      setAnalysis(result);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-8 border-b border-slate-100 bg-indigo-50/30">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-indigo-600 rounded-lg shadow-lg shadow-indigo-200">
              <Microscope className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900">Research Analysis Lab</h2>
          </div>
          <p className="text-slate-600 leading-relaxed">
            Utilize high-reasoning Gemini 3 Pro with deep thinking capabilities for complex comparative studies, 
            clinical trial synthesis, and therapeutic pipeline analysis.
          </p>
        </div>

        <div className="p-8">
          <form onSubmit={handleAnalyze} className="space-y-4">
            <div className="relative group">
              <textarea
                className="w-full h-40 p-6 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 transition-all text-slate-800 placeholder:text-slate-400 resize-none outline-none"
                placeholder="Ask a complex research question (e.g., 'Compare the efficacy and safety profile of GLP-1 agonists vs SGLT2 inhibitors in patients with Type 2 Diabetes and established cardiovascular disease based on recent large-scale trials.')"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                disabled={loading}
              />
              <button
                type="submit"
                disabled={loading || !query.trim()}
                className="absolute bottom-4 right-4 px-6 py-2.5 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 disabled:opacity-50 transition-all flex items-center gap-2 shadow-md shadow-indigo-100"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                {loading ? 'Thinking...' : 'Start Deep Analysis'}
              </button>
            </div>
          </form>

          {loading && (
            <div className="mt-12 flex flex-col items-center justify-center p-12 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
              <BrainCircuit className="w-12 h-12 text-indigo-400 animate-pulse mb-4" />
              <div className="text-center">
                <p className="font-bold text-slate-900 mb-1">Deep Reasoner Active</p>
                <p className="text-sm text-slate-500">Processing complex clinical literature and trial results...</p>
                <p className="text-[10px] text-slate-400 mt-2 uppercase tracking-widest">Est. 15-30 seconds</p>
              </div>
            </div>
          )}

          {analysis && (
            <div className="mt-8 p-8 bg-slate-900 rounded-2xl text-slate-100 shadow-xl border border-slate-800 overflow-hidden relative">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Sparkles className="w-24 h-24" />
              </div>
              <div className="flex items-center gap-2 mb-6 text-indigo-400 border-b border-slate-800 pb-4">
                <BrainCircuit className="w-5 h-5" />
                <span className="text-xs font-bold uppercase tracking-widest">Synthesis Result</span>
              </div>
              <div className="prose prose-invert max-w-none whitespace-pre-wrap mono text-sm leading-relaxed text-slate-300">
                {analysis}
              </div>
              <div className="mt-8 pt-6 border-t border-slate-800 flex items-start gap-3 text-slate-500 italic text-[11px]">
                 <AlertCircle className="w-4 h-4 flex-shrink-0" />
                 This is an AI-generated synthesis of complex clinical data. Professional validation is required.
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResearchPanel;
