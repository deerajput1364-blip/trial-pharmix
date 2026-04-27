
import React, { useState, useMemo } from 'react';
import { Github, ShieldAlert, Activity, BookOpen, Microscope, Home, Bell, CheckCircle2, FileText, FlaskConical, ExternalLink } from 'lucide-react';
import { ViewMode, IntelligenceReport } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  currentView: ViewMode;
  onViewChange: (view: ViewMode) => void;
  report?: IntelligenceReport | null;
}

const Layout: React.FC<LayoutProps> = ({ children, currentView, onViewChange, report }) => {
  const [showNotifications, setShowNotifications] = useState(false);

  const mockNotifications = [
    {
      id: 1,
      type: 'trial',
      title: 'New Clinical Trial Registered',
      message: 'Phase III trial (NCT05390882) for novel GLP-1 agonist was newly registered today.',
      time: '2 hours ago',
      icon: FlaskConical,
      color: 'text-blue-500',
      bg: 'bg-blue-50',
      sourceName: 'ClinicalTrials.gov',
      sourceUrl: 'https://clinicaltrials.gov/study/NCT05390882'
    },
    {
      id: 2,
      type: 'publication',
      title: 'Recent Publication Indexed',
      message: 'New study on long-term cardiovascular outcomes published in NEJM.',
      time: '5 hours ago',
      icon: FileText,
      color: 'text-indigo-500',
      bg: 'bg-indigo-50',
      sourceName: 'NEJM',
      sourceUrl: 'https://www.nejm.org/doi/full/10.1056/NEJMoa2307563'
    },
    {
      id: 3,
      type: 'approval',
      title: 'Approval Status Update',
      message: 'FDA grants Fast Track designation for targeted oncology therapy.',
      time: '1 day ago',
      icon: CheckCircle2,
      color: 'text-green-500',
      bg: 'bg-green-50',
      sourceName: 'FDA.gov',
      sourceUrl: 'https://www.fda.gov/news-events/press-announcements'
    }
  ];

  const notifications = useMemo(() => {
    if (!report) return mockNotifications;
    
    const notifs: any[] = [];
    let idCounter = 1;
    
    report.drugs.forEach(drug => {
      // Add trials
      drug.clinicalTrials?.forEach(trial => {
        if (trial.status === 'ongoing' || trial.status === 'unknown') {
          notifs.push({
            id: idCounter++,
            type: 'trial',
            title: 'New Clinical Trial Registered',
            message: `Phase ${trial.phase} trial (${trial.nctNumber || 'NCT Unknown'}) for ${drug.genericName} was newly registered.`,
            time: 'Real-time',
            icon: FlaskConical,
            color: 'text-blue-500',
            bg: 'bg-blue-50',
            sourceName: 'ClinicalTrials.gov',
            sourceUrl: trial.nctNumber ? `https://clinicaltrials.gov/study/${trial.nctNumber}` : `https://clinicaltrials.gov/search?term=${encodeURIComponent(drug.genericName)}`
          });
        }
      });
      
      // Add news
      drug.latestNews?.forEach(news => {
        notifs.push({
          id: idCounter++,
          type: 'publication',
          title: 'Recent Publication / News',
          message: `${drug.genericName}: ${news.headline}`,
          time: news.date || 'Real-time',
          icon: FileText,
          color: 'text-indigo-500',
          bg: 'bg-indigo-50',
          sourceName: news.sourceName || 'News Source',
          sourceUrl: news.url || `https://news.google.com/search?q=${encodeURIComponent(drug.genericName)}`
        });
      });
    });
    
    // Shuffle and take top 15 to make it look like a real feed, or just take the first 15
    return notifs.length > 0 ? notifs.slice(0, 15) : mockNotifications;
  }, [report]);

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer group"
            onClick={() => onViewChange('search')}
          >
            <div className="bg-indigo-600 p-2 rounded-lg group-hover:bg-indigo-700 transition-colors">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-slate-900 tracking-tight">Pharmix</span>
            <span className="hidden md:block text-xs font-semibold px-2 py-1 bg-indigo-50 text-indigo-700 rounded-full border border-indigo-100">Intelligence Alpha</span>
          </div>
          <nav className="flex items-center gap-2 md:gap-6">
            <button 
              onClick={() => onViewChange('search')}
              className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${currentView === 'search' || currentView === 'report' ? 'text-indigo-600' : 'text-slate-600 hover:text-indigo-600'}`}
            >
              <Home className="w-4 h-4" />
              <span className="hidden sm:inline">Portal</span>
            </button>
            <button 
              onClick={() => onViewChange('research')}
              className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${currentView === 'research' ? 'text-indigo-600' : 'text-slate-600 hover:text-indigo-600'}`}
            >
              <Microscope className="w-4 h-4" />
              <span className="hidden sm:inline">Research Lab</span>
            </button>
            <button 
              onClick={() => onViewChange('methodology')}
              className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${currentView === 'methodology' ? 'text-indigo-600' : 'text-slate-600 hover:text-indigo-600'}`}
            >
              <BookOpen className="w-4 h-4" />
              <span className="hidden sm:inline">Methodology</span>
            </button>
            <div className="h-4 w-px bg-slate-200 mx-2"></div>
            
            <div className="relative">
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 text-slate-400 hover:text-slate-900 transition-colors rounded-full hover:bg-slate-100"
              >
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
              </button>

              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-white border border-slate-200 rounded-2xl shadow-xl z-[70] overflow-hidden animate-in fade-in zoom-in duration-100 origin-top-right">
                  <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                    <h3 className="font-bold text-slate-900">Notifications</h3>
                    <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-2 py-1 rounded-full">{notifications.length} New</span>
                  </div>
                  <div className="max-h-[400px] overflow-y-auto custom-scrollbar">
                    {notifications.map((notif) => (
                      <div 
                        key={notif.id} 
                        className="p-4 border-b border-slate-50 hover:bg-slate-50 transition-colors cursor-pointer flex gap-4"
                        onClick={() => window.open(notif.sourceUrl, '_blank')}
                      >
                        <div className={`p-2 rounded-xl h-fit ${notif.bg}`}>
                          <notif.icon className={`w-5 h-5 ${notif.color}`} />
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-slate-900 mb-1">{notif.title}</h4>
                          <p className="text-xs text-slate-600 leading-relaxed mb-2">{notif.message}</p>
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">{notif.time}</span>
                            <a 
                              href={notif.sourceUrl} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="text-[10px] font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 bg-indigo-50 px-2 py-0.5 rounded"
                              onClick={(e) => e.stopPropagation()}
                            >
                              {notif.sourceName} <ExternalLink className="w-3 h-3" />
                            </a>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button className="text-slate-400 hover:text-slate-900 transition-colors p-2 rounded-full hover:bg-slate-100">
              <Github className="w-5 h-5" />
            </button>
          </nav>
        </div>
      </header>

      <main className="flex-grow max-w-7xl mx-auto w-full px-4 py-8">
        {children}
      </main>

      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-8 items-start justify-between">
            <div className="max-w-md">
              <div className="flex items-center gap-2 mb-4">
                <Activity className="w-6 h-6 text-indigo-400" />
                <span className="text-white font-bold text-lg">Pharmix Intelligence</span>
              </div>
              <p className="text-sm leading-relaxed">
                Powered by Gemini 3 and advanced clinical datasets. Designed for medical researchers, pharmaceutical analysts, and healthcare professionals to accelerate discovery.
              </p>
            </div>
            <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 max-w-2xl">
              <div className="flex gap-3 items-start text-indigo-300 mb-2">
                <ShieldAlert className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <h4 className="font-semibold text-white">Clinical Disclaimer</h4>
              </div>
              <p className="text-xs leading-relaxed text-slate-400">
                Pharmix is an AI-powered Drug & Clinical Intelligence Assistant designed for educational, research, and healthcare decision-support purposes only. 
                <strong> This platform does NOT provide medical advice, diagnosis, or treatment recommendations.</strong> 
                The information provided is generated using AI models and may not be exhaustive or accurate. 
                Always consult with a qualified healthcare professional for medical concerns.
              </p>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
            <p>© 2024 Pharmix AI Research. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
              <a href="#" className="hover:text-white transition-colors">Security</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
