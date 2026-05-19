import React, { useState } from 'react';
import { auth } from '@/src/lib/firebase';
import { signInWithEmailAndPassword, signOut, signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { ShieldCheck, Mail, Lock, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import RegistrationFlow from './RegistrationFlow';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [needsVerification, setNeedsVerification] = useState(false);

  const handleGoogleSignIn = async () => {
    setError('');
    setLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      // App.tsx auth observer will handle redirection 
    } catch (err: any) {
      if (err.code !== 'auth/popup-closed-by-user') {
        if (err.code === 'auth/network-request-failed') {
           setError('Network Error: Please ensure you have added this preview URL to "Authorized domains" in your Firebase console (Authentication -> Settings -> Authorized domains), and disable any Adblockers.');
        } else if (err.code === 'auth/popup-blocked') {
           setError('Popup Blocked: Your browser blocked the Google login window. Please click the "Allow" icon in your address bar or enable popups in settings to continue.');
        } else {
           setError(err.message || 'Google sign-in failed');
        }
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      
      // Block if not verified
      if (!userCredential.user.emailVerified) {
        await signOut(auth); // Sign out immediately (don't auto-login)
        setNeedsVerification(true); // Show verification screen
      }
      // If verified, App.tsx's onAuthStateChanged will transition the UI
    } catch (err: any) {
      let msg = "Authentication failed";
      if (err.code === 'auth/wrong-password' || err.code === 'auth/invalid-credential') msg = 'Invalid credentials';
      if (err.code === 'auth/too-many-requests') msg = 'Too many attempts. Try again later.';
      if (err.code === 'auth/network-request-failed') msg = 'Network Error: Please ensure you have added this preview URL to "Authorized domains" in your Firebase console, and disable Adblockers.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  if (!isLogin) {
    return <RegistrationFlow onComplete={() => setIsLogin(true)} onLogin={() => setIsLogin(true)} />;
  }

  if (needsVerification) {
    return (
      <div className="max-w-md w-full bg-zinc-900 border border-zinc-800 rounded-[40px] p-10 text-center shadow-2xl relative overflow-hidden">
         <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 to-emerald-400" />
         <div className="w-20 h-20 bg-emerald-500/10 rounded-3xl mx-auto mb-8 flex items-center justify-center border border-emerald-500/20 shadow-[0_0_40px_rgba(16,185,129,0.2)]">
            <CheckCircle2 className="text-emerald-500" size={40} />
         </div>
         <h2 className="text-3xl font-display font-bold text-white mb-4">Check your email</h2>
         <p className="text-zinc-400 mb-10 leading-relaxed font-medium">
           Check your email & verify, then log in
         </p>
         
         <button 
           onClick={() => setNeedsVerification(false)}
           className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold flex items-center justify-center hover:bg-indigo-500 transition-all active:scale-[0.98]"
         >
           Login
         </button>
      </div>
    );
  }

  return (
    <div className="max-w-md w-full bg-zinc-900 border border-zinc-800 rounded-[40px] p-10 text-center shadow-2xl relative overflow-hidden">
       <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 to-indigo-400" />
       <div className="w-20 h-20 bg-indigo-600 rounded-3xl mx-auto mb-8 flex items-center justify-center shadow-[0_0_40px_rgba(79,70,229,0.3)]">
          <ShieldCheck className="text-white" size={40} />
       </div>
       <h2 className="text-3xl font-display font-bold text-white mb-2">Access System</h2>
       <p className="text-zinc-400 mb-8 leading-relaxed font-medium">
         Sign in to access AFRICASAVA AI.
       </p>
       
       {error && (
         <div className="mb-6 p-4 bg-rose-500/10 border border-rose-500/20 rounded-2xl text-left">
            <div className="flex items-center gap-3 mb-2">
              <AlertCircle className="text-rose-500 shrink-0" size={20} />
              <p className="text-sm text-rose-400 font-bold">Authentication Error</p>
            </div>
            <p className="text-xs text-rose-300 leading-relaxed mb-3">{error}</p>
            {error.includes('Network Error') && (
               <div className="bg-zinc-950 p-3 rounded-xl border border-rose-500/20">
                 <p className="text-xs text-zinc-400 mb-2">1. Add this exact URL to Firebase Authorized Domains:</p>
                 <div className="flex gap-2">
                   <code className="flex-1 bg-zinc-900 border border-zinc-800 rounded px-2 py-1 text-xs text-emerald-400 overflow-x-auto whitespace-nowrap">
                     {window.location.hostname}
                   </code>
                   <button 
                     type="button"
                     onClick={() => navigator.clipboard.writeText(window.location.hostname)}
                     className="px-3 py-1 bg-zinc-800 text-xs text-white rounded hover:bg-zinc-700"
                   >
                     Copy
                   </button>
                 </div>
                 <p className="text-xs text-zinc-400 mt-3">2. If you are using Brave Browser or an Adblocker, disable it for this page.</p>
               </div>
            )}
         </div>
       )}

       <form onSubmit={handleSubmit} className="space-y-4 mb-6 text-left">
          <div className="relative">
             <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={20} />
             <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address" 
                required
                className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl py-4 pl-12 pr-4 text-sm text-white focus:outline-none focus:border-indigo-500 transition-colors"
             />
          </div>
          <div className="relative">
             <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={20} />
             <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password" 
                required
                minLength={6}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl py-4 pl-12 pr-4 text-sm text-white focus:outline-none focus:border-indigo-500 transition-colors"
             />
          </div>
          <button 
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-white text-zinc-900 rounded-2xl font-bold flex items-center justify-center hover:bg-zinc-200 transition-all active:scale-[0.98] disabled:opacity-50"
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : 'Sign In'}
          </button>
       </form>

       <div className="flex items-center gap-4 mb-6">
         <div className="h-px flex-1 bg-zinc-800" />
         <span className="text-xs text-zinc-500 font-medium">OR</span>
         <div className="h-px flex-1 bg-zinc-800" />
       </div>

       <button 
         type="button"
         onClick={handleGoogleSignIn}
         disabled={loading}
         className="w-full py-4 bg-zinc-800/50 text-white rounded-2xl font-bold flex items-center justify-center gap-3 border border-white/5 hover:bg-zinc-800 hover:border-zinc-700 transition-all active:scale-[0.98] disabled:opacity-50 mb-6"
       >
         <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
         </svg>
         Continue with Google
       </button>
       
       <p className="text-xs text-zinc-500 font-medium">
          Don't have an account?{' '}
          <button 
            type="button"
            onClick={() => {
              setIsLogin(false);
              setError('');
            }} 
            className="text-indigo-400 hover:underline"
          >
            Create one
          </button>
       </p>
    </div>
  );
}

