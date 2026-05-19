import React from 'react';
import { motion } from 'motion/react';
import { 
  ArrowUpRight, 
  ArrowDownLeft, 
  Wallet, 
  TrendingUp, 
  Users, 
  ChevronRight,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { MOCK_USER_BALANCE, MOCK_EQUB_GROUPS } from '@/src/constants';
import { cn } from '@/src/lib/utils';

import { UserBalance } from '@/src/constants';

function StatCard({ title, value, subValue, icon, trend }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl relative overflow-hidden group hover:border-indigo-500/50 transition-colors"
    >
      <div className="absolute -right-4 -top-4 w-24 h-24 bg-indigo-600/10 rounded-full blur-2xl group-hover:bg-indigo-600/20 transition-all" />
      
      <div className="flex justify-between items-start mb-4">
        <div className="p-3 bg-zinc-950 rounded-2xl border border-zinc-800 text-indigo-400">
          {icon}
        </div>
        {trend && (
          <span className="flex items-center gap-1 text-xs font-bold text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-lg">
            <TrendingUp size={12} />
            {trend}
          </span>
        )}
      </div>
      
      <p className="text-zinc-500 text-sm font-medium mb-1">{title}</p>
      <h3 className="text-2xl font-display font-bold text-white mb-1">{value}</h3>
      <p className="text-zinc-400 text-xs font-medium">{subValue}</p>
    </motion.div>
  );
}

export default function Dashboard({ userBalance }: { userBalance: UserBalance }) {
  return (
    <div className="space-y-8 pb-10">
      <header>
        <motion.h1 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-3xl font-display font-bold text-white mb-2"
        >
          Welcome back, Kebede 👋
        </motion.h1>
        <p className="text-zinc-500 font-medium">Your financial ecosystem is performing well today.</p>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard 
          title="Total Balance" 
          value={`$${userBalance.usdEquivalent.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`} 
          subValue={`${userBalance.eth.toFixed(2)} ETH`}
          icon={<Wallet size={24} />}
          trend="+12.5%"
        />
        <StatCard 
          title="Staked Assets" 
          value={`$${(userBalance.staked * 2280).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`} 
          subValue={`${userBalance.staked.toFixed(2)} ETH`}
          icon={<Zap size={24} />}
          trend="+3.2%"
        />
        <StatCard 
          title="Active Equbs" 
          value={MOCK_EQUB_GROUPS.length} 
          subValue="Total pool: $2,500"
          icon={<Users size={24} />}
        />
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Quick Actions */}
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-3xl p-6">
            <h2 className="text-xl font-display font-bold text-white mb-6 flex items-center gap-2">
              <Zap className="text-indigo-400" size={20} />
              Quick Actions
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { label: 'Deposit', icon: <ArrowDownLeft size={20} />, color: 'bg-emerald-500' },
                { label: 'Withdraw', icon: <ArrowUpRight size={20} />, color: 'bg-rose-500' },
                { label: 'Join Equb', icon: <Users size={20} />, color: 'bg-indigo-500' },
                { label: 'AI Advice', icon: <ShieldCheck size={20} />, color: 'bg-amber-500' },
              ].map((action, i) => (
                <button 
                  key={i}
                  className="flex flex-col items-center gap-3 p-4 bg-zinc-950/80 border border-zinc-800 rounded-2xl hover:border-zinc-600 hover:bg-zinc-900 transition-all group"
                >
                  <div className={cn("p-3 rounded-xl text-white shadow-lg transition-transform group-hover:scale-110", action.color)}>
                    {action.icon}
                  </div>
                  <span className="text-xs font-bold text-zinc-300 uppercase tracking-wider">{action.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Transactions or Active Groups */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden">
            <div className="p-6 border-b border-zinc-800 flex justify-between items-center">
              <h2 className="text-xl font-display font-bold text-white">Equb Memberships</h2>
              <button className="text-indigo-400 text-sm font-bold flex items-center gap-1 hover:text-indigo-300 transition-colors">
                View All <ChevronRight size={16} />
              </button>
            </div>
            <div className="divide-y divide-zinc-800 px-6">
              {MOCK_EQUB_GROUPS.map((group) => (
                <div key={group.id} className="py-4 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-zinc-950 rounded-2xl border border-zinc-800 flex items-center justify-center text-indigo-400 font-bold">
                      {group.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-white font-bold">{group.name}</p>
                      <p className="text-xs text-zinc-500">{group.members} members · Next payout {group.nextPayout}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-white font-bold">${group.contribution}/mo</p>
                    <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest">Contribution</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar Mini-AI */}
        <div className="space-y-6">
          <div className="bg-indigo-600 rounded-3xl p-6 text-white relative overflow-hidden">
            <div className="absolute right-0 top-0 p-4 opacity-20">
              <ShieldCheck size={80} strokeWidth={1} />
            </div>
            <h3 className="text-lg font-display font-bold mb-2">AI Suggestion</h3>
            <p className="text-white/80 text-sm mb-6 leading-relaxed">
              "Based on your savings trend, we suggest locking $500 in a 3-month plan. This could earn you an extra 2.5% in stable rewards."
            </p>
            <button className="w-full py-3 bg-white text-indigo-600 rounded-xl text-sm font-bold hover:bg-zinc-100 transition-colors">
              Accept Suggestion
            </button>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
            <h3 className="text-lg font-display font-bold text-white mb-4">Risk Level</h3>
            <div className="h-2 w-full bg-zinc-800 rounded-full mb-2">
              <div className="h-full w-1/4 bg-emerald-500 rounded-full" />
            </div>
            <div className="flex justify-between items-center text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
              <span>Conservative</span>
              <span className="text-emerald-500 text-xs">Low Risk</span>
              <span>High Yield</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
