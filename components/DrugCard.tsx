
import React from 'react';
import { DrugInfo } from '../types';
import { ExternalLink, ChevronRight, Pill, FlaskConical, Stethoscope, CheckSquare, Square, Link as LinkIcon } from 'lucide-react';

interface DrugCardProps {
  drug: DrugInfo;
  onClick: () => void;
  onCompareToggle: (e: React.MouseEvent) => void;
  isSelected: boolean;
}

const DrugCard: React.FC<DrugCardProps> = ({ drug, onClick, onCompareToggle, isSelected }) => {
  return (
    <div 
      className={`group bg-white rounded-2xl border-2 p-6 hover:shadow-xl transition-all cursor-pointer relative overflow-hidden flex flex-col h-full ${isSelected ? 'border-indigo-500 ring-2 ring-indigo-50 shadow-md' : 'border-slate-200'}`}
      onClick={onClick}
    >
      <div className="absolute top-0 right-0 p-4 flex items-center gap-2">
        <button 
          onClick={onCompareToggle}
          className={`p-1.5 rounded-lg transition-colors ${isSelected ? 'bg-indigo-600 text-white' : 'bg-slate-50 text-slate-300 hover:text-indigo-500'}`}
          title={isSelected ? "Remove from comparison" : "Add to comparison"}
        >
          {isSelected ? <CheckSquare className="w-5 h-5" /> : <Square className="w-5 h-5" />}
        </button>
        <div className="opacity-0 group-hover:opacity-100 transition-opacity">
          <ChevronRight className="w-6 h-6 text-indigo-500" />
        </div>
      </div>

      <div className="flex items-start gap-4 pr-10">
        <div className="p-3 bg-indigo-50 rounded-xl">
          <Pill className="w-6 h-6 text-indigo-600" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
            {drug.genericName}
          </h3>
          <p className="text-sm text-slate-500 mb-1">
            <span className="font-medium text-slate-700">Brands:</span> {(drug.brandNames || []).join(', ')}
          </p>
          <div className="flex flex-wrap gap-2 mt-3">
             <span className="px-2.5 py-1 bg-slate-100 text-slate-700 rounded-md text-xs font-semibold flex items-center gap-1">
               <FlaskConical className="w-3 h-3" />
               Class: {drug.category}
             </span>
             <span className="px-2.5 py-1 bg-indigo-50 text-indigo-700 rounded-md text-xs font-semibold flex items-center gap-1">
               <Pill className="w-3 h-3" />
               {drug.chemicalInfo?.molecularType || 'Unknown Type'}
             </span>
             <span className="px-2.5 py-1 bg-blue-50 text-blue-700 rounded-md text-xs font-semibold flex items-center gap-1">
               <Stethoscope className="w-3 h-3" />
               {drug.stageOfUse}
             </span>
          </div>
        </div>
      </div>

      <div className="mt-4 border-t border-slate-50 pt-4 flex-grow">
        <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed italic mb-4">
          "{drug.summary}"
        </p>

        {drug.sourceUrls && drug.sourceUrls.length > 0 && (
          <div className="space-y-2 mb-4">
            <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              <LinkIcon className="w-3 h-3" />
              Intelligence Sources
            </div>
            <div className="flex flex-wrap gap-1.5">
              {drug.sourceUrls.slice(0, 2).map((url, idx) => (
                <div 
                  key={idx} 
                  className="px-2 py-0.5 bg-slate-50 border border-slate-100 rounded text-[10px] text-indigo-600 font-medium truncate max-w-[120px]"
                  title={url}
                >
                  {new URL(url).hostname.replace('www.', '')}
                </div>
              ))}
              {drug.sourceUrls.length > 2 && (
                <span className="text-[10px] text-slate-400 font-medium">+{drug.sourceUrls.length - 2} more</span>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="mt-auto border-t border-slate-50 pt-4 flex items-center justify-between">
        <div className="text-xs text-slate-400">
          {(drug.clinicalTrials || []).length} clinical trials mapped
        </div>
        <button className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 transition-colors">
          Full Data Profile <ExternalLink className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
};

export default DrugCard;
