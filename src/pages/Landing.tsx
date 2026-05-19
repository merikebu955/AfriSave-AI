import React from 'react';
import { motion } from 'motion/react';
import { 
  ShieldCheck, 
  Wallet, 
  Users, 
  ChevronRight, 
  Globe, 
  Cpu, 
  Zap,
  BarChart2,
  Lock,
  ArrowRight,
  GraduationCap,
  Sprout,
  HeartPulse,
  Briefcase
} from 'lucide-react';

export default function Landing({ onStart }: { onStart: () => void }) {
  return (
    <div className="min-h-screen bg-zinc-950 text-white selection:bg-indigo-500/30 overflow-x-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 w-full h-20 border-b border-white/5 bg-zinc-950/80 backdrop-blur-xl z-50 px-6 sm:px-12 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
            <ShieldCheck className="text-white" size={24} />
          </div>
          <span className="text-xl font-display font-bold italic tracking-tight uppercase">Africasava<span className="text-indigo-500 font-medium">AI</span></span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
          <a href="#ecosystem" className="hover:text-white transition-colors">Ecosystem</a>
          <a href="#intelligence" className="hover:text-white transition-colors">Intelligence</a>
          <a href="#security" className="hover:text-white transition-colors">Security</a>
        </div>

        <button 
          onClick={onStart}
          className="px-6 py-2.5 bg-white text-zinc-950 rounded-full text-sm font-bold hover:bg-zinc-200 transition-all hover:scale-105 active:scale-95 shadow-xl shadow-white/5"
        >
          Launch Center
        </button>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 px-6 sm:px-12">
        <div className="absolute top-0 right-0 w-[800px] h-[600px] bg-indigo-600/10 rounded-full blur-[120px] -z-10 translate-x-1/2 -translate-y-1/4" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[400px] bg-emerald-600/10 rounded-full blur-[100px] -z-10 -translate-x-1/4" />

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-bold uppercase tracking-widest mb-6">
              <Zap size={10} /> Africa's Digital Brain
            </div>
            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-display font-bold leading-[0.9] tracking-tight mb-8 uppercase text-transparent bg-clip-text bg-gradient-to-r from-white via-indigo-100 to-indigo-400">
              Powering <br /> Africa <br /> Through <span className="text-indigo-500">AI.</span>
            </h1>
            <p className="text-zinc-400 text-lg sm:text-xl max-w-xl mb-12 leading-relaxed">
              A futuristic AI ecosystem designed to solve Africa's biggest economic, educational, agricultural, healthcare, and employment challenges.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={onStart}
                className="px-8 py-5 bg-indigo-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-500 transition-all hover:-translate-y-1 shadow-2xl shadow-indigo-600/20 uppercase tracking-wide"
              >
                Access System <ArrowRight size={20} />
              </button>
              <button className="px-8 py-5 bg-zinc-900 border border-zinc-800 rounded-2xl font-bold hover:bg-zinc-800 transition-all flex items-center justify-center gap-2 uppercase tracking-wide">
                View Architecture
              </button>
            </div>
          </motion.div>

          {/* Floating UI Elements */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative h-[600px] w-full"
          >
             <div className="absolute left-0 top-10 w-64 p-6 bg-zinc-900/50 backdrop-blur-xl border border-white/10 rounded-3xl z-20">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center text-emerald-500"><Sprout /></div>
                  <div><p className="font-bold">Smart Agri</p><p className="text-xs text-zinc-500">Crop Analysis: 98%</p></div>
                </div>
                <div className="h-2 w-full bg-zinc-800 rounded-full"><div className="h-full w-[98%] bg-emerald-500 rounded-full" /></div>
             </div>

             <div className="absolute right-0 top-40 w-72 p-6 bg-zinc-900/50 backdrop-blur-xl border border-white/10 rounded-3xl z-30 shadow-[0_32px_64px_rgba(0,0,0,0.5)]">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-indigo-500/10 rounded-2xl flex items-center justify-center text-indigo-500"><Cpu /></div>
                  <div><p className="font-bold">Economic AI</p><p className="text-xs text-zinc-500">GDP Prediction Active</p></div>
                </div>
                <div className="text-2xl font-display font-bold text-indigo-400">+12.4% <span className="text-sm text-zinc-500 font-sans">Growth</span></div>
             </div>

             <div className="absolute left-10 bottom-20 w-64 p-6 bg-zinc-900/50 backdrop-blur-xl border border-white/10 rounded-3xl z-20">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-rose-500/10 rounded-2xl flex items-center justify-center text-rose-500"><HeartPulse /></div>
                  <div><p className="font-bold">Health Monitor</p><p className="text-xs text-zinc-500">AI Diagnostics Online</p></div>
                </div>
             </div>
             
             {/* Center Connection Node */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-indigo-600 rounded-full blur-[80px] -z-10" />
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-zinc-900 border border-white/10 shadow-2xl rounded-full flex items-center justify-center z-10">
                <Globe className="text-indigo-500" size={48} />
             </div>
          </motion.div>
        </div>
      </section>

      {/* Ecosystem Modules Grid */}
      <section id="ecosystem" className="py-32 px-6 sm:px-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl sm:text-5xl font-display font-bold mb-6 uppercase tracking-wide">The Ecosystem</h2>
            <p className="text-zinc-500 max-w-2xl mx-auto text-lg leading-relaxed">
              Seven foundational pillars of intelligence, working natively to accelerate the continent's digital transformation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: 'Smart Education', desc: 'AI remote learning, face recognition, and personalized tutoring.', icon: <GraduationCap size={32} /> },
              { title: 'Economic Intelligence', desc: 'Inflation prediction, market analytics, and business forecasting.', icon: <BarChart2 size={32} /> },
              { title: 'Agricultural AI', desc: 'Crop disease detection, smart irrigation, and satellite agriculture.', icon: <Sprout size={32} /> },
              { title: 'Health AI', desc: 'Symptom checker, telemedicine, and AI disease prediction models.', icon: <HeartPulse size={32} /> },
              { title: 'Job Creation', desc: 'AI talent matching, freelance portals, and intelligent CV generation.', icon: <Briefcase size={32} /> },
              { title: 'Digital Fintech', desc: 'Blockchain validation, smart lending, and QR-based decentralized payments.', icon: <Wallet size={32} /> },
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-10 bg-zinc-900/50 border border-white/5 rounded-[40px] hover:border-indigo-500/50 transition-all group"
              >
                <div className="mb-8 p-4 bg-zinc-950 rounded-3xl border border-white/5 inline-flex items-center justify-center text-indigo-500 group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-display font-bold mb-4">{feature.title}</h3>
                <p className="text-zinc-500 leading-relaxed text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 sm:px-12 border-t border-white/5 text-center">
        <div className="flex justify-center gap-3 mb-8">
           <ShieldCheck className="text-indigo-500" size={32} />
           <span className="text-2xl font-display font-bold italic tracking-tight uppercase">Africasava <span className="text-indigo-500">AI</span></span>
        </div>
        <p className="text-zinc-600 text-sm mb-12">© 2026 AFRICASAVA AI. Powering Africa Through Artificial Intelligence.</p>
        <div className="flex justify-center gap-8 text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">
           <a href="#" className="hover:text-white transition-colors">Privacy</a>
           <a href="#" className="hover:text-white transition-colors">Terms</a>
           <a href="#" className="hover:text-white transition-colors">Security</a>
        </div>
      </footer>
    </div>
  );
}
