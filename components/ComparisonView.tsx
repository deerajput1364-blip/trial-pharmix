
import React from 'react';
import { DrugInfo } from '../types';
import { ArrowLeft, Pill, Activity, Stethoscope, Microscope, ShieldCheck, AlertCircle, Link as LinkIcon, ExternalLink, FileText } from 'lucide-react';

interface ComparisonViewProps {
  drugs: DrugInfo[];
  onBack: () => void;
}

const ComparisonView: React.FC<ComparisonViewProps> = ({ drugs, onBack }) => {
  if (drugs.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-slate-500 mb-4">No drugs selected for comparison.</p>
        <button onClick={onBack} className="text-indigo-600 font-bold hover:underline">Go Back</button>
      </div>
    );
  }

  const sections = [
    { title: 'Mechanism of Action', icon: Microscope, key: 'mechanismOfAction' as keyof DrugInfo },
    { title: 'Primary Indications', icon: Stethoscope, key: 'indications' as keyof DrugInfo },
    { title: 'Key Benefits', icon: ShieldCheck, key: 'benefits' as keyof DrugInfo },
    { title: 'Risks & Side Effects', icon: AlertCircle, key: 'risks' as keyof DrugInfo },
    { title: 'Clinical Trials', icon: Activity, key: 'clinicalTrials' as keyof DrugInfo },
    { title: 'Patent Status', icon: FileText, key: 'patentInfo' as keyof DrugInfo },
    { title: 'Research Sources', icon: LinkIcon, key: 'sourceUrls' as keyof DrugInfo },
  ];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8 flex items-center gap-4">
        <button 
          onClick={onBack}
          className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-600"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h2 className="text-3xl font-bold text-slate-900">Clinical Comparison Matrix</h2>
      </div>

      <div className="overflow-x-auto bg-white rounded-3xl border border-slate-200 shadow-sm">
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <th className="p-6 text-left border-b border-slate-100 bg-slate-50/50 w-64 min-w-[200px]">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Clinical Parameters</span>
              </th>
              {drugs.map((drug) => (
                <th key={drug.id} className="p-6 text-left border-b border-slate-100 min-w-[300px]">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-indigo-50 rounded-lg">
                      <Pill className="w-5 h-5 text-indigo-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900">{drug.genericName}</h3>
                      <p className="text-[10px] text-slate-500 uppercase font-semibold">Class: {drug.category}</p>
                    </div>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sections.map((section) => (
              <tr key={section.title} className="group hover:bg-slate-50/30 transition-colors">
                <td className="p-6 align-top border-b border-slate-50 bg-slate-50/30">
                  <div className="flex items-center gap-2 text-slate-700 font-bold mb-1">
                    <section.icon className="w-4 h-4 text-indigo-500" />
                    <span className="text-sm">{section.title}</span>
                  </div>
                </td>
                {drugs.map((drug) => (
                  <td key={drug.id} className="p-6 align-top border-b border-slate-50">
                    <div className="text-sm text-slate-600 leading-relaxed">
                      {section.key === 'mechanismOfAction' && <p className="italic">"{drug.mechanismOfAction}"</p>}
                      
                      {section.key === 'indications' && (
                        <ul className="space-y-1">
                          {((drug.indications as string[]) || []).map((item, idx) => (
                            <li key={idx} className="flex gap-2">
                              <span className="text-indigo-400 mt-1.5 w-1 h-1 bg-indigo-400 rounded-full flex-shrink-0"></span>
                              {item}
                            </li>
                          ))}
                        </ul>
                      )}

                      {(section.key === 'benefits' || section.key === 'risks') && (
                        <ul className="space-y-1">
                          {((drug[section.key] as any[]) || []).map((item, idx) => (
                            <li key={idx} className="flex gap-2">
                              <span className="text-indigo-400 mt-1.5 w-1 h-1 bg-indigo-400 rounded-full flex-shrink-0"></span>
                              {item.description}
                            </li>
                          ))}
                        </ul>
                      )}

                      {section.key === 'clinicalTrials' && (
                        <div className="space-y-3">
                          {(drug.clinicalTrials || []).slice(0, 2).map((trial, idx) => (
                            <div key={idx} className="p-2 bg-slate-50 rounded border border-slate-100 text-[11px]">
                              <p className="font-bold text-slate-800 leading-tight mb-1">{trial.trialTitle}</p>
                              <p className="text-slate-500 line-clamp-2">{trial.keyOutcomes}</p>
                            </div>
                          ))}
                        </div>
                      )}

                      {section.key === 'patentInfo' && drug.patentInfo && (
                        <div className="space-y-2">
                          <div className={`text-xs font-bold px-2 py-1 rounded inline-block ${
                            drug.patentInfo.status === 'Patented' ? 'bg-green-100 text-green-700' :
                            drug.patentInfo.status === 'Expired' ? 'bg-red-100 text-red-700' :
                            'bg-slate-100 text-slate-600'
                          }`}>
                            {drug.patentInfo.status}
                          </div>
                          <div className="text-[11px] text-slate-500 space-y-1">
                            {drug.patentInfo.expiryDate && (
                              <p><span className="font-semibold text-slate-700">Expiry:</span> {drug.patentInfo.expiryDate}</p>
                            )}
                            {drug.patentInfo.patentNumber && (
                              <p className="font-mono italic text-[10px]">{drug.patentInfo.patentNumber}</p>
                            )}
                          </div>
                        </div>
                      )}

                      {section.key === 'sourceUrls' && (
                        <div className="flex flex-col gap-2">
                          {(drug.sourceUrls || []).map((url, idx) => (
                            <a 
                              key={idx} 
                              href={url} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="text-[11px] text-indigo-600 hover:underline flex items-center justify-between bg-indigo-50/30 px-2 py-1.5 rounded border border-indigo-100/50 group/link"
                            >
                              <span className="truncate max-w-[180px]">{new URL(url).hostname.replace('www.', '')}</span>
                              <ExternalLink className="w-3 h-3 text-slate-400 group-hover/link:text-indigo-600" />
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ComparisonView;
