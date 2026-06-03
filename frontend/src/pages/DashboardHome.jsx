import React from 'react';
import { useAppData } from '../context/AppDataContext';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { 
  Map, 
  Users, 
  DollarSign, 
  TrendingUp, 
  IndianRupee, 
  CheckCircle, 
  AlertTriangle 
} from 'lucide-react';

// Indian Rupee formatting helper
export const formatRupee = (value) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(value);
};

export default function DashboardHome() {
  const { routes, clients, collections } = useAppData();

  // Metrics calculations
  const totalRoutes = routes.length;
  const totalClients = clients.length;
  
  const totalLoansDisbursed = clients.reduce((acc, c) => acc + (Number(c.loanAmount) || 0), 0);
  
  // Total collections today (matching seeded date '2026-05-24')
  const targetDate = '2026-05-24';
  const totalCollectionsToday = collections
    .filter(col => col.date === targetDate)
    .reduce((acc, col) => acc + (Number(col.amount) || 0), 0);

  // Recharts Chart Data 1: Collections per route
  // We sum collections group by route
  const collectionsPerRoute = routes.map((route) => {
    const routeCollections = collections
      .filter((col) => col.routeId === route.id)
      .reduce((sum, col) => sum + (Number(col.amount) || 0), 0);

    return {
      name: route.name,
      'Collections (₹)': routeCollections
    };
  });

  // Recharts Chart Data 2: Green List vs Red List clients
  const greenCount = clients.filter((c) => c.status === 'Green').length;
  const redCount = clients.filter((c) => c.status === 'Red').length;

  const greenRedData = [
    { name: 'Green List (On Time)', value: greenCount, color: '#10b981' }, // Emerald-500
    { name: 'Red List (Overdue)', value: redCount, color: '#f43f5e' } // Rose-500
  ];

  // Quick info metrics
  const cards = [
    {
      title: 'Total Routes',
      value: totalRoutes,
      icon: Map,
      color: 'from-blue-500 to-indigo-600',
      shadow: 'shadow-blue-100'
    },
    {
      title: 'Total Clients',
      value: totalClients,
      icon: Users,
      color: 'from-purple-500 to-indigo-600',
      shadow: 'shadow-purple-100'
    },
    {
      title: 'Loans Disbursed',
      value: formatRupee(totalLoansDisbursed),
      icon: IndianRupee,
      color: 'from-emerald-500 to-teal-600',
      shadow: 'shadow-emerald-100'
    },
    {
      title: 'Collections Today',
      value: formatRupee(totalCollectionsToday),
      icon: TrendingUp,
      color: 'from-amber-500 to-orange-600',
      shadow: 'shadow-amber-100'
    }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Title */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight">
          Financial Intelligence Dashboard
        </h1>
        <p className="text-sm font-semibold text-slate-400 mt-1">Real-time ledger overview & analytics</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <div
              key={idx}
              className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xl shadow-slate-100/40 flex items-center justify-between group hover:scale-[1.02] transition-all duration-300"
            >
              <div className="space-y-2">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  {card.title}
                </p>
                <p className="text-2xl font-black text-slate-800 tracking-tight">
                  {card.value}
                </p>
              </div>
              <div className={`p-3.5 rounded-xl bg-gradient-to-tr ${card.color} text-white shadow-lg ${card.shadow}`}>
                <Icon className="w-6 h-6" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Collections Bar Chart */}
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xl shadow-slate-100/40 lg:col-span-2 flex flex-col justify-between min-h-[350px]">
          <div>
            <h3 className="text-base font-bold text-slate-800">Collections per Route</h3>
            <p className="text-xs font-semibold text-slate-400 mt-0.5">Distribution of collected payments by geographical routes</p>
          </div>
          <div className="w-full h-64 mt-6">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={collectionsPerRoute} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} />
                <Tooltip 
                  formatter={(value) => [formatRupee(value), 'Collections']}
                  contentStyle={{ backgroundColor: '#ffffff', borderRadius: '12px', border: '1px solid #f1f5f9', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.05)' }}
                />
                <Bar dataKey="Collections (₹)" fill="url(#colorBarBlue)" radius={[6, 6, 0, 0]}>
                  {/* Linear Gradient for Bar */}
                  <defs>
                    <linearGradient id="colorBarBlue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#2563eb" />
                      <stop offset="100%" stopColor="#3b82f6" />
                    </linearGradient>
                  </defs>
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Green vs Red List Pie Chart */}
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xl shadow-slate-100/40 flex flex-col justify-between min-h-[350px]">
          <div>
            <h3 className="text-base font-bold text-slate-800">Client Status Breakdown</h3>
            <p className="text-xs font-semibold text-slate-400 mt-0.5">Green List (On-time payments) vs Red List (Overdue)</p>
          </div>
          <div className="w-full h-52 relative flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={greenRedData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {greenRedData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#ffffff', borderRadius: '12px', border: '1px solid #f1f5f9', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.05)' }}
                />
              </PieChart>
            </ResponsiveContainer>
            
            {/* Center Text inside Donut */}
            <div className="absolute flex flex-col items-center justify-center">
              <span className="text-3xl font-black text-slate-800">
                {Math.round((greenCount / (totalClients || 1)) * 100)}%
              </span>
              <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">On Time</span>
            </div>
          </div>
          
          {/* Legend Items */}
          <div className="flex gap-4 justify-center border-t border-slate-50 pt-4">
            {greenRedData.map((item, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                <span className="text-xs font-bold text-slate-600">{item.name.split(' ')[0]} ({item.value})</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Quick Alert Banner for overdue accounts */}
      {redCount > 0 && (
        <div className="p-4 bg-rose-50/50 border border-rose-100 rounded-2xl flex items-center gap-3">
          <div className="p-2 bg-rose-100 text-rose-600 rounded-xl shrink-0">
            <AlertTriangle className="w-5 h-5 animate-pulse" />
          </div>
          <div className="text-left">
            <h4 className="text-sm font-bold text-rose-800">Attention Required</h4>
            <p className="text-xs text-rose-500 font-semibold mt-0.5">
              There are <span className="font-bold">{redCount} client profiles</span> placed in the Red List due to overdue accounts. Please check clients list details.
            </p>
          </div>
        </div>
      )}

    </div>
  );
}
