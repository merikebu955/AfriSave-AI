import React from 'react';
import { motion } from 'motion/react';
import { Search, Bell, Wallet, ChevronDown } from 'lucide-react';

import { UserBalance } from '@/src/constants';

export default function Header({ balance }: { balance: UserBalance }) {
  return (
    <header className="h-16 border-b border-zinc-800 bg-zinc-950/50 backdrop-blur-md sticky top-0 z-50 px-8 flex items-center justify-between">
      <div className="flex items-center gap-4 flex-1">
        <div className="relative group max-w-md w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 group-focus-within:text-indigo-400 transition-colors" size={18} />
          <input 
            type="text" 
            placeholder="Search transactions, groups, or advice..." 
            className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 px-3 py-1.5 bg-zinc-900 border border-zinc-800 rounded-full">
          <div className="w-6 h-6 bg-yellow-500/20 rounded-full flex items-center justify-center">
            <span className="text-[10px] font-bold text-yellow-500">Ξ</span>
          </div>
          <span className="text-sm font-medium text-zinc-200">{balance.eth.toFixed(2)} ETH</span>
          <ChevronDown size={14} className="text-zinc-500" />
        </div>

        <button className="relative text-zinc-400 hover:text-white transition-colors">
          <Bell size={20} />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-indigo-500 rounded-full border-2 border-zinc-950" />
        </button>

        <div className="h-8 w-[1px] bg-zinc-800" />

        <button className="flex items-center gap-3 group">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-white group-hover:text-indigo-400 transition-colors">Kebede G.</p>
            <p className="text-[10px] text-zinc-500 font-medium">0x71C...3d2e</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-indigo-500/20 border border-indigo-500/30 p-1">
            <img 
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=Kebede" 
              alt="Avatar" 
              className="rounded-full w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </button>
      </div>
    </header>
  );
}
