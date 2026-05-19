import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Users, Video, BookOpen, BrainCircuit } from 'lucide-react';

export default function Education() {
  return (
    <div className="space-y-8 pb-10">
      <header className="mb-8">
        <h1 className="text-3xl font-display font-bold text-white mb-2 uppercase tracking-wide">Smart Education AI</h1>
        <p className="text-zinc-500 font-medium">AI-powered remote learning, virtual classrooms, and smart tutoring.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-[40px] relative overflow-hidden group">
            <div className="absolute right-0 top-0 p-8 opacity-5">
              <GraduationCap size={150} />
            </div>
            <div className="flex justify-between items-start mb-6">
               <h3 className="text-2xl font-bold">Active Live Session</h3>
               <span className="px-3 py-1 bg-rose-500/10 text-rose-500 text-xs font-bold uppercase tracking-widest rounded-full flex items-center gap-2">
                 <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse border border-rose-400" /> LIVE
               </span>
            </div>
            <div className="aspect-video bg-zinc-950 rounded-2xl border border-zinc-800 flex items-center justify-center mb-6 relative overflow-hidden">
               <img src="https://picsum.photos/seed/elearning/800/450?blur=2" className="absolute inset-0 w-full h-full object-cover opacity-30" alt="" referrerPolicy="no-referrer" />
               <div className="z-10 flex flex-col items-center">
                 <Video size={48} className="text-indigo-400 mb-4 opacity-70" />
                 <p className="font-bold">Advanced Machine Learning 101</p>
                 <p className="text-sm text-zinc-500">Instructor: Dr. Amadou</p>
               </div>
            </div>
            <button className="w-full py-4 bg-indigo-600 text-white font-bold rounded-2xl flex items-center justify-center gap-2 hover:bg-indigo-500 transition-colors">
               <Users size={18} /> Join Virtual Classroom (Face ID Required)
            </button>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
             <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl">
                <BookOpen className="text-indigo-400 mb-4" size={24} />
                <h4 className="font-bold mb-2">My Courses</h4>
                <p className="text-xs text-zinc-500 mb-4">4 Active • 12 Completed</p>
                <div className="space-y-4">
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs"><span>Python Data Science</span> <span>78%</span></div>
                    <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden"><div className="h-full bg-indigo-500 w-[78%]" /></div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs"><span>Agri-Tech Smart Farming</span> <span>42%</span></div>
                    <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden"><div className="h-full bg-emerald-500 w-[42%]" /></div>
                  </div>
                </div>
             </div>
             <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl flex flex-col items-start justify-center text-center sm:text-left transition-colors hover:border-indigo-500/50">
               <BrainCircuit className="text-brand-primary mb-4" size={32} />
               <h4 className="font-bold text-lg mb-2">AI Tutor Assistant</h4>
               <p className="text-xs text-zinc-500 mb-4">Get 24/7 help with your assignments, quizzes, and learning path.</p>
               <button className="px-4 py-2 bg-white text-zinc-950 font-bold rounded-xl text-sm mt-auto">Chat with Tutor</button>
             </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl">
            <h4 className="font-bold mb-4 flex items-center gap-2">Smart Analytics</h4>
            <div className="flex items-center justify-center p-8">
               <div className="relative w-32 h-32">
                 <svg viewBox="0 0 36 36" className="w-full h-full text-indigo-500">
                    <path className="text-zinc-800" strokeWidth="3" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                    <path className="text-indigo-500" strokeWidth="3" strokeDasharray="85, 100" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                 </svg>
                 <div className="absolute inset-0 flex items-center justify-center flex-col">
                   <span className="text-2xl font-bold">85%</span>
                   <span className="text-[10px] text-zinc-500 uppercase tracking-widest">Attendance</span>
                 </div>
               </div>
            </div>
            <div className="p-4 bg-zinc-950 rounded-2xl mt-4 border border-zinc-800 text-sm">
               <span className="text-indigo-400 font-bold">AI Suggestion:</span> Your engagement in morning classes drops by 20%. Try the recorded sessions.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
