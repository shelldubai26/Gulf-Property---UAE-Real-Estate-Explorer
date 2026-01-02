
import React, { useState, useEffect } from 'react';
import { Project } from '../types';
import { getInvestmentAnalysis } from '../services/geminiService';
import { 
  Building2, 
  MapPin, 
  Calendar, 
  TrendingUp, 
  Users, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles,
  Loader2,
  X
} from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  onClose: () => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onClose }) => {
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [loadingAnalysis, setLoadingAnalysis] = useState(false);

  const fetchAnalysis = async () => {
    setLoadingAnalysis(true);
    const result = await getInvestmentAnalysis(project);
    setAnalysis(result);
    setLoadingAnalysis(false);
  };

  useEffect(() => {
    setAnalysis(null);
  }, [project.id]);

  return (
    <div className="fixed inset-y-0 right-0 w-full md:w-[450px] bg-white shadow-2xl z-[2000] overflow-y-auto transform transition-transform duration-300">
      <div className="relative">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-colors z-10"
        >
          <X size={20} className="text-slate-900" />
        </button>
        <img 
          src={project.imageUrl} 
          alt={project.name} 
          className="w-full h-64 object-cover"
        />
      </div>

      <div className="p-6">
        <div className="mb-6">
          <div className="flex items-center gap-2 text-indigo-600 font-semibold text-sm mb-1">
            <Building2 size={16} />
            <span>{project.developer || 'N/A'}</span>
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">{project.name || 'N/A'}</h2>
          <div className="flex items-center gap-2 text-slate-500 text-sm">
            <MapPin size={16} />
            <span>{project.area || 'N/A'}, {project.emirate}</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-slate-50 p-3 rounded-xl">
            <span className="text-xs text-slate-500 block mb-1">Starting Price</span>
            <span className="text-lg font-bold text-slate-900">AED {project.startingPrice?.toLocaleString() || 'N/A'}</span>
          </div>
          <div className="bg-slate-50 p-3 rounded-xl">
            <span className="text-xs text-slate-500 block mb-1">Price per Sq Ft</span>
            <span className="text-lg font-bold text-slate-900">AED {project.pricePerSqFt?.toLocaleString() || 'N/A'}</span>
          </div>
          <div className="bg-slate-50 p-3 rounded-xl">
            <span className="text-xs text-slate-500 block mb-1">Handover</span>
            <div className="flex items-center gap-2">
              <Calendar size={14} className="text-indigo-500" />
              <span className="text-sm font-semibold">{project.handoverDate || 'N/A'}</span>
            </div>
          </div>
          <div className="bg-slate-50 p-3 rounded-xl">
            <span className="text-xs text-slate-500 block mb-1">Available Units</span>
            <span className="text-sm font-semibold">{project.availableUnits} / {project.totalUnits}</span>
          </div>
        </div>

        <div className="mb-8">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-4">Unit Composition</h3>
          <div className="space-y-3">
            {project.units.map((u, i) => (
              <div key={i} className="flex items-center justify-between p-3 border border-slate-100 rounded-lg">
                <div>
                  <div className="font-semibold text-slate-800">{u.type}</div>
                  <div className="text-xs text-slate-500">View: {u.view}</div>
                </div>
                <div className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-xs font-bold">
                  {u.count} Units
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-8">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-4">Investment Analysis</h3>
          <div className="grid grid-cols-3 gap-3">
            <div className="text-center p-3 rounded-xl border border-emerald-100 bg-emerald-50">
              <TrendingUp size={18} className="mx-auto text-emerald-600 mb-1" />
              <div className="text-lg font-bold text-emerald-700">{project.investmentMetrics.roi}%</div>
              <div className="text-[10px] text-emerald-600 font-medium">ROI</div>
            </div>
            <div className="text-center p-3 rounded-xl border border-blue-100 bg-blue-50">
              <CheckCircle2 size={18} className="mx-auto text-blue-600 mb-1" />
              <div className="text-lg font-bold text-blue-700">{project.investmentMetrics.rentalYield}%</div>
              <div className="text-[10px] text-blue-600 font-medium">Yield</div>
            </div>
            <div className="text-center p-3 rounded-xl border border-amber-100 bg-amber-50">
              <Users size={18} className="mx-auto text-amber-600 mb-1" />
              <div className="text-lg font-bold text-amber-700">{project.investmentMetrics.demandLevel}</div>
              <div className="text-[10px] text-amber-600 font-medium">Demand</div>
            </div>
          </div>
        </div>

        <div className="mt-8">
          {!analysis ? (
            <button 
              onClick={fetchAnalysis}
              disabled={loadingAnalysis}
              className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-slate-800 transition-all disabled:opacity-70 group"
            >
              {loadingAnalysis ? (
                <Loader2 size={20} className="animate-spin" />
              ) : (
                <>
                  <Sparkles size={20} className="text-amber-400 group-hover:scale-110 transition-transform" />
                  Ask AI Investment Consultant
                </>
              )}
            </button>
          ) : (
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
              <div className="flex items-center gap-2 mb-4 text-indigo-600 font-bold">
                <Sparkles size={18} />
                <span>AI Insight</span>
              </div>
              <div className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
                {analysis}
              </div>
              <button 
                onClick={() => setAnalysis(null)}
                className="mt-4 text-xs text-indigo-600 font-semibold hover:underline"
              >
                Refresh Analysis
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
