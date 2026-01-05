
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Utensils, HeartPulse, GraduationCap, CloudRain, ShieldAlert, Droplets } from 'lucide-react';
import { GlobalDomain } from '../types';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();

  const domains = [
    { id: 'hunger', name: GlobalDomain.HUNGER, icon: Utensils, color: 'bg-orange-500', count: '1,240+', description: 'Addressing stunting, food security, and nutrient access.' },
    { id: 'health', name: GlobalDomain.HEALTH, icon: HeartPulse, color: 'bg-rose-500', count: '850+', description: 'Preventing disease spread and improving maternal health.' },
    { id: 'education', name: GlobalDomain.EDUCATION, icon: GraduationCap, color: 'bg-blue-500', count: '620+', description: 'Improving literacy and narrowing the digital divide.' },
    { id: 'climate', name: GlobalDomain.CLIMATE, icon: CloudRain, color: 'bg-emerald-500', count: '2,100+', description: 'Adapting to rising sea levels and sustainable energy.' },
    { id: 'poverty', name: GlobalDomain.POVERTY, icon: ShieldAlert, color: 'bg-purple-500', count: '430+', description: 'Universal basic income trials and micro-financing.' },
    { id: 'wash', name: GlobalDomain.WASH, icon: Droplets, color: 'bg-cyan-500', count: '310+', description: 'Point-of-use water filtration and sanitation systems.' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Hero */}
      <div className="relative overflow-hidden bg-emerald-600 rounded-3xl p-8 md:p-12 text-white shadow-2xl shadow-emerald-500/20">
        <div className="relative z-10 max-w-2xl">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">Evidence for a Better World</h2>
          <p className="text-emerald-50 text-lg mb-8 opacity-90">
            Stop guessing. Discover interventions backed by randomized controlled trials and scientific consensus.
          </p>
          <button 
            onClick={() => navigate('/explore')}
            className="bg-white text-emerald-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-emerald-50 transition-colors shadow-lg flex items-center gap-2 group"
          >
            Start Exploring
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
        <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none">
          <GlobeIllustration />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="text-slate-500 text-sm font-medium mb-1 uppercase tracking-wider">Validated Solutions</div>
          <div className="text-3xl font-bold text-slate-900">5,432</div>
          <div className="mt-2 text-xs text-emerald-600 font-medium">+124 this month</div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="text-slate-500 text-sm font-medium mb-1 uppercase tracking-wider">Research Papers</div>
          <div className="text-3xl font-bold text-slate-900">8.2M</div>
          <div className="mt-2 text-xs text-blue-600 font-medium">Real-time API access</div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="text-slate-500 text-sm font-medium mb-1 uppercase tracking-wider">Active Implementations</div>
          <div className="text-3xl font-bold text-slate-900">12,109</div>
          <div className="mt-2 text-xs text-orange-600 font-medium">Across 145 countries</div>
        </div>
      </div>

      {/* Domains Grid */}
      <div>
        <h3 className="text-xl font-bold text-slate-800 mb-6">Browse by Global Challenge</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {domains.map((domain) => (
            <div 
              key={domain.id} 
              className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow group cursor-pointer"
              onClick={() => navigate(`/explore?domain=${domain.id}`)}
            >
              <div className={`${domain.color} w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-white shadow-lg`}>
                <domain.icon className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-lg mb-2 group-hover:text-emerald-600 transition-colors">{domain.name}</h4>
              <p className="text-slate-500 text-sm mb-4 leading-relaxed">
                {domain.description}
              </p>
              <div className="flex justify-between items-center text-xs text-slate-400 font-medium">
                <span>{domain.count} interventions</span>
                <span className="flex items-center gap-1 group-hover:text-emerald-600">
                  Browse <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const GlobeIllustration = () => (
  <svg viewBox="0 0 200 200" fill="currentColor" className="w-full h-full">
    <path d="M100 0C44.8 0 0 44.8 0 100s44.8 100 100 100 100-44.8 100-100S155.2 0 100 0zm0 180c-44.1 0-80-35.9-80-80s35.9-80 80-80 80 35.9 80 80-35.9 80-80 80z" />
    <path d="M100 30c-38.6 0-70 31.4-70 70s31.4 70 70 70 70-31.4 70-70-31.4-70-70-70zm0 120c-27.6 0-50-22.4-50-50s22.4-50 50-50 50 22.4 50 50-22.4 50-50 50z" />
  </svg>
);

export default Dashboard;
