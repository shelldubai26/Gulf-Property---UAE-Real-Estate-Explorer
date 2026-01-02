
import React, { useState, useMemo } from 'react';
import MapContainer from './components/MapContainer';
import ProjectCard from './components/ProjectCard';
import { MOCK_PROJECTS } from './data/mockData';
import { Project, Emirate } from './types';
import { 
  Building, 
  Search, 
  Map as MapIcon, 
  LayoutDashboard, 
  HelpCircle,
  ChevronDown,
  Globe
} from 'lucide-react';

const App: React.FC = () => {
  const [selectedEmirate, setSelectedEmirate] = useState<Emirate | 'All'>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const emirates = ['All', Emirate.DUBAI, Emirate.ABU_DHABI, Emirate.RAK];

  return (
    <div className="flex h-screen bg-white">
      {/* Sidebar - Desktop */}
      <div className={`hidden md:flex flex-col w-20 lg:w-72 border-r border-slate-100 transition-all duration-300 ${isSidebarOpen ? '' : 'lg:w-20'}`}>
        <div className="p-6 border-b border-slate-100 flex items-center gap-3">
          <div className="bg-indigo-600 p-2 rounded-xl text-white">
            <Globe size={24} />
          </div>
          {isSidebarOpen && <span className="font-bold text-xl tracking-tight text-slate-900 hidden lg:block">GulfProperty</span>}
        </div>

        <div className="flex-1 py-8 overflow-y-auto">
          <nav className="px-4 space-y-2">
            <button className="flex items-center gap-4 w-full p-3 rounded-xl bg-indigo-50 text-indigo-700 font-bold transition-all">
              <MapIcon size={20} />
              {isSidebarOpen && <span className="hidden lg:block">Project Map</span>}
            </button>
            <button className="flex items-center gap-4 w-full p-3 rounded-xl text-slate-500 hover:bg-slate-50 font-semibold transition-all">
              <LayoutDashboard size={20} />
              {isSidebarOpen && <span className="hidden lg:block">Market Insights</span>}
            </button>
            <button className="flex items-center gap-4 w-full p-3 rounded-xl text-slate-500 hover:bg-slate-50 font-semibold transition-all">
              <Building size={20} />
              {isSidebarOpen && <span className="hidden lg:block">Developers</span>}
            </button>
          </nav>

          <div className="mt-8 px-4">
            {isSidebarOpen && <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest px-3 mb-4 hidden lg:block">Regions</h3>}
            <div className="space-y-1">
              {emirates.map((e) => (
                <button
                  key={e}
                  onClick={() => setSelectedEmirate(e as any)}
                  className={`flex items-center justify-between w-full p-3 rounded-xl transition-all ${
                    selectedEmirate === e 
                      ? 'bg-slate-900 text-white shadow-lg' 
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold">{isSidebarOpen ? (e === 'All' ? 'Whole UAE' : e) : e.charAt(0)}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-slate-100">
          <button className="flex items-center gap-4 w-full p-3 text-slate-400 hover:text-slate-600 font-semibold transition-all">
            <HelpCircle size={20} />
            {isSidebarOpen && <span className="hidden lg:block">How it works</span>}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col relative">
        {/* Top Header */}
        <header className="h-16 md:h-20 bg-white/80 backdrop-blur-md border-b border-slate-100 flex items-center justify-between px-4 md:px-8 sticky top-0 z-[1001]">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-slate-50 rounded-lg lg:flex hidden"
            >
              <ChevronDown className={isSidebarOpen ? 'rotate-90' : '-rotate-90'} size={20} />
            </button>
            <div className="md:hidden flex items-center gap-2">
               <Globe className="text-indigo-600" size={24} />
               <span className="font-bold">GP</span>
            </div>
            <h2 className="text-lg font-bold text-slate-800 ml-4 hidden md:block">
              {selectedEmirate === 'All' ? 'UAE Real Estate Explorer' : `${selectedEmirate} Projects`}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Search areas or developers..." 
                className="bg-slate-100 border-none rounded-full py-2 pl-10 pr-4 w-64 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              />
            </div>
            <button className="bg-indigo-600 text-white px-4 py-2 rounded-full text-sm font-bold shadow-md hover:bg-indigo-700 transition-all">
              Contact Agent
            </button>
          </div>
        </header>

        {/* Map View */}
        <main className="flex-1 relative">
          <MapContainer 
            projects={MOCK_PROJECTS} 
            selectedEmirate={selectedEmirate}
            onProjectSelect={(p) => setSelectedProject(p)} 
          />

          {/* Floating Stats */}
          <div className="absolute top-4 left-4 z-[1000] hidden lg:flex gap-4">
            <div className="bg-white p-4 rounded-2xl shadow-xl border border-slate-100 min-w-[160px]">
              <div className="text-xs text-slate-400 font-bold uppercase mb-1">Avg. Price Growth</div>
              <div className="flex items-end gap-2">
                <span className="text-2xl font-bold text-slate-900">+8.4%</span>
                <span className="text-xs text-emerald-500 font-bold mb-1 mb-1">Yearly</span>
              </div>
            </div>
            <div className="bg-white p-4 rounded-2xl shadow-xl border border-slate-100 min-w-[160px]">
              <div className="text-xs text-slate-400 font-bold uppercase mb-1">Rental Yield</div>
              <div className="flex items-end gap-2">
                <span className="text-2xl font-bold text-slate-900">7.2%</span>
                <span className="text-xs text-indigo-500 font-bold mb-1">Dubai Avg.</span>
              </div>
            </div>
          </div>
        </main>

        {/* Project Card Slider */}
        {selectedProject && (
          <ProjectCard 
            project={selectedProject} 
            onClose={() => setSelectedProject(null)} 
          />
        )}
      </div>
    </div>
  );
};

export default App;
