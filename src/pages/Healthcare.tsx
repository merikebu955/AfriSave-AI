import React from 'react';
import { HeartPulse, Activity, UserPlus, FileText, ClipboardList, Clock, Info } from 'lucide-react';

export default function Healthcare() {
  return (
    <div className="space-y-8 pb-10">
      <header className="mb-8">
        <h1 className="text-3xl font-display font-bold text-white mb-2 uppercase tracking-wide">Health AI</h1>
        <p className="text-zinc-500 font-medium">AI symptom checker, telemedicine, and health analytics.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-[40px] relative overflow-hidden group hover:border-rose-500/50 transition-colors">
             <div className="absolute right-0 top-0 p-8 opacity-5">
               <HeartPulse size={150} />
             </div>
             <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-rose-500/10 rounded-2xl flex items-center justify-center text-rose-500">
                   <Activity size={32} />
                </div>
                <div>
                   <h3 className="text-2xl font-bold">AI Diagnostics Online</h3>
                   <p className="text-zinc-500 text-sm">Describe your symptoms to our medical AI.</p>
                </div>
             </div>
             
             <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-4 mb-4 min-h-[150px] flex flex-col justify-end">
                <div className="space-y-4">
                   <div className="bg-zinc-800 text-white p-3 rounded-2xl rounded-tl-none w-fit text-sm">
                      Hello! I am your AI Health Assistant. How are you feeling today?
                   </div>
                </div>
             </div>
             <div className="flex gap-2">
                <input type="text" placeholder="I have a headache and mild fever..." className="flex-1 bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-rose-500 transition-colors" />
                <button className="bg-rose-500 hover:bg-rose-600 text-white px-6 py-3 rounded-xl font-bold transition-colors">Analyze</button>
             </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
             <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl">
                <UserPlus className="text-indigo-400 mb-4" size={24} />
                <h4 className="font-bold mb-2">Telemedicine Portal</h4>
                <p className="text-xs text-zinc-500 mb-4">Connect with doctors across Africa instantly.</p>
                <div className="space-y-3">
                   <div className="flex items-center gap-3 bg-zinc-950 p-3 rounded-xl border border-zinc-800">
                      <div className="w-10 h-10 bg-zinc-800 rounded-full" />
                      <div>
                         <p className="text-sm font-bold">Dr. Sarah Mensah</p>
                         <p className="text-[10px] text-emerald-500">Available Now</p>
                      </div>
                   </div>
                   <button className="w-full py-2 bg-indigo-600/20 text-indigo-400 rounded-xl text-sm font-bold hover:bg-indigo-600/30">Book Consultation</button>
                </div>
             </div>
             <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl">
                <FileText className="text-brand-primary mb-4" size={24} />
                <h4 className="font-bold mb-2">Digital Prescriptions</h4>
                <p className="text-xs text-zinc-500 mb-4">Order AI-verified prescriptions online.</p>
                <div className="flex justify-between items-center bg-zinc-950 p-3 rounded-xl border border-zinc-800">
                   <p className="text-sm font-bold opacity-50">No active prescriptions</p>
                </div>
             </div>
          </div>
        </div>

        <div className="space-y-6">
           <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl">
              <h4 className="font-bold mb-4 flex items-center gap-2">Vitals Monitoring</h4>
              <div className="space-y-6">
                 <div>
                   <div className="flex justify-between text-sm font-bold mb-2"><span>Heart Rate</span> <span className="text-rose-400 flex items-center gap-1">72 bpm</span></div>
                   <div className="h-12 w-full flex items-end gap-1">
                      {[ 60, 65, 70, 75, 72, 68, 71, 74, 72, 70 ].map((h, i) => (
                         <div key={i} className="flex-1 bg-rose-500/20 rounded-t-sm" style={{ height: `${(h/100)*100}%` }} />
                      ))}
                   </div>
                 </div>
                 <div className="p-4 bg-zinc-950 border border-zinc-800 rounded-2xl flex items-start gap-3">
                    <Info className="text-indigo-400 shrink-0" size={16} />
                    <p className="text-xs text-zinc-400">Connect your smartwatch to enable real-time tracking and automated emergency alerts.</p>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
