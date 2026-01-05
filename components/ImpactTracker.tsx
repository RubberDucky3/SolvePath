
import React, { useState } from 'react';
import { Activity, TrendingDown, TrendingUp, Info, Globe, Calendar } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const ImpactTracker: React.FC = () => {
  const [activeMetric, setActiveMetric] = useState('poverty');

  // Realistic historical data based on global reports (World Bank, UN)
  const dataMap: Record<string, any[]> = {
    poverty: [
      { year: '1990', value: 36.2 },
      { year: '1995', value: 30.1 },
      { year: '2000', value: 25.4 },
      { year: '2005', value: 18.9 },
      { year: '2010', value: 14.3 },
      { year: '2015', value: 10.1 },
      { year: '2020', value: 9.3 },
      { year: '2023', value: 8.4 },
    ],
    emissions: [
      { year: '1990', value: 22.1 },
      { year: '1995', value: 23.5 },
      { year: '2000', value: 25.2 },
      { year: '2005', value: 29.8 },
      { year: '2010', value: 33.4 },
      { year: '2015', value: 35.1 },
      { year: '2020', value: 34.8 },
      { year: '2023', value: 37.2 },
    ],
    literacy: [
      { year: '1990', value: 76 },
      { year: '2000', value: 81 },
      { year: '2010', value: 84 },
      { year: '2015', value: 86 },
      { year: '2023', value: 87 },
    ]
  };

  const metrics = [
    { id: 'poverty', name: 'Global Poverty Rate (%)', color: '#10b981', trend: 'down', desc: 'People living below $2.15 a day.' },
    { id: 'emissions', name: 'Global CO2 (Gt)', color: '#ef4444', trend: 'up', desc: 'Annual energy-related emissions.' },
    { id: 'literacy', name: 'Youth Literacy (%)', color: '#3b82f6', trend: 'up', desc: 'Ability to read and write (ages 15-24).' }
  ];

  const activeMetricData = metrics.find(m => m.id === activeMetric);

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Global Impact Tracker</h2>
          <p className="text-slate-500">Monitoring key indicators for the Sustainable Development Goals (SDGs).</p>
        </div>
        <div className="flex items-center gap-2 bg-white p-2 rounded-xl shadow-sm border border-slate-100">
          <Calendar className="w-4 h-4 text-slate-400" />
          <span className="text-sm font-bold text-slate-700">1990 — 2024</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {metrics.map(m => (
          <button
            key={m.id}
            onClick={() => setActiveMetric(m.id)}
            className={`p-6 rounded-2xl text-left border transition-all ${
              activeMetric === m.id 
                ? 'bg-white border-emerald-500 ring-4 ring-emerald-500/5 shadow-lg' 
                : 'bg-white border-slate-100 hover:border-slate-300 shadow-sm'
            }`}
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-xl ${activeMetric === m.id ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-500'}`}>
                <Activity className="w-5 h-5" />
              </div>
              {m.trend === 'down' ? <TrendingDown className="text-emerald-500" /> : <TrendingUp className="text-rose-500" />}
            </div>
            <h3 className="font-bold text-slate-900 mb-1">{m.name}</h3>
            <p className="text-xs text-slate-500 leading-relaxed">{m.desc}</p>
          </button>
        ))}
      </div>

      <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: activeMetricData?.color }} />
            <h3 className="font-bold text-xl text-slate-900">{activeMetricData?.name}</h3>
          </div>
          <div className="flex gap-2">
            <button className="text-xs font-bold text-slate-400 hover:text-slate-900">Annual</button>
            <button className="text-xs font-bold text-slate-900 border-b-2 border-slate-900">Decadal</button>
          </div>
        </div>

        <div className="h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={dataMap[activeMetric]}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={activeMetricData?.color} stopOpacity={0.3}/>
                  <stop offset="95%" stopColor={activeMetricData?.color} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
              />
              <Area 
                type="monotone" 
                dataKey="value" 
                stroke={activeMetricData?.color} 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorValue)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-8 flex flex-col md:flex-row gap-6 p-6 bg-slate-50 rounded-2xl border border-slate-100">
          <div className="flex-shrink-0">
            <Info className="w-6 h-6 text-blue-500" />
          </div>
          <div>
            <h4 className="font-bold text-slate-900 mb-2">Contextual Analysis</h4>
            <p className="text-sm text-slate-600 leading-relaxed">
              {activeMetric === 'poverty' 
                ? "The sharp decline since 1990 is primarily attributed to growth in East Asia and China. However, sub-Saharan Africa has seen slower progress, exacerbated by recent global economic shocks."
                : activeMetric === 'emissions'
                ? "Despite growth in renewables, global emissions reached a record high in 2023. Decoupling economic growth from CO2 output remains the primary challenge for the next decade."
                : "Global literacy gains reflect massive investment in primary education. Current focus is shifting towards 'learning poverty'—ensuring children not only attend school but also achieve proficiency."}
            </p>
            <div className="mt-4 flex items-center gap-4">
              <span className="text-xs font-bold text-slate-400 flex items-center gap-1">
                <Globe className="w-3 h-3" /> Data Source: World Bank Open Data (2024)
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImpactTracker;
