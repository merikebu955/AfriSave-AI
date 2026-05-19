import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ScanFace, Fingerprint, Hand, QrCode, Mic, 
  Camera, ShieldAlert, ShieldCheck, CheckCircle2,
  AlertTriangle, CreditCard, Landmark, Banknote,
  Send, Activity, User, Eye, Lock, RefreshCw, X
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

type AuthStep = 'IDLE' | 'FACE_SCAN' | 'MULTI_FACTOR' | 'PIN' | 'VERIFIED' | 'SERVICES';

export default function AtmSystem() {
  const [activeTab, setActiveTab] = useState<'terminal' | 'admin'>('terminal');

  return (
    <div className="p-4 md:p-8 space-y-6 max-w-7xl mx-auto h-full flex flex-col">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-white tracking-tight flex items-center gap-3">
            <ShieldCheck className="text-emerald-500" size={32} />
            AFRICASAVA AI ATM
          </h1>
          <p className="text-zinc-400 mt-1">Smart Biometric Banking Ecosystem</p>
        </div>
        
        <div className="flex bg-zinc-900 border border-zinc-800 rounded-xl p-1">
          <button 
            onClick={() => setActiveTab('terminal')}
            className={`px-6 py-2 rounded-lg font-bold text-sm transition-all focus:outline-none focus:ring-2 focus:ring-emerald-500 active:scale-[0.98] ${activeTab === 'terminal' ? 'bg-zinc-800 text-white shadow-sm' : 'text-zinc-500 hover:text-zinc-300'}`}
          >
            ATM Terminal
          </button>
          <button 
            onClick={() => setActiveTab('admin')}
            className={`px-6 py-2 rounded-lg font-bold text-sm transition-all focus:outline-none focus:ring-2 focus:ring-emerald-500 active:scale-[0.98] ${activeTab === 'admin' ? 'bg-zinc-800 text-white shadow-sm' : 'text-zinc-500 hover:text-zinc-300'}`}
          >
            Security Admin
          </button>
        </div>
      </div>

      <div className="flex-grow flex items-center justify-center">
        {activeTab === 'terminal' ? <AtmTerminal /> : <AtmAdminDashboard />}
      </div>
    </div>
  );
}

