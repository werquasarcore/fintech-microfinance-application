import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Home, 
  Wallet, 
  History, 
  User as UserIcon, 
  ArrowUpRight, 
  ArrowDownLeft, 
  MoreHorizontal,
  Bell,
  LogOut
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('home');

  const transactions = [
    { id: 1, type: 'repayment', amount: 50.00, date: 'Today, 10:30 AM', status: 'completed' },
    { id: 2, type: 'loan_disbursed', amount: 1000.00, date: 'Yesterday', status: 'completed' },
    { id: 3, type: 'fee', amount: 5.00, date: 'Mon, 14 Aug', status: 'completed' }
  ];

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header */}
      <div className="gradient-fintech pt-12 pb-24 px-6 rounded-b-[2.5rem] shadow-md text-white">
        <div className="flex justify-between items-center mb-8">
          <div>
            <p className="text-blue-100 text-sm font-medium">Good morning,</p>
            <h1 className="text-2xl font-bold tracking-tight">{user?.name || 'User'}</h1>
          </div>
          <div className="flex space-x-3">
            <button className="p-2 bg-white/20 rounded-full backdrop-blur-sm relative hover:bg-white/30 transition-colors">
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border border-blue-600"></span>
            </button>
            <button onClick={logout} className="p-2 bg-white/20 rounded-full backdrop-blur-sm hover:bg-white/30 transition-colors">
              <LogOut size={20} />
            </button>
          </div>
        </div>

        {/* Balance Card */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-lg"
        >
          <p className="text-blue-50 text-sm mb-1 font-medium">Total Outstanding Balance</p>
          <div className="flex items-baseline space-x-1 mb-5">
            <span className="text-2xl font-semibold">$</span>
            <span className="text-4xl font-bold tracking-tight">850.00</span>
          </div>
          
          <div className="flex space-x-3">
            <button className="flex-1 bg-white text-blue-600 py-3 rounded-xl font-semibold flex items-center justify-center space-x-1 shadow-sm hover:bg-slate-50 transition-colors">
              <ArrowUpRight size={18} />
              <span>Repay</span>
            </button>
            <button className="flex-1 bg-blue-700/50 text-white py-3 rounded-xl font-semibold flex items-center justify-center space-x-1 hover:bg-blue-700/70 border border-blue-500/30 transition-colors">
              <ArrowDownLeft size={18} />
              <span>Apply Loan</span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Main Content */}
      <div className="px-6 -mt-8 space-y-6">
        {/* Active Loan Summary */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100"
        >
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-bold text-slate-800 text-lg">Active Loan</h2>
            <span className="text-xs font-bold px-2.5 py-1 bg-emerald-100 text-emerald-700 rounded-full">Good Standing</span>
          </div>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1.5">
                <span className="text-slate-500 font-medium">Progress</span>
                <span className="font-semibold text-slate-700">15% Paid</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                <div className="bg-emerald-500 h-full rounded-full" style={{ width: '15%' }}></div>
              </div>
            </div>
            <div className="flex justify-between text-sm pt-3 border-t border-slate-100">
              <span className="text-slate-500 font-medium">Next Payment</span>
              <span className="font-bold text-slate-800">$50.00 on Aug 28</span>
            </div>
          </div>
        </motion.div>

        {/* Recent Transactions */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex justify-between items-center mb-4 px-1">
            <h2 className="font-bold text-slate-800 text-lg">Recent Transactions</h2>
            <button className="text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors">See All</button>
          </div>
          <div className="bg-white rounded-2xl p-2 shadow-sm border border-slate-100 space-y-1">
            {transactions.map((tx) => (
              <div key={tx.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer">
                <div className="flex items-center space-x-3">
                  <div className={`p-2.5 rounded-full ${tx.type === 'repayment' ? 'bg-emerald-100 text-emerald-600' : tx.type === 'loan_disbursed' ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-600'}`}>
                    {tx.type === 'repayment' ? <ArrowUpRight size={18} /> : tx.type === 'loan_disbursed' ? <ArrowDownLeft size={18} /> : <MoreHorizontal size={18} />}
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-slate-800 capitalize">{tx.type.replace('_', ' ')}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{tx.date}</p>
                  </div>
                </div>
                <span className={`font-semibold text-sm ${tx.type === 'repayment' ? 'text-slate-800' : 'text-emerald-600'}`}>
                  {tx.type === 'repayment' ? '-' : '+'}${tx.amount.toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-6 py-3 flex justify-between items-center z-50 safe-area-bottom">
        {[
          { id: 'home', icon: Home, label: 'Home' },
          { id: 'loans', icon: Wallet, label: 'Loans' },
          { id: 'history', icon: History, label: 'History' },
          { id: 'profile', icon: UserIcon, label: 'Profile' }
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center space-y-1.5 p-2 transition-colors ${isActive ? 'text-blue-600' : 'text-slate-400 hover:text-slate-600'}`}
            >
              <Icon size={24} className={isActive ? 'stroke-[2.5px]' : ''} />
              <span className="text-[10px] font-semibold">{tab.label}</span>
            </button>
          )
        })}
      </div>
    </div>
  );
}
