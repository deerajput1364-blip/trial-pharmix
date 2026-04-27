
import React from 'react';
import { DrugInfo } from '../types';
import { X, Pill, FlaskConical, Stethoscope, Microscope, ShieldCheck, AlertCircle, Info, Landmark, Link as LinkIcon, ExternalLink, Activity, Shield, Newspaper, FileText } from 'lucide-react';

interface DrugDetailsProps {
  drug: DrugInfo;
  onClose: () => void;
}

const DrugDetails: React.FC<DrugDetailsProps> = ({ drug, onClose }) => {
  const isOfficialSource = (url: string) => {
    return url.includes('fda.gov') || url.includes('gov') || url.includes('ema.europa.eu');
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
      <div className="bg-white w-full max-w-4xl h-full max-h-[90vh] rounded-3xl shadow-2xl overflow-hidden flex flex-col animate-in fade-in zoom-in duration-200">
        
        {/* Header */}
        <div className="px-8 py-6 border-b border-slate-100 flex justify-between items-center bg-indigo-600 text-white">
          <div className="flex items-center gap-4">
            <div className="bg-white/20 p-2 rounded-xl">
              <Pill className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">{drug.genericName}</h2>
              <p className="text-indigo-100 text-sm font-medium">{(drug.brandNames || []).join(' / ')} • <span className="font-semibold text-white">Class/Modality:</span> {drug.category}</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-grow overflow-y-auto p-8 space-y-10 custom-scrollbar">
          
          {/* Section 1: Indications */}
          <section>
            <div className="flex items-center gap-2 mb-4 text-slate-900">
              <Stethoscope className="w-5 h-5 text-indigo-600" />
              <h3 className="text-lg font-bold">Indications & Usage</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-indigo-50/50 p-4 rounded-xl border border-indigo-100">
                <span className="text-xs font-bold text-indigo-700 uppercase tracking-wider mb-2 block">Approved Indications</span>
                <ul className="list-disc list-inside text-sm text-slate-700 space-y-1">
                  {drug.indications?.map((ind, i) => <li key={i}>{ind}</li>)}
                </ul>
              </div>
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                <span className="text-xs font-bold text-slate-600 uppercase tracking-wider mb-2 block">Off-Label / Investigational</span>
                <ul className="list-disc list-inside text-sm text-slate-700 space-y-1">
                  {drug.offLabelUses?.map((ind, i) => <li key={i}>{ind}</li>)}
                </ul>
              </div>
            </div>
            <p className="mt-4 text-sm font-medium text-slate-600">
              <span className="text-indigo-600">Clinical Stage:</span> {drug.stageOfUse}
            </p>
          </section>

          {/* Section 2: MoA */}
          <section className="bg-slate-900 text-slate-100 p-6 rounded-2xl shadow-inner border border-slate-800">
            <div className="flex items-center gap-2 mb-3">
              <Microscope className="w-5 h-5 text-indigo-400" />
              <h3 className="text-lg font-bold">Mechanism of Action (MoA)</h3>
            </div>
            <p className="text-sm leading-relaxed text-slate-300">
              {drug.mechanismOfAction}
            </p>
          </section>

          {/* Section 3: Chemical Info */}
          <section>
            <div className="flex items-center gap-2 mb-4 text-slate-900">
              <FlaskConical className="w-5 h-5 text-indigo-600" />
              <h3 className="text-lg font-bold">Pharmaceutical Profile</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 border border-slate-200 rounded-xl">
                <span className="text-xs font-bold text-slate-400 uppercase block mb-1">Molecular Type</span>
                <span className="text-sm font-semibold text-slate-900">{drug.chemicalInfo?.molecularType}</span>
              </div>
              <div className="p-4 border border-slate-200 rounded-xl">
                <span className="text-xs font-bold text-slate-400 uppercase block mb-1">Route</span>
                <span className="text-sm font-semibold text-slate-900">{drug.chemicalInfo?.routeOfAdministration}</span>
              </div>
              <div className="p-4 border border-slate-200 rounded-xl">
                <span className="text-xs font-bold text-slate-400 uppercase block mb-1">Structure Description</span>
                <span className="text-xs text-slate-700 italic">{drug.chemicalInfo?.description}</span>
              </div>
            </div>
            {drug.chemicalInfo?.sourceUrl && (
              <div className="mt-3">
                <a href={drug.chemicalInfo.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-800 hover:underline">
                  <LinkIcon className="w-3 h-3" /> Chemical Profile Source
                </a>
              </div>
            )}
          </section>

          {/* Section 3.2: Patent Info */}
          {drug.patentInfo && (
            <section className="bg-amber-50/50 p-6 rounded-2xl border border-amber-100">
              <div className="flex items-center gap-2 mb-4 text-slate-900">
                <FileText className="w-5 h-5 text-amber-600" />
                <h3 className="text-lg font-bold">Patent Protection Information</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="p-4 bg-white border border-amber-200 rounded-xl shadow-sm">
                  <span className="text-[10px] font-bold text-amber-500 uppercase block mb-1">Status</span>
                  <span className={`text-sm font-bold ${
                    drug.patentInfo.status === 'Patented' ? 'text-green-600' :
                    drug.patentInfo.status === 'Expired' ? 'text-red-600' :
                    'text-slate-600'
                  }`}>
                    {drug.patentInfo.status}
                  </span>
                </div>
                <div className="p-4 bg-white border border-amber-200 rounded-xl shadow-sm">
                  <span className="text-[10px] font-bold text-amber-500 uppercase block mb-1">Issue Date</span>
                  <span className="text-sm font-semibold text-slate-900">{drug.patentInfo.issueDate || 'N/A'}</span>
                </div>
                <div className="p-4 bg-white border border-amber-200 rounded-xl shadow-sm">
                  <span className="text-[10px] font-bold text-amber-500 uppercase block mb-1">Expiry Date</span>
                  <span className="text-sm font-semibold text-slate-900">{drug.patentInfo.expiryDate || 'N/A'}</span>
                </div>
                <div className="p-4 bg-white border border-amber-200 rounded-xl shadow-sm">
                  <span className="text-[10px] font-bold text-amber-500 uppercase block mb-1">Patent Number</span>
                  <span className="text-sm font-semibold text-slate-900 font-mono italic">{drug.patentInfo.patentNumber || 'N/A'}</span>
                </div>
              </div>
              <p className="mt-3 text-[10px] text-amber-600/80 italic font-medium">
                Patent data is synthesized from regulatory filings and public intellectual property databases.
              </p>
            </section>
          )}

          {/* Section 3.5: Pharmacokinetics */}
          {drug.pharmacokinetics && (
            <section>
              <div className="flex items-center gap-2 mb-4 text-slate-900">
                <Activity className="w-5 h-5 text-indigo-600" />
                <h3 className="text-lg font-bold">Pharmacokinetics</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="p-4 border border-slate-200 rounded-xl bg-slate-50">
                  <span className="text-xs font-bold text-slate-400 uppercase block mb-1">Molecular Weight</span>
                  <span className="text-sm font-semibold text-slate-900">{drug.pharmacokinetics.molecularWeight}</span>
                </div>
                <div className="p-4 border border-slate-200 rounded-xl bg-slate-50">
                  <span className="text-xs font-bold text-slate-400 uppercase block mb-1">Solubility</span>
                  <span className="text-sm font-semibold text-slate-900">{drug.pharmacokinetics.solubility}</span>
                </div>
                <div className="p-4 border border-slate-200 rounded-xl bg-slate-50">
                  <span className="text-xs font-bold text-slate-400 uppercase block mb-1">Bioavailability</span>
                  <span className="text-sm font-semibold text-slate-900">{drug.pharmacokinetics.bioavailability}</span>
                </div>
                <div className="p-4 border border-slate-200 rounded-xl bg-slate-50">
                  <span className="text-xs font-bold text-slate-400 uppercase block mb-1">Half-Life</span>
                  <span className="text-sm font-semibold text-slate-900">{drug.pharmacokinetics.halfLife}</span>
                </div>
                <div className="p-4 border border-slate-200 rounded-xl bg-slate-50">
                  <span className="text-xs font-bold text-slate-400 uppercase block mb-1">Metabolic Routes</span>
                  <span className="text-sm font-semibold text-slate-900">{drug.pharmacokinetics.metabolicRoutes}</span>
                </div>
                <div className="p-4 border border-slate-200 rounded-xl bg-slate-50">
                  <span className="text-xs font-bold text-slate-400 uppercase block mb-1">CYP Interactions</span>
                  <span className="text-sm font-semibold text-slate-900">{drug.pharmacokinetics.cypInteractions}</span>
                </div>
              </div>
              {drug.pharmacokinetics.sourceUrl && (
                <div className="mt-3">
                  <a href={drug.pharmacokinetics.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-800 hover:underline">
                    <LinkIcon className="w-3 h-3" /> Pharmacokinetics Source
                  </a>
                </div>
              )}
            </section>
          )}

          {/* Section 4: Clinical Trials */}
          <section>
            <div className="flex items-center gap-2 mb-4 text-slate-900">
              <Activity className="w-5 h-5 text-indigo-600" />
              <h3 className="text-lg font-bold">Clinical Trials & Research</h3>
            </div>
            <div className="space-y-4">
              {drug.clinicalTrials?.map((trial, i) => (
                <div key={i} className="p-5 border border-slate-100 rounded-2xl bg-slate-50/50 hover:bg-slate-50 transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-slate-900 text-sm">{trial.trialTitle}</h4>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                      trial.status === 'completed' ? 'bg-green-100 text-green-700' :
                      trial.status === 'ongoing' ? 'bg-amber-100 text-amber-700' :
                      'bg-slate-200 text-slate-600'
                    }`}>
                      {trial.status} • {trial.phase}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mb-2 leading-relaxed">{trial.summary}</p>
                  <div className="bg-white p-3 rounded-lg border border-slate-200">
                    <span className="text-[10px] font-bold text-indigo-600 uppercase block mb-1">Key Outcomes</span>
                    <p className="text-[11px] text-slate-800 leading-tight">{trial.keyOutcomes}</p>
                  </div>
                  {trial.nctNumber && (
                    <div className="mt-3">
                      <a href={`https://clinicaltrials.gov/study/${trial.nctNumber}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-800 hover:underline">
                        <LinkIcon className="w-3 h-3" /> {trial.nctNumber}
                      </a>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Section 5: Benefits & Risks */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-green-700">
                <ShieldCheck className="w-5 h-5" />
                <h3 className="text-lg font-bold">Therapeutic Advantages</h3>
              </div>
              <ul className="space-y-2">
                {drug.benefits?.map((b, i) => (
                  <li key={i} className="flex flex-col gap-1.5 text-sm text-slate-700 bg-green-50 p-3 rounded-lg border border-green-100">
                    <div className="flex gap-2">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-1.5 flex-shrink-0"></div>
                      <span>{b.description}</span>
                    </div>
                    {b.sourceUrl && (
                      <a href={b.sourceUrl} target="_blank" rel="noopener noreferrer" className="ml-3.5 inline-flex items-center gap-1 text-xs font-medium text-green-700 hover:text-green-900 hover:underline">
                        <LinkIcon className="w-3 h-3" /> Source
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-amber-700">
                <AlertCircle className="w-5 h-5" />
                <h3 className="text-lg font-bold">Limitations & Risks</h3>
              </div>
              <ul className="space-y-2">
                {drug.risks?.map((r, i) => (
                  <li key={i} className="flex flex-col gap-1.5 text-sm text-slate-700 bg-amber-50 p-3 rounded-lg border border-amber-100">
                    <div className="flex gap-2">
                      <div className="w-1.5 h-1.5 bg-amber-500 rounded-full mt-1.5 flex-shrink-0"></div>
                      <span>{r.description}</span>
                    </div>
                    {r.sourceUrl && (
                      <a href={r.sourceUrl} target="_blank" rel="noopener noreferrer" className="ml-3.5 inline-flex items-center gap-1 text-xs font-medium text-amber-700 hover:text-amber-900 hover:underline">
                        <LinkIcon className="w-3 h-3" /> Source
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Section 6: Regulatory */}
          <section className="p-6 bg-indigo-50 rounded-2xl border border-indigo-100 flex items-center gap-6">
            <div className="bg-indigo-600 p-3 rounded-xl text-white">
              <Landmark className="w-6 h-6" />
            </div>
            <div className="flex-1">
               <h3 className="text-lg font-bold text-indigo-900">Regulatory & Market Status</h3>
               <p className="text-sm text-indigo-800 font-medium mb-2">{drug.regulatoryStatus}</p>
               <div className="flex flex-wrap gap-4">
                 {drug.regulatorySourceUrl && (
                   <a href={drug.regulatorySourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:text-indigo-800 hover:underline">
                     <LinkIcon className="w-3 h-3" /> Regulatory Source
                   </a>
                 )}
                 {drug.fdaAccessLink && (
                   <a href={drug.fdaAccessLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:text-indigo-800 hover:underline">
                     <ExternalLink className="w-3 h-3" /> Official FDA Access
                   </a>
                 )}
               </div>
            </div>
          </section>

          {/* Section 7: Latest News */}
          {drug.latestNews && drug.latestNews.length > 0 && (
            <section>
              <div className="flex items-center gap-2 mb-4 text-slate-900">
                <Newspaper className="w-5 h-5 text-indigo-600" />
                <h3 className="text-lg font-bold">Latest News & Developments</h3>
              </div>
              <div className="space-y-4">
                {drug.latestNews.map((news, i) => (
                  <div key={i} className="p-5 border border-slate-200 rounded-2xl bg-white shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-2 gap-4">
                      <h4 className="font-bold text-slate-900 text-sm leading-snug">{news.headline}</h4>
                      <span className="px-2.5 py-1 bg-slate-100 text-slate-600 rounded-md text-[10px] font-bold uppercase tracking-wider whitespace-nowrap">
                        {news.date}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 mb-3 leading-relaxed">{news.summary}</p>
                    {news.url && (
                      <a 
                        href={news.url} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-800 transition-colors"
                      >
                        {news.sourceName ? `Read on ${news.sourceName}` : 'Read full article'} <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Per-Drug Grounding Sources */}
          {drug.sourceUrls && drug.sourceUrls.length > 0 && (
            <section className="p-6 border border-slate-200 rounded-2xl bg-white shadow-sm">
              <div className="flex items-center gap-2 mb-4 text-slate-900">
                <LinkIcon className="w-5 h-5 text-indigo-600" />
                <h3 className="text-lg font-bold">Research Attribution</h3>
              </div>
              <p className="text-xs text-slate-500 mb-4">The following verified clinical and regulatory sources were used to synthesize this intelligence profile:</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {drug.sourceUrls.map((url, idx) => {
                  const isOfficial = isOfficialSource(url);
                  return (
                    <a 
                      key={idx}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center justify-between p-3 border rounded-xl transition-all group ${
                        isOfficial 
                        ? 'bg-blue-50 border-blue-200 hover:bg-blue-100' 
                        : 'bg-slate-50 border-slate-100 hover:bg-indigo-50 hover:border-indigo-200'
                      }`}
                    >
                      <div className="flex items-center gap-2 overflow-hidden">
                        {isOfficial && <Shield className="w-3 h-3 text-blue-600 flex-shrink-0" />}
                        <span className={`text-xs font-medium truncate max-w-[200px] ${isOfficial ? 'text-blue-700' : 'text-indigo-600'}`}>
                          {new URL(url).hostname.replace('www.', '')}
                        </span>
                      </div>
                      <ExternalLink className={`w-3 h-3 ${isOfficial ? 'text-blue-400 group-hover:text-blue-600' : 'text-slate-400 group-hover:text-indigo-600'}`} />
                    </a>
                  );
                })}
              </div>
              <div className="mt-4 p-3 bg-slate-50 border border-slate-100 rounded-lg text-[10px] text-slate-500 italic">
                Note: Regulatory links (FDA/EMA) are highlighted in blue. If a direct link is inaccessible, secondary authoritative sources (DailyMed/PubMed) are provided as verification.
              </div>
            </section>
          )}

          {/* Section 7: Final Summary */}
          <section className="p-6 border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50 italic text-slate-600 text-sm leading-relaxed">
            <div className="flex gap-2 mb-2 not-italic">
              <Info className="w-4 h-4 text-slate-400" />
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Medical Abstract</span>
            </div>
            {drug.summary}
          </section>

        </div>
      </div>
    </div>
  );
};

export default DrugDetails;
