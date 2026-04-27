
import React from 'react';
import { BookOpen, Search, Zap, Database, ShieldCheck, Cpu } from 'lucide-react';

const MethodologyPanel: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">Pharmix Intelligence Engine</h2>
        <p className="text-slate-600 max-w-2xl mx-auto">
          How we leverage multi-modal AI and real-time clinical data grounding to deliver research-grade drug profiles.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center mb-6">
            <Cpu className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-3">Model Layer</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Pharmix utilizes Gemini 3 Flash for rapid identification and data structuring, and Gemini 3 Pro for deep comparative analysis. These models allow us to process complex chemical descriptions and clinical outcomes with high precision.
          </p>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6">
            <Search className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-3">Search Grounding</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Unlike static datasets, our engine is grounded in Google Search. This ensures that clinical trial statuses, new FDA approvals, and safety warnings are updated in real-time as they enter the public domain.
          </p>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <div className="w-12 h-12 bg-green-100 text-green-600 rounded-xl flex items-center justify-center mb-6">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-3">Clinical Guardrails</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Every report is generated within a structured medical framework. We enforce schema validation to ensure that indications, MoA, and trial phases are consistently formatted for professional review.
          </p>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center mb-6">
            <Database className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-3">Data Synthesis</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Pharmix doesn't just list drugs; it maps the therapeutic landscape by identifying first-line agents, pipeline candidates, and clinical trial efficacy markers through automated cross-referencing.
          </p>
        </div>
      </div>

      <div className="bg-indigo-900 rounded-3xl p-10 text-white relative overflow-hidden">
        <div className="relative z-10 max-w-xl">
          <h3 className="text-2xl font-bold mb-4">Our Commitment to Accuracy</h3>
          <p className="text-indigo-100 leading-relaxed mb-6">
            Pharmix is designed to augment medical research, not replace it. We provide source links for every grounded fact, allowing researchers to trace intelligence back to its primary clinical source.
          </p>
          <div className="flex items-center gap-4">
             <div className="flex -space-x-2">
               {[1,2,3,4].map(i => (
                 <div key={i} className="w-8 h-8 rounded-full bg-indigo-700 border-2 border-indigo-900"></div>
               ))}
             </div>
             <span className="text-xs font-semibold text-indigo-300">Verified Clinical Data Flow</span>
          </div>
        </div>
        <div className="absolute right-0 bottom-0 top-0 w-1/3 bg-indigo-800/30 skew-x-12 translate-x-12"></div>
        <Zap className="absolute right-10 top-10 w-20 h-20 text-indigo-500/20" />
      </div>
    </div>
  );
};

export default MethodologyPanel;
