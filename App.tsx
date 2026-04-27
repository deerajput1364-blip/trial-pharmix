
import React, { useState, useCallback } from 'react';
import Layout from './components/Layout';
import { GeminiService } from './services/geminiService';
import { IntelligenceReport, DrugInfo, ViewMode } from './types';
import { ExportService } from './services/exportService';
import DrugCard from './components/DrugCard';
import DrugDetails from './components/DrugDetails';
import ResearchPanel from './components/ResearchPanel';
import MethodologyPanel from './components/MethodologyPanel';
import ComparisonView from './components/ComparisonView';
import { Search, Loader2, Info, Sparkles, Filter, ExternalLink, Activity, Copy, Download, FileText, FileSpreadsheet, ChevronDown, BellRing } from 'lucide-react';

const App: React.FC = () => {
  const [query, setQuery] = useState('');
  const [report, setReport] = useState<IntelligenceReport | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedDrug, setSelectedDrug] = useState<DrugInfo | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('search');
  const [compareList, setCompareList] = useState<DrugInfo[]>([]);
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  
  const [filterMolecularType, setFilterMolecularType] = useState<string>('');
  const [filterDrugClass, setFilterDrugClass] = useState<string>('');
  const [filterClinicalStage, setFilterClinicalStage] = useState<string>('');
  const [filterPatentStatus, setFilterPatentStatus] = useState<string>('');

  const [isSubscribed, setIsSubscribed] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const TRENDING_TOPICS = [
    'Glioblastoma',
    'Hypertension',
    'Non-Small Cell Lung Cancer',
    'Crohn\'s Disease',
    'Rheumatoid Arthritis',
    'Type 2 Diabetes',
    'Alzheimer\'s Disease',
    'Multiple Sclerosis',
    'Psoriasis',
    'Atopic Dermatitis',
    'Parkinson\'s Disease',
    'Heart Failure',
    'Chronic Kidney Disease',
    'Migraine',
    'Systemic Lupus Erythematosus',
    'Osteoarthritis',
    'Breast Cancer',
    'Melanoma',
    'Schizophrenia',
    'Major Depressive Disorder'
  ];

  const suggestions = query.trim().length >= 1 
    ? TRENDING_TOPICS.filter(t => t.toLowerCase().includes(query.toLowerCase()))
    : [];

  const handleSearch = useCallback(async (e?: React.FormEvent, directQuery?: string) => {
    if (e) e.preventDefault();
    const searchQuery = directQuery || query;
    if (!searchQuery.trim()) return;

    setLoading(true);
    setError(null);
    setReport(null);
    setSelectedDrug(null);
    setCompareList([]);
    setFilterMolecularType('');
    setFilterDrugClass('');
    setFilterClinicalStage('');
    setIsSubscribed(false);
    setShowSuggestions(false);

    try {
      const result = await GeminiService.generateIntelligenceReport(searchQuery);
      setReport(result);
      setViewMode('report');
      // If it was a deep selection, we update query too
      if (directQuery) setQuery(directQuery);
    } catch (err: any) {
      console.error(err);
      setError('Failed to generate intelligence report. Please try a different query.');
    } finally {
      setLoading(false);
    }
  }, [query]);

  const toggleCompare = (drug: DrugInfo, e: React.MouseEvent) => {
    e.stopPropagation();
    setCompareList(prev => {
      const exists = prev.find(d => d.id === drug.id);
      if (exists) {
        return prev.filter(d => d.id !== drug.id);
      }
      return [...prev, drug];
    });
  };

  const handleExport = async (format: 'docx' | 'xlsx') => {
    if (!report) return;
    setIsExporting(true);
    setShowExportMenu(false);
    try {
      if (format === 'docx') {
        await ExportService.exportToWord(report);
      } else {
        ExportService.exportToExcel(report);
      }
    } catch (err) {
      console.error("Export failed:", err);
      alert("Failed to generate export file.");
    } finally {
      setIsExporting(false);
    }
  };

  const molecularTypes = Array.from(new Set(report?.drugs.map(d => d.chemicalInfo?.molecularType).filter(Boolean)));
  const drugClasses = Array.from(new Set(report?.drugs.map(d => d.category).filter(Boolean)));
  const clinicalStages = Array.from(new Set(report?.drugs.map(d => d.stageOfUse).filter(Boolean)));
  const patentStatuses = ['Patented', 'Generic', 'Expired', 'Unknown'];

  const filteredDrugs = report?.drugs.filter(drug => {
    if (filterMolecularType && drug.chemicalInfo?.molecularType !== filterMolecularType) return false;
    if (filterDrugClass && drug.category !== filterDrugClass) return false;
    if (filterClinicalStage && drug.stageOfUse !== filterClinicalStage) return false;
    if (filterPatentStatus && drug.patentInfo?.status !== filterPatentStatus) return false;
    return true;
  }) || [];

  const renderContent = () => {
    switch (viewMode) {
      case 'research':
        return <ResearchPanel />;
      case 'methodology':
        return <MethodologyPanel />;
      case 'compare':
        return <ComparisonView drugs={compareList} onBack={() => setViewMode('report')} />;
      default:
        return (
          <div className="flex flex-col items-center">
            {/* Search Hero Section */}
            <div className={`w-full max-w-4xl transition-all duration-700 ease-in-out ${viewMode === 'search' ? 'mt-20' : 'mt-0'}`}>
              {viewMode === 'search' && (
                <div className="text-center mb-10">
                  <h1 className="text-5xl font-extrabold text-slate-900 tracking-tight mb-4 leading-tight">
                    Drug & Clinical <br /> 
                    <span className="text-indigo-600">Intelligence Platform</span>
                  </h1>
                  <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                    Real-time pharmaceutical research assistant powered by Gemini 3. 
                    Search conditions to reveal mechanism of action, chemical profiles, and clinical trial maps.
                  </p>
                </div>
              )}

              <div className="relative group w-full mb-8">
                <form onSubmit={handleSearch} className="relative w-full">
                  <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
                    <Search className={`w-6 h-6 transition-colors ${loading ? 'text-indigo-500 animate-pulse' : 'text-slate-400 group-focus-within:text-indigo-500'}`} />
                  </div>
                  <input
                    type="text"
                    className="w-full pl-14 pr-32 py-5 bg-white border-2 border-slate-200 rounded-2xl shadow-sm focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 transition-all text-lg outline-none placeholder:text-slate-400"
                    placeholder="Enter condition (e.g. Rheumatoid Arthritis, Diabetes Mellitus Type 2)"
                    value={query}
                    onChange={(e) => {
                      setQuery(e.target.value);
                      setShowSuggestions(true);
                    }}
                    onFocus={() => setShowSuggestions(true)}
                    disabled={loading}
                  />
                  <button
                    type="submit"
                    disabled={loading || !query.trim()}
                    className="absolute right-3 inset-y-2 px-6 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2"
                  >
                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
                    {loading ? 'Analyzing...' : 'Analyze'}
                  </button>
                </form>

                {/* Suggestions Dropdown */}
                {showSuggestions && suggestions.length > 0 && !loading && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-slate-200 rounded-2xl shadow-xl z-[60] overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="p-3 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Trending Suggestions</span>
                      <button 
                        onClick={() => setShowSuggestions(false)}
                        className="text-xs text-slate-400 hover:text-slate-600"
                      >
                        Close
                      </button>
                    </div>
                    <div className="max-h-64 overflow-y-auto">
                      {suggestions.map((s, idx) => (
                        <button
                          key={idx}
                          type="button"
                          className="w-full text-left px-5 py-3.5 hover:bg-indigo-50 transition-colors flex items-center gap-3 border-b border-slate-50 last:border-0"
                          onClick={() => {
                            setQuery(s);
                            handleSearch(undefined, s);
                          }}
                        >
                          <Activity className="w-4 h-4 text-indigo-400" />
                          <span className="text-slate-700 font-medium">{s}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {viewMode === 'search' && (
                <div className="flex flex-wrap justify-center gap-3 mt-6">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mr-2 py-1">Trending Research:</span>
                  {TRENDING_TOPICS.slice(0, 8).map(q => (
                    <button
                      key={q}
                      onClick={() => {
                        setQuery(q);
                        handleSearch(undefined, q);
                      }}
                      className="px-4 py-1.5 bg-white border border-slate-200 rounded-full text-sm font-medium text-slate-600 hover:border-indigo-400 hover:text-indigo-600 transition-colors shadow-sm"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Results Section */}
            {loading && (
              <div className="w-full max-w-4xl py-20 flex flex-col items-center justify-center">
                <div className="relative">
                   <Activity className="w-16 h-16 text-indigo-500 animate-pulse" />
                   <div className="absolute inset-0 border-4 border-indigo-100 rounded-full animate-ping opacity-25"></div>
                </div>
                <p className="mt-8 text-slate-600 font-medium text-center max-w-xs">
                  Synthesizing clinical trial data and molecular profiles using Google Search grounding...
                </p>
              </div>
            )}

            {error && (
              <div className="w-full max-w-4xl p-6 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-4 text-red-700 mb-8 animate-in slide-in-from-top-4">
                <div className="bg-red-100 p-2 rounded-lg">
                  <Info className="w-5 h-5" />
                </div>
                <p className="font-medium">{error}</p>
              </div>
            )}

            {report && !loading && (
              <div className="w-full space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-500">
                <div className="flex flex-col md:flex-row items-center justify-between border-b border-slate-200 pb-4 mb-4 gap-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-indigo-100 text-indigo-700 rounded-lg">
                      <Activity className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="flex items-center gap-3">
                        <h2 className="text-2xl font-bold text-slate-900 capitalize">{report.condition}</h2>
                        <button 
                          onClick={() => setIsSubscribed(!isSubscribed)}
                          className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-colors ${isSubscribed ? 'bg-green-100 text-green-700 border border-green-200' : 'bg-slate-100 text-slate-600 border border-slate-200 hover:bg-slate-200'}`}
                        >
                          <BellRing className="w-3.5 h-3.5" />
                          {isSubscribed ? 'Subscribed to Alerts' : 'Subscribe to Alerts'}
                        </button>
                      </div>
                      <p className="text-sm text-slate-500 mt-1">Clinical Drug Intelligence Profile • {report.drugs.length} Primary Agents Found</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 relative">
                    <div className="relative">
                      <button 
                        onClick={() => setShowExportMenu(!showExportMenu)}
                        disabled={isExporting}
                        className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors shadow-sm"
                      >
                        {isExporting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
                        Download Report
                        <ChevronDown className={`w-4 h-4 transition-transform ${showExportMenu ? 'rotate-180' : ''}`} />
                      </button>

                      {showExportMenu && (
                        <div className="absolute right-0 mt-2 w-48 bg-white border border-slate-200 rounded-xl shadow-xl z-[70] overflow-hidden animate-in fade-in zoom-in duration-100 origin-top-right">
                          <button 
                            onClick={() => handleExport('docx')}
                            className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 border-b border-slate-100 transition-colors"
                          >
                            <FileText className="w-4 h-4 text-blue-500" />
                            Word Document (.docx)
                          </button>
                          <button 
                            onClick={() => handleExport('xlsx')}
                            className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
                          >
                            <FileSpreadsheet className="w-4 h-4 text-green-500" />
                            Excel Sheet (.xlsx)
                          </button>
                        </div>
                      )}
                    </div>

                    <button 
                      onClick={() => setShowFilters(!showFilters)}
                      className={`flex items-center gap-2 px-4 py-2 border rounded-lg text-sm font-bold transition-colors ${showFilters || filterMolecularType || filterDrugClass || filterClinicalStage || filterPatentStatus ? 'border-indigo-500 text-indigo-700 bg-indigo-50' : 'border-slate-200 text-slate-700 hover:bg-slate-50'}`}
                    >
                      <Filter className="w-4 h-4" /> Filters
                      {(filterMolecularType || filterDrugClass || filterClinicalStage || filterPatentStatus) && (
                        <span className="flex items-center justify-center w-5 h-5 ml-1 text-xs text-white bg-indigo-600 rounded-full">
                          {[filterMolecularType, filterDrugClass, filterClinicalStage, filterPatentStatus].filter(Boolean).length}
                        </span>
                      )}
                    </button>
                    <button 
                      onClick={() => setViewMode('compare')}
                      disabled={compareList.length < 2}
                      className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-bold hover:bg-slate-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                       <Copy className="w-4 h-4" /> Compare Selected ({compareList.length})
                    </button>
                  </div>
                </div>

                {showFilters && (
                  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm mb-6 animate-in fade-in slide-in-from-top-2">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest">Filter Results</h3>
                      <button 
                        onClick={() => {
                          setFilterMolecularType('');
                          setFilterDrugClass('');
                          setFilterClinicalStage('');
                          setFilterPatentStatus('');
                        }}
                        className="text-xs font-bold text-indigo-600 hover:text-indigo-800"
                      >
                        Clear All
                      </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-500 mb-2">Drug Class / Modality</label>
                        <select 
                          value={filterDrugClass}
                          onChange={(e) => setFilterDrugClass(e.target.value)}
                          className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                        >
                          <option value="">All Classes</option>
                          {drugClasses.map((cls, i) => (
                            <option key={i} value={cls}>{cls}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-500 mb-2">Molecular Type</label>
                        <select 
                          value={filterMolecularType}
                          onChange={(e) => setFilterMolecularType(e.target.value)}
                          className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                        >
                          <option value="">All Types</option>
                          {molecularTypes.map((type, i) => (
                            <option key={i} value={type}>{type}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-500 mb-2">Clinical Stage</label>
                        <select 
                          value={filterClinicalStage}
                          onChange={(e) => setFilterClinicalStage(e.target.value)}
                          className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                        >
                          <option value="">All Stages</option>
                          {clinicalStages.map((stage, i) => (
                            <option key={i} value={stage}>{stage}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-500 mb-2">Patent Status</label>
                        <select 
                          value={filterPatentStatus}
                          onChange={(e) => setFilterPatentStatus(e.target.value)}
                          className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                        >
                          <option value="">All Patent Statuses</option>
                          {patentStatuses.map((status, i) => (
                            <option key={i} value={status}>{status}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {filteredDrugs.map((drug) => (
                    <DrugCard 
                      key={drug.id} 
                      drug={drug} 
                      onClick={() => setSelectedDrug(drug)}
                      onCompareToggle={(e) => toggleCompare(drug, e)}
                      isSelected={compareList.some(d => d.id === drug.id)}
                    />
                  ))}
                  {filteredDrugs.length === 0 && (
                    <div className="col-span-full py-12 text-center">
                      <p className="text-slate-500 font-medium">No drugs match the selected filters.</p>
                      <button 
                        onClick={() => {
                          setFilterMolecularType('');
                          setFilterDrugClass('');
                          setFilterClinicalStage('');
                          setFilterPatentStatus('');
                        }}
                        className="mt-4 text-indigo-600 font-bold hover:underline"
                      >
                        Clear Filters
                      </button>
                    </div>
                  )}
                </div>

                {report.sources && report.sources.length > 0 && (
                  <div className="mt-12 bg-slate-50 p-6 rounded-2xl border border-slate-200">
                    <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-4 flex items-center gap-2">
                      <ExternalLink className="w-4 h-4 text-indigo-500" />
                      Grounded Intelligence Sources
                    </h3>
                    <div className="flex flex-wrap gap-4">
                      {report.sources.map((src, idx) => (
                        <a 
                          key={idx} 
                          href={src.uri} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-xs text-indigo-600 hover:text-indigo-800 hover:underline flex items-center gap-1 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm"
                        >
                          {src.title}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Floating Detail View */}
            {selectedDrug && (
              <DrugDetails 
                drug={selectedDrug} 
                onClose={() => setSelectedDrug(null)} 
              />
            )}
          </div>
        );
    }
  };

  return (
    <Layout currentView={viewMode} onViewChange={setViewMode} report={report}>
      {renderContent()}
    </Layout>
  );
};

export default App;
