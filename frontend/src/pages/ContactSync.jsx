import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Users, Zap, CalendarClock, RefreshCw } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function ContactSync() {
  const [isSyncing, setIsSyncing] = useState(false);
  const navigate = useNavigate();
  const { completeContactSync } = useAuth();

  const handleSync = () => {
    setIsSyncing(true);
    // Simulate syncing delay
    setTimeout(() => {
      setIsSyncing(false);
      completeContactSync();
      navigate('/dashboard');
    }, 2000);
  };

  const handleSkip = () => {
    completeContactSync(); // we still complete the step
    navigate('/dashboard');
  };

  const benefits = [
    { icon: Zap, title: 'Faster Referrals', desc: 'Easily invite friends and earn rewards' },
    { icon: Users, title: 'Easy Group Creation', desc: 'Create loan groups instantly from contacts' },
    { icon: CalendarClock, title: 'Loan Reminders', desc: 'Send gentle reminders to group members' }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 p-6">
      <div className="flex-1 mt-12 max-w-md mx-auto w-full">
        <motion.div 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center mb-10"
        >
          <div className="relative inline-block mb-6">
            <div className="p-5 bg-blue-100 text-blue-600 rounded-full">
              <Users size={48} />
            </div>
            {isSyncing && (
              <motion.div 
                className="absolute inset-0 rounded-full border-4 border-blue-500 border-t-transparent"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              />
            )}
          </div>
          <h1 className="text-2xl font-bold text-slate-900 mb-2">Sync Contacts</h1>
          <p className="text-slate-500">Connect with your network to unlock community features</p>
        </motion.div>

        <div className="space-y-4">
          {benefits.map((benefit, idx) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: idx * 0.1 + 0.3 }}
                key={idx}
                className="flex items-center space-x-4 p-4 bg-white rounded-2xl shadow-sm border border-slate-100"
              >
                <div className="p-3 bg-slate-50 text-emerald-600 rounded-xl">
                  <Icon size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-800">{benefit.title}</h3>
                  <p className="text-sm text-slate-500">{benefit.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <motion.div 
        className="mt-auto pt-6 pb-4 max-w-md mx-auto w-full space-y-4"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <button
          onClick={handleSync}
          disabled={isSyncing}
          className="w-full flex items-center justify-center space-x-2 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold text-lg transition-all shadow-lg shadow-blue-200 disabled:opacity-80"
        >
          {isSyncing ? (
            <>
              <RefreshCw size={20} className="animate-spin" />
              <span>Syncing Contacts...</span>
            </>
          ) : (
            <span>Sync My Contacts</span>
          )}
        </button>
        <button
          onClick={handleSkip}
          disabled={isSyncing}
          className="w-full py-4 text-slate-500 hover:text-slate-700 font-medium transition-colors"
        >
          Skip for now
        </button>
      </motion.div>
    </div>
  );
}
