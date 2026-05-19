import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Wallet, Landmark, Lock, Unlock, ArrowRight, TrendingUp, Info, X, Zap, Loader2, ChevronRight } from 'lucide-react';
import { depositETH } from '@/src/lib/blockchain';
import { cn } from '@/src/lib/utils';

export default function Savings({ onDepositSuccess }: { onDepositSuccess: (amount: number) => void }) {
  const [isDepositModalOpen, setIsDepositModalOpen] = useState(false);
  const [depositAmount, setDepositAmount] = useState('0.1');
  const [isDepositing, setIsDepositing] = useState(false);
  const [step, setStep] = useState<'idle' | 'confirming' | 'success'>('idle');

  const handleDeposit = async () => {
    setIsDepositing(true);
    setStep('confirming');
    try {
      await depositETH(depositAmount);
      onDepositSuccess(parseFloat(depositAmount));
      setStep('success');
      setTimeout(() => {
        setIsDepositModalOpen(false);
        setStep('idle');
        setDepositAmount('0.1');
      }, 2000);
    } catch (e) {
      console.error(e);
      setStep('idle');
    } finally {
      setIsDepositing(false);
    }
  };

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-display font-bold text-white mb-2">Savings Vaults</h1>
        <p className="text-zinc-500 font-medium">Secure your future with decentralized savings protocols.</p>
      </header>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Flexible Savings */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-[40px] p-8 hover:border-emerald-500/30 transition-all group">
          <div className="flex justify-between items-start mb-8">
            <div className="w-16 h-16 bg-emerald-500/10 rounded-2xl border border-emerald-500/20 flex items-center justify-center text-emerald-500 group-hover:scale-110 transition-transform">
              <Unlock size={32} />
            </div>
            <div className="text-right">
              <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-[0.2em] mb-1">APY Rate</p>
              <p className="text-3xl font-display font-bold text-emerald-500">4.5%</p>
            </div>
          </div>

          <h3 className="text-2xl font-display font-bold text-white mb-3">Flexible Vault</h3>
          <p className="text-zinc-500 text-sm mb-10 leading-relaxed">
            Instant withdrawals, no lock-up period. Perfect for emergency funds or short-term liquidity needs.
          </p>

          <div className="space-y-3 mb-10">
            {['No minimum deposit', 'Withdraw anytime', 'Daily yield accrual'].map((feat, i) => (
              <div key={i} className="flex items-center gap-3 text-xs font-medium text-zinc-300">
                <div className="w-5 h-5 bg-zinc-950 rounded-full flex items-center justify-center border border-zinc-800 text-emerald-500">
                  <span className="text-[10px] font-bold">✓</span>
                </div>
                {feat}
              </div>
            ))}
          </div>

          <button 
            onClick={() => setIsDepositModalOpen(true)}
            className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-bold hover:bg-emerald-500 transition-all flex items-center justify-center gap-2"
          >
            Deposit Now <ArrowRight size={18} />
          </button>
        </div>

        {/* Locked Savings */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-[40px] p-8 hover:border-indigo-500/30 transition-all group">
          <div className="flex justify-between items-start mb-8">
            <div className="w-16 h-16 bg-indigo-500/10 rounded-2xl border border-indigo-500/20 flex items-center justify-center text-indigo-500 group-hover:scale-110 transition-transform">
              <Lock size={32} />
            </div>
            <div className="text-right">
              <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-[0.2em] mb-1">Max APY</p>
              <p className="text-3xl font-display font-bold text-indigo-500">12.8%</p>
            </div>
          </div>

          <h3 className="text-2xl font-display font-bold text-white mb-3">Locked High-Yield</h3>
          <p className="text-zinc-500 text-sm mb-10 leading-relaxed">
            Commit your funds for a fixed period (3, 6, or 12 months) to earn premium rewards through protocol staking.
          </p>

          <div className="space-y-3 mb-10">
            {['Minimum 3 month lock', 'Highest possible yields', 'Early withdrawal penalty'].map((feat, i) => (
              <div key={i} className="flex items-center gap-3 text-xs font-medium text-zinc-300">
                <div className="w-5 h-5 bg-zinc-950 rounded-full flex items-center justify-center border border-zinc-800 text-indigo-500">
                  <span className="text-[10px] font-bold">✓</span>
                </div>
                {feat}
              </div>
            ))}
          </div>

          <button className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-500 transition-all flex items-center justify-center gap-2">
            View Plans <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isDepositModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
             <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               onClick={() => !isDepositing && setIsDepositModalOpen(false)}
               className="absolute inset-0 bg-black/80 backdrop-blur-sm"
             />
             <motion.div
               initial={{ opacity: 0, scale: 0.9, y: 20 }}
               animate={{ opacity: 1, scale: 1, y: 0 }}
               exit={{ opacity: 0, scale: 0.9, y: 20 }}
               className="relative w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-[40px] p-8 shadow-2xl"
             >
                <div className="flex justify-between items-center mb-8">
                   <h2 className="text-2xl font-display font-bold text-white">Deposit ETH</h2>
                   <button 
                     onClick={() => setIsDepositModalOpen(false)}
                     disabled={isDepositing}
                     className="p-2 text-zinc-500 hover:text-white transition-colors"
                   >
                     <X size={24} />
                   </button>
                </div>

                {step === 'success' ? (
                  <div className="text-center py-10">
                    <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Zap className="text-emerald-500" size={40} />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">Deposit Successful!</h3>
                    <p className="text-zinc-500">Your funds have been added to the vault.</p>
                  </div>
                ) : (
                  <>
                    <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6 mb-8">
                       <label className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest block mb-4">Amount to deposit</label>
                       <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-zinc-900 rounded-2xl flex items-center justify-center text-yellow-500">
                             <span className="text-xl font-bold">Ξ</span>
                          </div>
                          <input 
                            type="number" 
                            step="0.01"
                            value={depositAmount}
                            onChange={(e) => setDepositAmount(e.target.value)}
                            disabled={isDepositing}
                            className="bg-transparent border-none text-3xl font-display font-bold text-white focus:outline-none w-full"
                          />
                          <span className="text-zinc-500 font-bold">ETH</span>
                       </div>
                       <div className="mt-4 pt-4 border-t border-zinc-900 flex justify-between text-xs font-medium">
                          <span className="text-zinc-500">Approx. value</span>
                          <span className="text-zinc-300">${(parseFloat(depositAmount || '0') * 2280).toFixed(2)} USD</span>
                       </div>
                    </div>

                    <div className="space-y-4">
                       <button 
                         onClick={handleDeposit}
                         disabled={isDepositing || !depositAmount || parseFloat(depositAmount) <= 0}
                         className={cn(
                           "w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all",
                           isDepositing ? "bg-zinc-800 text-zinc-500" : "bg-indigo-600 text-white hover:bg-indigo-500"
                         )}
                       >
                         {isDepositing ? <Loader2 className="animate-spin" size={20} /> : <Zap size={20} />}
                         {isDepositing ? 'Confirming Partition...' : 'Confirm Deposit'}
                       </button>
                       <p className="text-[10px] text-zinc-500 text-center font-medium leading-relaxed">
                          Transactions are secured by smart contracts. Fees apply based on network congestion.
                       </p>
                    </div>
                  </>
                )}
             </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="bg-zinc-900/40 border border-zinc-800 rounded-[40px] p-10 mt-12 relative overflow-hidden">
        <div className="absolute right-0 top-0 p-10 opacity-10 blur-xl">
           <Landmark size={200} />
        </div>
        <div className="max-w-xl relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-bold uppercase tracking-widest mb-6">
             <TrendingUp size={10} /> Smart Optimization
          </div>
          <h2 className="text-3xl font-display font-bold text-white mb-4">Levering DeFi Efficiency</h2>
          <p className="text-zinc-400 leading-relaxed mb-8">
            AfriSave AI automatically bridges your local currency value into stablecoin-based yield farming protocols (like Aave or Compound), ensuring 3x higher returns than traditional bank accounts while maintaining peg stability.
          </p>
          <div className="flex items-center gap-3 text-sm text-zinc-500 italic">
            <Info size={16} />
            Your assets are protected by audited smart contracts.
          </div>
        </div>
      </div>
    </div>
  );
}
