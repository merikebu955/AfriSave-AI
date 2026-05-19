import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Landing from './pages/Landing';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import Savings from './pages/Savings';
import Community from './pages/Community';
import AIAssistant from './pages/AIAssistant';
import Auth from './components/Auth'; // Added import

import AtmSystem from './pages/AtmSystem';

// New Modules for AFRICASAVA AI
import Education from './pages/Education';
import Economy from './pages/Economy';
import Agriculture from './pages/Agriculture';
import Healthcare from './pages/Healthcare';
import Jobs from './pages/Jobs';
import Government from './pages/Government';

import { MOCK_USER_BALANCE, UserBalance } from './constants';
import { auth } from './lib/firebase'; // Added Firebase Auth

export default function App() {
  const [isLaunched, setIsLaunched] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [userBalance, setUserBalance] = useState<UserBalance>(MOCK_USER_BALANCE);

  useEffect(() => {
    // Listen for Firebase Auth state changes
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user) {
        // Enforce email verification rule globally
        if (user.emailVerified) {
          setIsAuthenticated(true);
        } else {
          setIsAuthenticated(false);
        }
      } else {
        setIsAuthenticated(false);
      }
    });

    return unsubscribe;
  }, []);

  const handleDeposit = (amount: number) => {
    setUserBalance(prev => ({
      ...prev,
      eth: prev.eth + amount,
      usdEquivalent: prev.usdEquivalent + (amount * 2280) // Approximate ETH price
    }));
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard userBalance={userBalance} /> ;
      case 'education':
        return <Education />;
      case 'economy':
        return <Economy />;
      case 'agriculture':
        return <Agriculture />;
      case 'healthcare':
        return <Healthcare />;
      case 'jobs':
        return <Jobs />;
      case 'savings':
        return <Savings onDepositSuccess={handleDeposit} />;
      case 'community':
        return <Community />;
      case 'government':
        return <Government />;
      case 'advisor':
        return <AIAssistant />;
      case 'atm':
        return <AtmSystem />;
      default:
        return <Dashboard userBalance={userBalance} />;
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950">
      <AnimatePresence mode="wait">
        {!isLaunched ? (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <Landing onStart={() => setIsLaunched(true)} />
          </motion.div>
        ) : !isAuthenticated ? (
          <motion.div
            key="auth"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            className="min-h-screen flex items-center justify-center p-6 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-900/20 via-zinc-950 to-zinc-950"
          >
            <Auth />
          </motion.div>
        ) : (
          <motion.div
            key="app-shell"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex min-h-screen"
          >
            <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
            
            <div className="flex-1 flex flex-col h-screen overflow-hidden">
              <Header balance={userBalance} />
              <main className="flex-1 overflow-y-auto p-8 scrollbar-thin scrollbar-thumb-zinc-800">
                <div className="max-w-6xl mx-auto">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeTab}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                    >
                      {renderContent()}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </main>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}