function AtmTerminal() {
  const [step, setStep] = useState<AuthStep>('IDLE');
  const [loading, setLoading] = useState(false);
  const [authMethod, setAuthMethod] = useState<'FINGERPRINT' | 'PALM' | 'QR' | 'VOICE' | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [pin, setPin] = useState('');
  const [faceDetected, setFaceDetected] = useState(false);

  const qrVideoRef = useRef<HTMLVideoElement>(null);

  const initiateFaceScan = async () => {
    setStep('FACE_SCAN');
    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (videoRef.current) videoRef.current.srcObject = stream;
      } else {
        console.warn("Camera not supported or permission denied");
      }
    } catch {
      console.warn("Camera fallback");
    }
    
    // Simulate detecting face then transition
    setTimeout(() => {
        setFaceDetected(true);
        setTimeout(() => {
          if (videoRef.current?.srcObject) {
             (videoRef.current.srcObject as MediaStream).getTracks().forEach(t => t.stop());
          }
          setFaceDetected(false);
          setStep('MULTI_FACTOR');
        }, 1500);
    }, 1500);
  };

  const stopQrCamera = () => {
    if (qrVideoRef.current?.srcObject) {
       (qrVideoRef.current.srcObject as MediaStream).getTracks().forEach(t => t.stop());
    }
  };

  const handleMfaSelect = async (method: typeof authMethod) => {
    setAuthMethod(method);
    
    if (method === 'QR') {
       try {
         if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
           const stream = await navigator.mediaDevices.getUserMedia({ video: true });
           if (qrVideoRef.current) qrVideoRef.current.srcObject = stream;
         }
       } catch {
         console.warn("Camera fallback");
       }
    } else {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        setStep('PIN');
      }, 2000);
    }
  };

  const handlePinSubmit = () => {
    if (pin.length === 4) {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        setStep('VERIFIED');
        setTimeout(() => setStep('SERVICES'), 1500);
      }, 1000);
    }
  };

  return (
    <div className="w-full max-w-4xl aspect-[4/3] bg-black border-[12px] border-zinc-900 rounded-[3rem] shadow-2xl relative overflow-hidden flex flex-col justify-center items-center text-center p-8">
      {/* ATM Hardware Bezels */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 w-4 bg-zinc-800 h-4 rounded-full border-2 border-zinc-950 flex items-center justify-center">
        <div className="w-2 h-2 bg-emerald-500 rounded-full shadow-[0_0_10px_#10b981] animate-pulse" />
      </div>
      <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-900/40 via-transparent to-transparent opacity-50" />
      
      <AnimatePresence mode="wait">
        
        {step === 'IDLE' && (
          <motion.div key="idle" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="space-y-8 flex flex-col items-center">
             <div className="w-40 h-40 bg-zinc-900 border-2 border-emerald-500/20 rounded-full flex items-center justify-center relative">
               <div className="absolute inset-0 border border-emerald-500/30 rounded-full animate-ping" />
               <motion.div 
                 animate={{ scale: [1, 1.1, 1] }}
                 transition={{ duration: 2, repeat: Infinity }}
               >
                 <ScanFace size={80} className="text-emerald-400" />
               </motion.div>
             </div>
             <div>
               <h2 className="text-4xl font-display font-bold text-white mb-4">Biometric Authentication</h2>
               <p className="text-xl text-zinc-400 max-w-md mx-auto">AFRICASAVA AI uses advanced Face ID to secure your session. Please step forward.</p>
             </div>
             <button 
               onClick={initiateFaceScan}
               className="mt-8 px-10 py-5 bg-emerald-600 text-white rounded-full font-bold text-xl hover:bg-emerald-500 transition-all active:scale-95 shadow-[0_0_30px_rgba(16,185,129,0.4)] flex items-center gap-3"
             >
               <Camera size={24} />
               Authenticate with Face ID
             </button>
          </motion.div>
        )}

        {step === 'FACE_SCAN' && (
          <motion.div key="scan" initial={{scale:0.9,opacity:0}} animate={{scale:1,opacity:1}} exit={{scale:1.1,opacity:0}} className="relative flex flex-col items-center">
             <div className="relative w-80 h-80 rounded-[4rem] border-4 border-emerald-500/50 overflow-hidden shadow-[0_0_50px_rgba(16,185,129,0.2)] bg-zinc-900">
                <video ref={videoRef} autoPlay playsInline className="absolute inset-0 w-full h-full object-cover opacity-80" />
                <div className="absolute inset-0 bg-blue-500/5 mix-blend-overlay" />
                
                {/* Face Identification Frame */}
                <div className="absolute inset-8 border border-white/10 rounded-3xl" />

                {/* Scanning Animation */}
                {!faceDetected && (
                  <motion.div 
                    animate={{ top: ['0%', '100%', '0%'] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                    className="absolute left-0 right-0 h-1.5 bg-emerald-400 shadow-[0_0_25px_#34d399] z-10" 
                  />
                )}
                
                {/* Face Rect Placeholder */}
                {faceDetected && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-52 h-64 border-4 border-emerald-400 rounded-[2.5rem] z-10 flex items-center justify-center"
                    style={{ boxShadow: '0 0 30px rgba(52, 211, 153, 0.4) inset, 0 0 30px rgba(52, 211, 153, 0.4)' }}
                  >
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3 }}
                    >
                      <CheckCircle2 size={64} className="text-emerald-400" />
                    </motion.div>
                  </motion.div>
                )}
             </div>

             <div className="mt-8">
               <span className={`px-6 py-3 rounded-full font-mono text-lg tracking-widest font-bold transition-all duration-300 ${faceDetected ? "bg-emerald-500 text-white" : "bg-black/60 text-emerald-400 border border-emerald-500/20"}`}>
                 {faceDetected ? "RECOGNITION SUCCESSFUL" : "SCANNING IDENTITY..."}
               </span>
               <p className="text-zinc-500 font-mono text-sm mt-4 uppercase tracking-[0.2em]">Secure AI Node: AFR-NRS-009</p>
             </div>
          </motion.div>
        )}

        {step === 'MULTI_FACTOR' && (
          <motion.div key="mfa" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-20}} className="w-full max-w-2xl">
            <h2 className="text-3xl font-display font-bold text-white mb-2">Face Recognized</h2>
            <p className="text-zinc-400 mb-8">Please provide secondary authentication to proceed.</p>
            
            <div className="grid grid-cols-2 gap-4">
              {[
                { id: 'FINGERPRINT', icon: Fingerprint, label: 'Fingerprint' },
                { id: 'PALM', icon: Hand, label: 'Palm Scan' },
                { id: 'QR', icon: QrCode, label: 'Mobile QR Token' },
                { id: 'VOICE', icon: Mic, label: 'Voice Authentication' },
              ].map(method => (
                <button
                  key={method.id}
                  onClick={() => handleMfaSelect(method.id as any)}
                  className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl flex flex-col items-center gap-4 hover:bg-zinc-800 hover:border-emerald-500/50 transition-all group"
                >
                  <method.icon size={48} className="text-zinc-500 group-hover:text-emerald-400 transition-colors" />
                  <span className="font-bold text-white tracking-wide">{method.label}</span>
                </button>
              ))}
            </div>

            {loading && authMethod !== 'QR' && (
              <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center backdrop-blur-sm rounded-[2rem] z-50">
                {authMethod === 'FINGERPRINT' && <Fingerprint size={64} className="text-emerald-400 animate-pulse mb-6" />}
                {authMethod === 'PALM' && <Hand size={64} className="text-emerald-400 animate-pulse mb-6" />}
                {authMethod === 'VOICE' && <Mic size={64} className="text-emerald-400 animate-pulse mb-6" />}
                <h3 className="text-2xl font-bold text-white">Validating...</h3>
                <p className="text-emerald-400 font-mono mt-2">Connecting to AI Fraud Engine</p>
              </div>
            )}

            {authMethod === 'QR' && !loading && (
              <div className="absolute inset-0 bg-black/95 flex flex-col items-center justify-center backdrop-blur-md rounded-[2rem] z-50 p-6">
                 {/* Scanner interface */}
                 <div className="relative w-72 h-72 border-2 border-emerald-500/30 rounded-3xl overflow-hidden mb-6 bg-zinc-900 flex items-center justify-center">
                    <video autoPlay playsInline ref={qrVideoRef} className="absolute inset-0 w-full h-full object-cover opacity-70" />
                    <div className="absolute inset-0 bg-emerald-500/10 mix-blend-overlay" />
                    
                    {/* Scanning Animation */}
                    <motion.div 
                      animate={{ top: ['0%', '100%', '0%'] }}
                      transition={{ duration: 2.5, repeat: Infinity, ease: 'linear' }}
                      className="absolute left-0 right-0 h-1 bg-emerald-400 shadow-[0_0_20px_#34d399] z-10" 
                    />

                    {/* Corner accents */}
                    <div className="absolute top-4 left-4 w-8 h-8 border-t-4 border-l-4 border-emerald-400 rounded-tl-xl"/>
                    <div className="absolute top-4 right-4 w-8 h-8 border-t-4 border-r-4 border-emerald-400 rounded-tr-xl"/>
                    <div className="absolute bottom-4 left-4 w-8 h-8 border-b-4 border-l-4 border-emerald-400 rounded-bl-xl"/>
                    <div className="absolute bottom-4 right-4 w-8 h-8 border-b-4 border-r-4 border-emerald-400 rounded-br-xl"/>
                 </div>
                 
                 <h3 className="text-2xl font-bold text-white tracking-wide">Align QR Code</h3>
                 <p className="text-zinc-400 font-mono mt-2">Show mobile token from AFRICASAVA APP</p>
                 
                 <button onClick={() => { stopQrCamera(); setStep('PIN'); }} className="mt-8 px-8 py-3 bg-emerald-600 rounded-full font-bold text-white hover:bg-emerald-500 transition-all font-display tracking-widest uppercase shadow-[0_0_20px_rgba(16,185,129,0.3)]">
                   Simulate Scan
                 </button>
                 <button onClick={() => { stopQrCamera(); setAuthMethod(null); }} className="mt-4 px-6 py-2 text-zinc-500 hover:text-white transition-all font-medium">Cancel</button>
              </div>
            )}
          </motion.div>
        )}

        {step === 'PIN' && (
          <motion.div key="pin" initial={{scale:0.9,opacity:0}} animate={{scale:1,opacity:1}} exit={{opacity:0}} className="w-full max-w-sm">
             <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl">
               <Lock className="text-emerald-400 mx-auto mb-6" size={48} />
               <h2 className="text-2xl font-bold text-white mb-6">Enter Secure PIN</h2>
               
               <div className="flex justify-center gap-4 mb-8">
                 {[0,1,2,3].map(i => (
                   <div key={i} className={`w-6 h-6 rounded-full border-2 ${pin.length > i ? 'bg-emerald-400 border-emerald-400' : 'border-zinc-700'}`} />
                 ))}
               </div>

               <div className="grid grid-cols-3 gap-3">
                 {[1,2,3,4,5,6,7,8,9].map(num => (
                   <button 
                     key={num} 
                     onClick={() => setPin(p => p.length < 4 ? p + num : p)}
                     className="bg-zinc-800 hover:bg-zinc-700 text-white font-display text-2xl py-4 rounded-xl active:scale-95 transition-all"
                   >
                     {num}
                   </button>
                 ))}
                 <button className="bg-rose-900/20 text-rose-400 font-bold py-4 rounded-xl active:scale-95" onClick={() => setStep('IDLE')}>Cancel</button>
                 <button 
                   onClick={() => setPin(p => p.length < 4 ? p + '0' : p)}
                   className="bg-zinc-800 hover:bg-zinc-700 text-white font-display text-2xl py-4 rounded-xl active:scale-95 transition-all"
                 >
                   0
                 </button>
                 <button 
                   onClick={() => setPin(p => p.slice(0, -1))}
                   className="bg-zinc-800 hover:bg-zinc-700 text-white font-bold py-4 rounded-xl active:scale-95 flex items-center justify-center"
                 >
                   <X size={24} />
                 </button>
               </div>

               <button 
                 onClick={handlePinSubmit}
                 disabled={pin.length !== 4 || loading}
                 className="w-full mt-6 py-4 bg-emerald-600 text-white rounded-xl font-bold text-lg disabled:opacity-50 hover:bg-emerald-500 transition-all font-display tracking-widest uppercase"
               >
                 Confirm
               </button>
             </div>
          </motion.div>
        )}

        {step === 'VERIFIED' && (
          <motion.div key="verified" initial={{scale:0.5,opacity:0}} animate={{scale:1,opacity:1}} exit={{opacity:0}} className="flex flex-col items-center">
            <div className="w-32 h-32 bg-emerald-500/20 rounded-full flex items-center justify-center mb-6">
              <CheckCircle2 size={64} className="text-emerald-500" />
            </div>
            <h2 className="text-4xl font-display font-bold text-white mb-2">Access Granted</h2>
            <p className="text-zinc-400 text-xl font-mono">Fraud Risk: Low | Identity: Verified</p>
          </motion.div>
        )}

        {step === 'SERVICES' && (
          <motion.div key="services" initial={{opacity:0}} animate={{opacity:1}} className="w-full h-full flex flex-col">
            <div className="flex justify-between items-center mb-10 w-full">
              <div className="text-left">
                <h2 className="text-2xl font-bold text-white tracking-tight">Welcome, User</h2>
                <p className="text-emerald-400 font-mono text-sm mt-1 flex items-center gap-2"><ShieldCheck size={14} /> Secure Session Active</p>
              </div>
              <button onClick={() => { setStep('IDLE'); setPin(''); setAuthMethod(null); }} className="px-6 py-2 bg-rose-500/10 text-rose-400 font-bold rounded-lg border border-rose-500/30 hover:bg-rose-500/20 transition-all">
                End Session
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 flex-grow items-center">
              {[
                { icon: Banknote, label: 'Withdraw Cash',  bg: 'bg-indigo-600' },
                { icon: Landmark, label: 'Deposit Funds',  bg: 'bg-emerald-600' },
                { icon: Send, label: 'Transfer Money',  bg: 'bg-blue-600' },
                { icon: QrCode, label: 'QR Payments',  bg: 'bg-purple-600' },
                { icon: Activity, label: 'Check Balance', bg: 'bg-amber-600' },
                { icon: Mic, label: 'AI Voice Assistant', bg: 'bg-rose-600' },
              ].map((s,i) => (
                <button key={i} className={`h-40 rounded-3xl ${s.bg} p-6 flex flex-col justify-end relative overflow-hidden group hover:scale-[1.02] active:scale-95 transition-all shadow-xl`}>
                  <s.icon size={120} className="absolute -top-4 -right-4 text-white/10 group-hover:text-white/20 transition-all" />
                  <s.icon size={32} className="text-white mb-2 opacity-80" />
                  <span className="font-display font-bold text-xl text-white text-left leading-tight">{s.label}</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function AtmAdminDashboard() {
  return (
    <div className="w-full h-[800px] bg-zinc-950 border border-zinc-800 rounded-3xl overflow-hidden flex flex-col">
       <div className="p-4 border-b border-zinc-800 bg-zinc-900 flex justify-between items-center">
         <div className="flex items-center gap-3">
           <Activity className="text-rose-500" />
           <span className="font-bold text-white tracking-widest uppercase">Global Surveillance Network</span>
         </div>
         <div className="flex gap-4 text-sm font-mono text-zinc-400">
           <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"/> 4,192 ATMs Online</span>
           <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"/> 12 Active Alerts</span>
         </div>
       </div>

       <div className="flex-grow flex p-6 gap-6 overflow-hidden">
         {/* Live Feeds */}
         <div className="w-2/3 flex flex-col gap-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold text-white font-display">Live AI Camera Feeds</h2>
              <button className="text-zinc-500 hover:text-white flex items-center gap-2 text-sm"><RefreshCw size={14} /> Refresh Cycle</button>
            </div>
            
            <div className="grid grid-cols-2 gap-4 flex-grow">
              {[
                { loc: "ATM #1042 - Addis Ababa", status: "SAFE", user: "Verified" },
                { loc: "ATM #4921 - Nairobi", status: "SAFE", user: "Scanning..." },
                { loc: "ATM #0091 - Lagos", status: "ALERT", user: "Mismatched ID" },
                { loc: "ATM #8821 - Cape Town", status: "SAFE", user: "Idle" },
              ].map((feed, i) => (
                <div key={i} className={`relative rounded-xl border-2 overflow-hidden bg-zinc-900 ${feed.status === 'ALERT' ? 'border-rose-500 shadow-[0_0_20px_rgba(244,63,94,0.3)] animate-pulse' : 'border-zinc-800'}`}>
                   {/* Fake Camera Feed */}
                   <div className="absolute inset-0 bg-blue-900/10 mix-blend-overlay" />
                   {feed.status === 'ALERT' && <div className="absolute inset-0 bg-rose-500/20 mix-blend-overlay" />}
                   
                   {/* Grid lines */}
                   <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
                   
                   <div className="absolute top-3 left-3 flex items-center gap-2 bg-black/80 px-2 py-1 rounded text-xs font-mono">
                     <span className={`w-2 h-2 rounded-full ${feed.status === 'ALERT' ? 'bg-rose-500' : 'bg-emerald-500'}`} />
                     <span className="text-white">{feed.loc}</span>
                   </div>
                   
                   <div className="absolute bottom-3 left-3 bg-black/80 p-2 rounded text-xs font-mono text-emerald-400">
                      ID: {feed.user}
                      {feed.status === 'ALERT' && <div className="text-rose-500 mt-1 flex items-center gap-1"><AlertTriangle size={12}/> SPOOFING DETECTED</div>}
                   </div>
                   
                   <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none">
                      <ScanFace size={100} className={feed.status === 'ALERT' ? 'text-rose-500' : 'text-blue-500'} />
                   </div>
                </div>
              ))}
            </div>
         </div>

         {/* Security Logs */}
         <div className="w-1/3 flex flex-col gap-4">
            <h2 className="text-xl font-bold text-white font-display">Security Alerts</h2>
            <div className="flex-grow bg-zinc-900 border border-zinc-800 rounded-xl overflow-y-auto p-4 space-y-3">
               {[
                 { time: '10:42:01', atm: '#0091', msg: 'Face spoofing attempt (Screen mask)', severity: 'HIGH' },
                 { time: '10:35:12', atm: '#1142', msg: 'Multiple failed PIN entries', severity: 'MEDIUM' },
                 { time: '10:12:44', atm: '#8923', msg: 'Camera obfuscation detected', severity: 'HIGH' },
                 { time: '09:55:21', atm: '#3321', msg: 'Unauthorized person in frame', severity: 'LOW' },
                 { time: '09:20:05', atm: '#0091', msg: 'Suspicious loitering', severity: 'MEDIUM' },
                 { time: '10:42:01', atm: '#0091', msg: 'Face spoofing attempt (Screen mask)', severity: 'HIGH' },
                 { time: '10:35:12', atm: '#1142', msg: 'Multiple failed PIN entries', severity: 'MEDIUM' },
               ].map((log, i) => (
                 <div key={i} className={`bg-zinc-950 p-3 rounded-lg border flex gap-4 items-start transition-all ${log.severity === 'HIGH' ? 'border-rose-500/50 shadow-[0_0_15px_rgba(244,63,94,0.2)] animate-pulse' : 'border-zinc-800/50'}`}>
                   {log.severity === 'HIGH' && <ShieldAlert className="text-rose-500 shrink-0 mt-1" size={18} />}
                   {log.severity === 'MEDIUM' && <AlertTriangle className="text-amber-500 shrink-0 mt-1" size={18} />}
                   {log.severity === 'LOW' && <Eye className="text-blue-500 shrink-0 mt-1" size={18} />}
                   
                   <div className="flex-1">
                     <div className="flex justify-between w-full gap-2 text-xs font-mono mb-1">
                       <span className="text-zinc-500">{log.time} • ATM {log.atm}</span>
                       <span className={`font-bold tracking-wider ${log.severity === 'HIGH' ? 'text-rose-400' : log.severity === 'MEDIUM' ? 'text-amber-400' : 'text-blue-400'}`}>{log.severity}</span>
                     </div>
                     <p className={`text-sm ${log.severity === 'HIGH' ? 'text-rose-300 font-medium' : 'text-zinc-300'}`}>{log.msg}</p>
                   </div>
                 </div>
               ))}
            </div>

            <div className="bg-emerald-900/20 border border-emerald-500/30 rounded-xl p-4">
              <h3 className="text-emerald-500 font-bold text-sm mb-2 uppercase tracking-wide">Threat Assessment</h3>
              <div className="flex items-end gap-2">
                <span className="text-3xl font-display font-bold text-emerald-400">99.8%</span>
                <span className="text-emerald-500/70 text-sm pb-1">System Secure</span>
              </div>
            </div>
         </div>
       </div>
    </div>
  );
}
