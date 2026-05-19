import React from 'react';
import { Landmark, FileSignature, Fingerprint, Map, Users } from 'lucide-react';

export default function Government() {
  return (
    <div className="space-y-8 pb-10">
      <header className="mb-8">
        <h1 className="text-3xl font-display font-bold text-white mb-2 uppercase tracking-wide">Smart Governance</h1>
        <p className="text-zinc-500 font-medium">Digital citizen IDs, tax automation, and public service AI.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
           <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-[40px] relative overflow-hidden group hover:border-indigo-500/30 transition-colors">
              <div className="absolute right-0 top-0 p-8 opacity-5">
                 <Landmark size={150} />
              </div>
              <div className="flex flex-col sm:flex-row gap-8 items-start sm:items-center relative z-10">
                 <div className="w-32 h-32 bg-zinc-950 border-2 border-indigo-500/50 rounded-2xl flex items-center justify-center p-2 relative overflow-hidden">
                    <Fingerprint className="text-indigo-500 opacity-20 absolute inset-0 w-full h-full p-4" />
                    <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=AFRICASAVA_ID_001" alt="QR ID" className="relative z-10 rounded-xl" />
                 </div>
                 <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-[10px] font-bold uppercase tracking-widest mb-4">
                       Verified Citizen Identity
                    </div>
                    <h3 className="text-3xl font-bold mb-1">Amadou Diallo</h3>
                    <p className="text-zinc-400 text-sm mb-4">ID: NID-8472-A93</p>
                    <div className="flex gap-4 text-xs font-bold">
                       <span className="bg-zinc-800 px-3 py-1.5 rounded-lg text-white">Tax Status: Current</span>
                       <span className="bg-zinc-800 px-3 py-1.5 rounded-lg text-white">Voter Reg: Active</span>
                    </div>
                 </div>
              </div>
           </div>

           <div className="grid sm:grid-cols-2 gap-6">
              <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl group hover:bg-zinc-800/50 transition-colors cursor-pointer">
                 <FileSignature className="text-emerald-500 mb-4" size={32} />
                 <h4 className="font-bold text-lg mb-2">Automated Tax Portal</h4>
                 <p className="text-sm text-zinc-500 mb-4">AI processes your income and deductions automatically based on smart contracts.</p>
                 <span className="text-xs font-bold text-emerald-500 uppercase flex items-center gap-1">Review Draft Form &rarr;</span>
              </div>
              <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl group hover:bg-zinc-800/50 transition-colors cursor-pointer">
                 <Users className="text-indigo-400 mb-4" size={32} />
                 <h4 className="font-bold text-lg mb-2">Smart Voting System</h4>
                 <p className="text-sm text-zinc-500 mb-4">Secure, blockchain-verified digital voting platform. No lines, no fraud.</p>
                 <span className="text-xs font-bold text-indigo-400 uppercase flex items-center gap-1">No Active Elections</span>
              </div>
           </div>
        </div>

        <div className="space-y-6">
           <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl min-h-[400px] flex flex-col">
              <h4 className="font-bold mb-4 flex items-center gap-2">
                <Map size={20} className="text-brand-primary" /> Smart City Alerts
              </h4>
              <div className="flex-1 bg-zinc-950 border border-zinc-800 rounded-2xl p-4 overflow-hidden relative">
                 <img src="https://picsum.photos/seed/citymap/400/600?blur=1.5&grayscale" className="absolute inset-0 w-full h-full object-cover opacity-20" alt="Map" referrerPolicy="no-referrer" />
                 <div className="relative z-10 space-y-3">
                    <div className="p-3 bg-amber-500/10 border border-amber-500/20 backdrop-blur-md rounded-xl text-amber-500">
                       <p className="text-xs font-bold mb-1">Traffic Anomaly Detected</p>
                       <p className="text-[10px] opacity-80">Highway Route 4 experiencing 40% slowdown. AI rerouting public transit.</p>
                    </div>
                    <div className="p-3 bg-indigo-500/10 border border-indigo-500/20 backdrop-blur-md rounded-xl text-indigo-400">
                       <p className="text-xs font-bold mb-1">Power Grid Optimization</p>
                       <p className="text-[10px] opacity-80">Sector 7 load balancing active. Solar reserves discharging.</p>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
