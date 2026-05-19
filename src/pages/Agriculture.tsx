import React from 'react';
import { Sprout, CloudRain, Sun, Thermometer, Wind, AlertTriangle, Drone, TrendingUp } from 'lucide-react';

export default function Agriculture() {
  return (
    <div className="space-y-8 pb-10">
      <header className="mb-8">
        <h1 className="text-3xl font-display font-bold text-white mb-2 uppercase tracking-wide">Smart Agriculture AI</h1>
        <p className="text-zinc-500 font-medium">Crop disease detection, weather predictions, and satellite field analysis.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
           <div className="grid sm:grid-cols-3 gap-4">
              <div className="bg-emerald-500/10 border border-emerald-500/20 p-6 rounded-3xl text-emerald-500">
                 <CloudRain className="mb-4" size={24} />
                 <p className="text-sm font-bold mb-1">Precipitation</p>
                 <p className="text-2xl font-bold">45%</p>
                 <p className="text-xs opacity-70">Next 48 Hours</p>
              </div>
              <div className="bg-amber-500/10 border border-amber-500/20 p-6 rounded-3xl text-amber-500">
                 <Sun className="mb-4" size={24} />
                 <p className="text-sm font-bold mb-1">UV Index</p>
                 <p className="text-2xl font-bold">8.4</p>
                 <p className="text-xs opacity-70">High Exposure</p>
              </div>
              <div className="bg-indigo-500/10 border border-indigo-500/20 p-6 rounded-3xl text-indigo-400">
                 <Thermometer className="mb-4" size={24} />
                 <p className="text-sm font-bold mb-1">Soil Temp</p>
                 <p className="text-2xl font-bold">24°C</p>
                 <p className="text-xs opacity-70">Optimal for Maize</p>
              </div>
           </div>

           <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-[40px] relative overflow-hidden group">
              <div className="flex justify-between items-start mb-6">
                 <div>
                   <h3 className="text-2xl font-bold flex items-center gap-2"><Drone className="text-emerald-500" /> Satellite Crop Analysis</h3>
                   <p className="text-sm text-zinc-500">Active Drone Scan: Sector 4B</p>
                 </div>
                 <span className="px-3 py-1 bg-zinc-800 text-zinc-300 text-xs font-bold uppercase tracking-widest rounded-full">
                   Processing
                 </span>
              </div>
              <div className="aspect-video bg-zinc-950 rounded-2xl border border-zinc-800 relative overflow-hidden flex items-center justify-center">
                 <div className="absolute inset-x-0 h-1 bg-emerald-500/50 shadow-[0_0_20px_rgba(16,185,129,1)] z-20 animate-[scan_3s_ease-in-out_infinite]" />
                 <img src="https://picsum.photos/seed/farm/800/400?grayscale" className="absolute inset-0 w-full h-full object-cover opacity-30" alt="" referrerPolicy="no-referrer" />
                 <style dangerouslySetInnerHTML={{__html: `
                    @keyframes scan {
                      0% { top: 0; }
                      50% { top: 100%; }
                      100% { top: 0; }
                    }
                 `}} />
                 <div className="z-10 p-4 bg-zinc-900/80 backdrop-blur-md rounded-xl border border-white/5 text-center">
                    <Sprout className="mx-auto text-emerald-500 mb-2" size={32} />
                    <p className="font-bold text-emerald-500">Crop Health Index: 92%</p>
                    <p className="text-xs text-zinc-400">Yield expectancy is above average.</p>
                 </div>
              </div>
           </div>
        </div>

        <div className="space-y-6">
           <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl">
              <h4 className="font-bold mb-4 flex items-center gap-2 text-rose-400">
                <AlertTriangle size={20} /> AI Alerts
              </h4>
              <div className="space-y-4">
                 <div className="p-4 bg-zinc-950 border border-rose-500/20 rounded-2xl">
                    <p className="text-sm font-bold text-rose-400 mb-1">Pest Prediction Detected</p>
                    <p className="text-xs text-zinc-400">AI models suggest a 78% probability of Fall Armyworm in Sector 2. Recommend early intervention.</p>
                 </div>
                 <div className="p-4 bg-zinc-950 border border-amber-500/20 rounded-2xl">
                    <p className="text-sm font-bold text-amber-500 mb-1">Irrigation Notice</p>
                    <p className="text-xs text-zinc-400">Moisture levels dropping. Smart irrigation scheduled for 18:00.</p>
                 </div>
              </div>
           </div>

           <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl">
              <h4 className="font-bold mb-4 flex items-center gap-2">Market Prices</h4>
              <div className="space-y-4">
                 {[
                   { name: 'Coffee (Arabica)', price: '$3.45/kg', trend: '+2.1%' },
                   { name: 'Maize', price: '$210/ton', trend: '-0.5%' },
                   { name: 'Sorghum', price: '$320/ton', trend: '+1.4%' }
                 ].map((item, i) => (
                    <div key={i} className="flex justify-between items-center bg-zinc-950 p-3 rounded-xl border border-zinc-800">
                       <p className="text-sm font-bold">{item.name}</p>
                       <div className="text-right">
                          <p className="text-sm">{item.price}</p>
                          <p className={`text-xs ${item.trend.startsWith('+') ? 'text-emerald-500' : 'text-rose-500'}`}>{item.trend}</p>
                       </div>
                    </div>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
