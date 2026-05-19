import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart3, 
  Wallet, 
  Users, 
  MessageSquare, 
  LayoutDashboard, 
  ShieldCheck, 
  TrendingUp,
  Menu,
  X,
  ChevronRight,
  Sparkles,
  CreditCard
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface NavItemProps {
  key?: string;
  icon: React.ReactNode;
  label: string;
  isActive?: boolean;
  onClick: () => void;
}

function NavItem({ icon, label, isActive, onClick }: NavItemProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 w-full text-left",
        isActive 
          ? "bg-zinc-800 text-white shadow-lg shadow-indigo-500/10" 
          : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900"
      )}
    >
      <div className={cn(
        "p-2 rounded-lg transition-colors",
        isActive ? "bg-indigo-500/20 text-indigo-400" : "bg-zinc-900 text-zinc-500"
      )}>
        {icon}
      </div>
      <span className="font-medium">{label}</span>
      {isActive && (
        <motion.div 
          layoutId="active-pill"
          className="ml-auto w-1.5 h-6 bg-indigo-500 rounded-full"
        />
      )}
    </button>
  );
}

export default function Sidebar({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (tab: string) => void }) {
  const tabs = [
    { id: 'dashboard', label: 'Ecosystem', icon: <LayoutDashboard size={20} /> },
    { id: 'education', label: 'Smart Education', icon: <TrendingUp size={20} /> },
    { id: 'economy', label: 'Economic AI', icon: <BarChart3 size={20} /> },
    { id: 'agriculture', label: 'Smart Agri', icon: <TrendingUp size={20} /> },
    { id: 'healthcare', label: 'Health AI', icon: <MessageSquare size={20} /> },
    { id: 'jobs', label: 'Jobs & Freelance', icon: <Users size={20} /> },
    { id: 'savings', label: 'Digital Fintech', icon: <Wallet size={20} /> },
    { id: 'community', label: 'Equb Communities', icon: <Users size={20} /> },
    { id: 'government', label: 'Smart Gov', icon: <ShieldCheck size={20} /> },
    { id: 'advisor', label: 'AI Advisor', icon: <Sparkles size={20} /> },
    { id: 'atm', label: 'ATM Secure', icon: <CreditCard size={20} /> },
  ];

  return (
    <aside className="w-64 border-r border-zinc-800 h-screen sticky top-0 bg-zinc-950 flex flex-col p-6 overflow-hidden">
      <div className="flex items-center gap-3 mb-10 px-2">
        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-600/30">
          <ShieldCheck className="text-white" size={24} />
        </div>
        <span className="text-xl font-display font-bold tracking-tight text-white italic uppercase">Africasava<span className="text-indigo-400 font-medium">AI</span></span>
      </div>

      <nav className="space-y-2 flex-grow">
        {tabs.map((tab) => (
          <NavItem
            key={tab.id}
            label={tab.label}
            icon={tab.icon}
            isActive={activeTab === tab.id}
            onClick={() => setActiveTab(tab.id)}
          />
        ))}
      </nav>

      <div className="mt-auto pt-6 border-t border-zinc-800">
        <div className="bg-gradient-to-br from-indigo-900/40 to-zinc-900 p-4 rounded-2xl border border-indigo-500/20">
          <p className="text-xs text-indigo-300 font-semibold mb-1 uppercase tracking-wider">Premium Plan</p>
          <p className="text-sm text-zinc-300 mb-3 font-medium">Unlock 8% staking APR with AfriSave Pro.</p>
          <button className="w-full py-2 bg-indigo-600 text-white rounded-lg text-xs font-bold hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-600/20">
            UPGRADE NOW
          </button>
        </div>
      </div>
    </aside>
  );
}
