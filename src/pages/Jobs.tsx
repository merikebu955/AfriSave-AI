import React from 'react';
import { Briefcase, FileCode, Users, Cpu, FileCheck } from 'lucide-react';

export default function Jobs() {
  return (
    <div className="space-y-8 pb-10">
      <header className="mb-8">
        <h1 className="text-3xl font-display font-bold text-white mb-2 uppercase tracking-wide">AI Job & Freelance</h1>
        <p className="text-zinc-500 font-medium">Smart talent matching, freelance marketplace, and remote work platform.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
           <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-[40px]">
              <h3 className="text-2xl font-bold mb-2 flex items-center gap-2"><Cpu className="text-indigo-500" /> AI Talent Matching</h3>
              <p className="text-zinc-400 text-sm mb-6">Our models have analyzed your smart education profile and found 3 high-match roles.</p>
              
              <div className="space-y-4">
                 {[
                   { title: 'Data Analyst (Remote)', company: 'AfriTech Solutions', match: 94, type: 'Full-time' },
                   { title: 'Python Backend Developer', company: 'Global Finance', match: 88, type: 'Contract' },
                   { title: 'Agri-Tech ML Engineer', company: 'SmartFarms Kenya', match: 82, type: 'Full-time' }
                 ].map((job, i) => (
                    <div key={i} className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-zinc-950 p-5 rounded-2xl border border-zinc-800 hover:border-indigo-500/30 transition-colors">
                       <div className="mb-4 sm:mb-0">
                          <h4 className="font-bold text-lg">{job.title}</h4>
                          <p className="text-sm text-zinc-500">{job.company} • {job.type}</p>
                       </div>
                       <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                          <div className="flex items-center gap-2">
                             <div className="w-8 h-8 rounded-full border-[3px] border-emerald-500 flex items-center justify-center">
                                <span className="text-[10px] font-bold text-emerald-500">{job.match}%</span>
                             </div>
                             <span className="text-xs font-bold text-zinc-400">Match</span>
                          </div>
                          <button className="px-5 py-2 bg-white text-black font-bold rounded-xl text-sm hover:scale-105 active:scale-95 transition-transform">Apply via AI</button>
                       </div>
                    </div>
                 ))}
              </div>
           </div>

           <div className="grid sm:grid-cols-2 gap-6">
              <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl hover:border-brand-primary/50 transition-colors">
                 <FileCode className="text-brand-primary mb-4" size={32} />
                 <h4 className="font-bold text-lg mb-2">Smart CV Generator</h4>
                 <p className="text-sm text-zinc-500 mb-4">Generate highly optimized ATS-friendly resumes based on your platform activity.</p>
                 <button className="px-4 py-2 bg-brand-primary/20 text-brand-primary font-bold rounded-xl text-sm">Generate Profile</button>
              </div>
              <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl hover:border-indigo-500/50 transition-colors">
                 <Users className="text-indigo-400 mb-4" size={32} />
                 <h4 className="font-bold text-lg mb-2">Freelance Hub</h4>
                 <p className="text-sm text-zinc-500 mb-4">Post micro-jobs or browse freelance opportunities across the continent.</p>
                 <button className="px-4 py-2 bg-indigo-500/20 text-indigo-400 font-bold rounded-xl text-sm">Browse Market</button>
              </div>
           </div>
        </div>

        <div className="space-y-6">
           <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl">
              <h4 className="font-bold mb-4 flex items-center gap-2 text-white">
                <FileCheck size={20} /> Skill Assessment
              </h4>
              <p className="text-sm text-zinc-400 mb-6">Take AI-verified tests to boost your matching score.</p>
              <div className="space-y-3">
                 {[
                   { name: 'Python Basics', status: 'Completed', score: '92%' },
                   { name: 'React Frontend', status: 'Pending', score: '-' },
                   { name: 'Data Visualization', status: 'Pending', score: '-' },
                 ].map((test, i) => (
                    <div key={i} className="flex justify-between items-center bg-zinc-950 p-3 rounded-xl border border-zinc-800">
                       <p className="text-sm font-bold">{test.name}</p>
                       {test.status === 'Completed' ? (
                          <span className="text-xs font-bold text-emerald-500">{test.score}</span>
                       ) : (
                          <button className="text-[10px] uppercase font-bold text-indigo-400 px-2 py-1 bg-indigo-500/10 rounded-md hover:bg-indigo-500/20">Start Test</button>
                       )}
                    </div>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
