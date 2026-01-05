
import React, { useState } from 'react';
import { Search, BookOpen, Loader2, ExternalLink, Bookmark, Filter, Download } from 'lucide-react';
import { searchLibrary } from '../services/gemini';

const ResearchLibrary: React.FC = () => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [papers, setPapers] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const results = await searchLibrary(query);
      setPapers(results);
    } catch (err) {
      setError("Failed to fetch research papers. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const featuredJournals = [
    "The Lancet", "Nature", "Science", "NEJM", "World Bank Policy Research"
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="bg-slate-900 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden shadow-2xl">
        <div className="relative z-10">
          <h2 className="text-3xl font-bold mb-4">Scientific Archive</h2>
          <p className="text-slate-400 mb-8 max-w-xl">
            Access a curated database of meta-analyses, randomized controlled trials, and policy briefs.
          </p>
          <form onSubmit={handleSearch} className="relative max-w-2xl">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by keyword, journal, or author..."
              className="w-full pl-14 pr-32 py-4 bg-slate-800 border-slate-700 border rounded-2xl focus:ring-2 focus:ring-emerald-500 text-white transition-all"
            />
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 w-6 h-6" />
            <button
              type="submit"
              disabled={loading}
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-emerald-500 text-white px-6 py-2 rounded-xl font-bold hover:bg-emerald-400 transition-colors disabled:opacity-50"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Search'}
            </button>
          </form>
        </div>
        <div className="absolute -right-20 -bottom-20 opacity-10">
          <BookOpen className="w-96 h-96" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <aside className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2 text-sm uppercase tracking-wider">
              <Filter className="w-4 h-4 text-emerald-500" />
              Source Filters
            </h3>
            <div className="space-y-3">
              {featuredJournals.map(journal => (
                <label key={journal} className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer hover:text-emerald-600">
                  <input type="checkbox" className="rounded border-slate-300 text-emerald-500 focus:ring-emerald-500" />
                  {journal}
                </label>
              ))}
            </div>
          </div>
        </aside>

        <div className="lg:col-span-3 space-y-6">
          {loading && (
            <div className="flex flex-col items-center justify-center py-20 space-y-4">
              <Loader2 className="w-10 h-10 text-emerald-500 animate-spin" />
              <p className="text-slate-500">Indexing global publications...</p>
            </div>
          )}

          {error && <div className="p-6 bg-rose-50 text-rose-600 rounded-2xl border border-rose-100">{error}</div>}

          {!loading && papers.length === 0 && !error && (
            <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
              <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <h3 className="text-slate-800 font-bold">No research selected</h3>
              <p className="text-slate-500 text-sm">Enter a search query to browse the library.</p>
            </div>
          )}

          {papers.map((paper, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all group">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded font-bold uppercase mb-2 inline-block">
                    {paper.source} • {paper.year}
                  </span>
                  <h4 className="text-xl font-bold text-slate-900 leading-tight group-hover:text-emerald-600 transition-colors">
                    {paper.title}
                  </h4>
                </div>
                <button className="text-slate-400 hover:text-emerald-500">
                  <Bookmark className="w-5 h-5" />
                </button>
              </div>
              <p className="text-slate-600 text-sm mb-6 line-clamp-3 leading-relaxed">
                {paper.abstract}
              </p>
              <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                <div className="flex gap-4">
                  <div className="flex items-center gap-1 text-xs text-slate-400">
                    <span className="font-bold text-slate-700">{paper.impactFactor || 'N/A'}</span> Impact Factor
                  </div>
                </div>
                <div className="flex gap-3">
                  <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg">
                    <Download className="w-4 h-4" />
                  </button>
                  <a 
                    href={paper.url || `https://scholar.google.com/scholar?q=${encodeURIComponent(paper.title)}`}
                    target="_blank"
                    className="flex items-center gap-2 bg-slate-50 text-slate-700 px-4 py-2 rounded-xl text-xs font-bold hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
                  >
                    Read Paper <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ResearchLibrary;
