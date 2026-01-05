
import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Search, Loader2, Sparkles, Filter, CheckCircle2, AlertCircle, TrendingUp, ChevronRight, Zap, History } from 'lucide-react';
import { analyzeProblem, findSolutions } from '../services/gemini';
import { ProblemAnalysis, Solution } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const ProblemExplorer: React.FC = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<ProblemAnalysis | null>(null);
  const [solutions, setSolutions] = useState<Solution[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [lang, setLang] = useState(localStorage.getItem('solvepath_lang') || 'en');

  useEffect(() => {
    const handleLang = (e: any) => setLang(e.detail);
    window.addEventListener('langChange', handleLang);
    return () => window.removeEventListener('langChange', handleLang);
  }, []);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError(null);
    try {
      const problemAnalysis = await analyzeProblem(query, lang);
      setAnalysis(problemAnalysis);
      const results = await findSolutions(query, problemAnalysis, lang);
      setSolutions(results.solutions);
    } catch (err: any) {
      console.error(err);
      setError("Failed to process request. Please check your connection and API key.");
    } finally {
      setLoading(false);
    }
  };

  const chartData = solutions.map(s => ({
    name: s.name.length > 20 ? s.name.substring(0, 17) + '...' : s.name,
    effectiveness: s.evidenceQuality === 'High' ? 90 : s.evidenceQuality === 'Medium' ? 65 : 40,
    cost: 50,
  }));

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <Sparkles className="text-emerald-500" />
          Innovation Lab
        </h2>
        <form onSubmit={handleSearch} className="relative">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Describe a global challenge to solve..."
            className="w-full pl-14 pr-32 py-5 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-emerald-500 text-lg transition-all"
          />
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 w-6 h-6" />
          <button
            type="submit"
            disabled={loading}
            className="absolute right-3 top-1/2 -translate-y-1/2 bg-slate-900 text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-slate-800 transition-colors disabled:opacity-50 flex items-center gap-2"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Engineer Solution'}
          </button>
        </form>
      </div>

      {error && (
        <div className="bg-rose-50 border border-rose-100 text-rose-600 p-4 rounded-xl flex items-center gap-3">
          <AlertCircle className="w-5 h-5" />
          {error}
        </div>
      )}

      {loading && (
        <div className="flex flex-col items-center justify-center py-20 space-y-4">
          <Loader2 className="w-12 h-12 text-emerald-500 animate-spin" />
          <div className="text-center">
            <p className="text-lg font-medium text-slate-700">Synthesizing New Interventions...</p>
            <p className="text-slate-400">Analyzing flaws in standard practices to propose improvements</p>
          </div>
        </div>
      )}

      {analysis && !loading && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2 uppercase text-xs tracking-wider">
                <Filter className="w-4 h-4" />
                Structural Analysis
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Domain</label>
                  <span className="bg-emerald-50 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full uppercase">
                    {analysis.category}
                  </span>
                </div>
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Impacted Group</label>
                  <p className="text-sm font-medium text-slate-700">{analysis.affectedPopulation}</p>
                </div>
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Scale</label>
                  <p className="text-sm font-medium text-slate-700">{analysis.geographicScope}</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2 uppercase text-xs tracking-wider">
                <TrendingUp className="w-4 h-4" />
                Root Causes
              </h3>
              <ul className="space-y-3">
                {analysis.rootCauses.map((cause, i) => (
                  <li key={i} className="flex gap-3 text-sm text-slate-600 leading-relaxed">
                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-2 flex-shrink-0" />
                    {cause}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Zap className="text-amber-500 w-5 h-5" />
              Evolved Interventions
            </h3>
            {solutions.map((solution) => (
              <div 
                key={solution.id} 
                className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all cursor-pointer group relative overflow-hidden"
                onClick={() => navigate(`/solution/${solution.id}`, { state: { solution, query } })}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-3">
                      <h4 className="text-lg font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">
                        {solution.name}
                      </h4>
                      <span className="bg-amber-100 text-amber-700 text-[10px] font-bold px-2 py-0.5 rounded-md flex items-center gap-1">
                        <Zap className="w-3 h-3" />
                        EVOLVED
                      </span>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-emerald-500 transition-transform group-hover:translate-x-1" />
                </div>
                <p className="text-sm text-slate-700 italic leading-relaxed mb-4">
                  {solution.innovationReasoning}
                </p>
                <div className="grid grid-cols-3 gap-4 border-t border-slate-50 pt-4">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase tracking-widest block mb-1">Impact</span>
                    <span className="text-sm font-semibold text-slate-700">{solution.effectiveness}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase tracking-widest block mb-1">Build Time</span>
                    <span className="text-sm font-semibold text-slate-700">{solution.timeframe}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase tracking-widest block mb-1">Efficiency</span>
                    <span className="text-sm font-semibold text-slate-700">{solution.cost}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProblemExplorer;
