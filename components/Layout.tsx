
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Globe, Search, BookOpen, Activity, LayoutDashboard, Github, Languages } from 'lucide-react';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const [lang, setLang] = useState(localStorage.getItem('solvepath_lang') || 'en');

  useEffect(() => {
    localStorage.setItem('solvepath_lang', lang);
    // Dispatch custom event to notify components
    window.dispatchEvent(new CustomEvent('langChange', { detail: lang }));
  }, [lang]);

  const isActive = (path: string) => location.pathname === path;

  const navItems = [
    { path: '/', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/explore', label: 'Problem Explorer', icon: Search },
    { path: '/library', label: 'Research Library', icon: BookOpen },
    { path: '/impact', label: 'Impact Tracker', icon: Activity },
  ];

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 w-64 bg-slate-900 text-white hidden md:flex flex-col shadow-xl z-20">
        <div className="p-6">
          <div className="flex items-center gap-2 mb-8">
            <div className="bg-emerald-500 p-2 rounded-lg">
              <Globe className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight">SolvePath</span>
          </div>

          <nav className="space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  isActive(item.path)
                    ? 'bg-emerald-500 text-white font-medium shadow-lg shadow-emerald-500/20'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-auto p-6 border-t border-slate-800">
          <div className="bg-slate-800 rounded-xl p-4">
            <p className="text-xs text-slate-400 mb-2 font-medium uppercase tracking-wider">Powered By</p>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-[10px] font-bold">G</div>
              <span className="text-sm font-semibold">Gemini 3 Pro</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 p-4 md:p-8">
        <header className="flex justify-between items-center mb-8 bg-white p-4 rounded-2xl shadow-sm md:bg-transparent md:p-0 md:rounded-none md:shadow-none">
          <div className="md:hidden flex items-center gap-2">
            <Globe className="w-6 h-6 text-emerald-500" />
            <span className="text-xl font-bold">SolvePath</span>
          </div>
          
          <div className="hidden md:block">
            <h1 className="text-2xl font-bold text-slate-900">Researching Solutions</h1>
            <p className="text-slate-500 text-sm">Empowering change with evidence-based strategies.</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-slate-100 rounded-xl px-3 py-1.5 border border-slate-200">
              <Languages className="w-4 h-4 text-slate-500" />
              <select 
                value={lang} 
                onChange={(e) => setLang(e.target.value)}
                className="bg-transparent text-sm font-semibold text-slate-700 outline-none cursor-pointer"
              >
                <option value="en">English</option>
                <option value="es">Español</option>
                <option value="fr">Français</option>
                <option value="de">Deutsch</option>
                <option value="zh">中文</option>
                <option value="hi">हिन्दी</option>
              </select>
            </div>
            
            <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors hidden sm:block">
              <Github className="w-5 h-5" />
            </button>
            <div className="w-10 h-10 bg-emerald-100 text-emerald-700 font-bold flex items-center justify-center rounded-full border-2 border-emerald-200">
              SP
            </div>
          </div>
        </header>

        {children}
      </main>
    </div>
  );
};

export default Layout;
