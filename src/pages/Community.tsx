import React from 'react';
import { motion } from 'motion/react';
import { Users, Plus, Target, Calendar, ChevronRight, TrendingUp } from 'lucide-react';
import { MOCK_EQUB_GROUPS } from '@/src/constants';

export default function Community() {
  return (
    <div className="space-y-8">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-display font-bold text-white mb-2">Equb Groups</h1>
          <p className="text-zinc-500 font-medium">Coordinate with your community to achieve collective goals.</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-600/20">
          <Plus size={20} /> Create Group
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_EQUB_GROUPS.map((group, i) => (
          <motion.div 
            key={group.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 hover:border-indigo-500/50 transition-colors group cursor-pointer"
          >
            <div className="flex justify-between items-start mb-6">
              <div className="w-14 h-14 bg-zinc-950 rounded-2xl border border-zinc-800 flex items-center justify-center text-2xl font-bold text-indigo-400">
                {group.name.charAt(0)}
              </div>
              <div className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-[10px] font-bold uppercase tracking-widest rounded-full">
                Active
              </div>
            </div>

            <h3 className="text-xl font-display font-bold text-white mb-2">{group.name}</h3>
            <div className="flex items-center gap-2 text-zinc-500 text-sm mb-6">
              <Users size={16} />
              <span>{group.members} participants</span>
            </div>

            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-zinc-500">Monthly Pool</span>
                <span className="text-white font-bold">${group.totalPool}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-zinc-500">Individual Payout</span>
                <span className="text-white font-bold">${group.totalPool}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-zinc-500">Next Payout</span>
                <span className="text-white font-bold">{group.nextPayout}</span>
              </div>
            </div>

            <div className="relative h-2 bg-zinc-800 rounded-full overflow-hidden mb-6">
              <div className="absolute top-0 left-0 h-full w-[65%] bg-indigo-500 rounded-full" />
            </div>

            <button className="w-full py-3 bg-zinc-950 border border-zinc-800 text-white rounded-xl text-xs font-bold uppercase tracking-widest group-hover:bg-indigo-600 group-hover:border-indigo-600 transition-all">
              View Progress
            </button>
          </motion.div>
        ))}

        <div className="border-2 border-dashed border-zinc-800 rounded-3xl p-6 flex flex-col items-center justify-center text-center group hover:border-zinc-600 transition-colors cursor-pointer">
          <div className="w-14 h-14 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-500 mb-4 group-hover:bg-zinc-800 transition-colors">
            <Plus size={24} />
          </div>
          <h3 className="text-lg font-display font-bold text-zinc-400 group-hover:text-zinc-100 transition-colors">Find More Groups</h3>
          <p className="text-sm text-zinc-600 max-w-[200px] mt-2 tracking-tight">Explore public Equb groups in your region.</p>
        </div>
      </div>
      
      <section className="bg-zinc-900 border border-zinc-800 rounded-[40px] p-8 mt-12">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-2xl font-display font-bold text-white mb-4">How Equb Works</h2>
            <p className="text-zinc-400 leading-relaxed mb-8">
              Equb is a traditional African Peer-to-Peer saving system. Members contribute a fixed amount monthly, and each month, one member receives the entire pool. On AfriSave AI, we use Smart Contracts to ensure zero defaults and total transparency.
            </p>
            <div className="space-y-4">
              {[
                { title: 'Zero Fees', icon: <Target size={18} /> },
                { title: 'Verifiable on Chain', icon: <Target size={18} /> },
                { title: 'AI-Managed Fairness', icon: <Plus size={18} className="rotate-45" /> },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-sm font-medium text-zinc-300">
                  <div className="w-8 h-8 bg-zinc-950 rounded-lg flex items-center justify-center text-indigo-400">
                    {item.icon}
                  </div>
                  {item.title}
                </div>
              ))}
            </div>
          </div>
          <div className="relative aspect-square md:aspect-auto h-64 md:h-full bg-zinc-950 rounded-3xl border border-zinc-800 overflow-hidden">
             <div className="absolute inset-0 flex items-center justify-center opacity-30 grayscale blur-[2px]">
               <Users size={120} />
             </div>
             <div className="absolute inset-0 flex items-center justify-center p-8 text-center">
                <div className="p-6 bg-zinc-900/80 backdrop-blur-md rounded-2xl border border-white/5 shadow-2xl">
                   <p className="text-indigo-400 font-bold mb-2 uppercase tracking-widest text-[10px]">Upcoming Payout</p>
                   <p className="text-xl font-display font-bold text-white">$2,400.00</p>
                   <p className="text-xs text-zinc-500 mt-1 italic">Due in 5 days</p>
                </div>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
}
