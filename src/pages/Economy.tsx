import React from 'react';
import { BarChart3, TrendingUp, TrendingDown, PieChart, LineChart, Globe } from 'lucide-react';

export default function Economy() {
  return (
    <div className="space-y-8 pb-10">
      <header className="mb-8">
        <h1 className="text-3xl font-display font-bold text-white mb-2 uppercase tracking-wide">Economic Intelligence</h1>
        <p className="text-zinc-500 font-medium">Predictive analytics, business forecasting, and macro-economic dashboards.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
           <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl">
                 <div className="flex justify-between items-start mb-4">
                    <p className="text-sm font-bold text-zinc-400">Regional Inflation Prediction</p>
                    <BarChart3 className="text-indigo-400" size={20} />
                 </div>
                 <div className="flex items-end gap-3 mb-2">
                    <h3 className="text-4xl font-display font-bold text-white">8.4%</h3>
                    <div className="flex items-center text-rose-500 text-sm font-bold pb-1 bg-rose-500/10 px-2 rounded-lg">
                       <TrendingUp size={14} className="mr-1" /> +0.2%
                    </div>
                 </div>
                 <p className="text-xs text-zinc-500">Predicted for Q3 2026 based on market data</p>
              </div>
              <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl">
                 <div className="flex justify-between items-start mb-4">
                    <p className="text-sm font-bold text-zinc-400">Startup Investment Index</p>
                    <PieChart className="text-emerald-500" size={20} />
                 </div>
                 <div className="flex items-end gap-3 mb-2">
                    <h3 className="text-4xl font-display font-bold text-white">142.5</h3>
                    <div className="flex items-center text-emerald-500 text-sm font-bold pb-1 bg-emerald-500/10 px-2 rounded-lg">
                       <TrendingUp size={14} className="mr-1" /> +12.4
                    </div>
                 </div>
                 <p className="text-xs text-zinc-500">Tech sector showing highest growth potential</p>
              </div>
           </div>

           <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-[40px]">
              <div className="flex justify-between items-center mb-6">
                 <h3 className="text-xl font-bold flex items-center gap-2"><LineChart className="text-indigo-500" /> GDP Monitoring AI</h3>
                 <button className="text-xs px-3 py-1 bg-zinc-800 text-white rounded-full">Explore Data</button>
              </div>
              <div className="h-64 bg-zinc-950 rounded-2xl border border-zinc-800 flex items-center justify-center p-6 relative">
                 {/* Fake Chart bars */}
                 <div className="w-full h-full flex items-end justify-between gap-2 overflow-hidden">
                    {[40, 45, 30, 50, 60, 55, 70, 65, 80, 85, 95, 90].map((h, i) => (
                       <div key={i} className="flex-1 bg-indigo-500/20 rounded-t-md relative group hover:bg-indigo-500/40 transition-colors" style={{ height: `${h}%` }}>
                          <div className="absolute opacity-0 group-hover:opacity-100 -top-8 left-1/2 -translate-x-1/2 bg-white text-black text-[10px] font-bold px-2 py-1 rounded shadow-xl transition-opacity">
                             Vol: {h}k
                          </div>
                       </div>
                    ))}
                 </div>
                 <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 to-transparent pointer-events-none" />
              </div>
           </div>
        </div>

        <div className="space-y-6">
           <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl">
              <h4 className="font-bold mb-4 flex items-center gap-2 text-white">
                <Globe size={20} className="text-brand-primary" /> Cross-Border Trade
              </h4>
              <p className="text-sm text-zinc-400 mb-6">Real-time trade flow predictions powered by deep learning.</p>
              <div className="space-y-4">
                 <div className="p-4 bg-zinc-950 border border-zinc-800 rounded-2xl">
                    <div className="flex justify-between items-center mb-2">
                       <span className="text-xs font-bold text-zinc-300">Exports</span>
                       <span className="text-xs font-bold text-emerald-500">+14%</span>
                    </div>
                    <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden"><div className="h-full bg-emerald-500 w-[65%]" /></div>
                 </div>
                 <div className="p-4 bg-zinc-950 border border-zinc-800 rounded-2xl">
                    <div className="flex justify-between items-center mb-2">
                       <span className="text-xs font-bold text-zinc-300">Imports</span>
                       <span className="text-xs font-bold text-rose-500">-2%</span>
                    </div>
                    <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden"><div className="h-full bg-rose-500 w-[42%]" /></div>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
