import React, { useState, useEffect } from 'react';
import { useAppData } from '../context/AppDataContext';
import { useToast } from '../context/ToastContext';
import { useForm } from 'react-hook-form';
import { IndianRupee, Calendar, ClipboardCheck, ArrowUpRight, Loader2, Coins } from 'lucide-react';
import { formatRupee } from './DashboardHome';

export default function CollectionsModule() {
  const { routes, clients, collections, addCollection } = useAppData();
  const { showToast } = useToast();
  const [loading, setLoading] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [successDetails, setSuccessDetails] = useState(null);

  // Default date to today (YYYY-MM-DD)
  const todayStr = new Date().toISOString().split('T')[0];

  const { register, handleSubmit, watch, setValue, reset, formState: { errors } } = useForm({
    defaultValues: {
      routeId: '',
      routeName: '',
      clientId: '',
      clientName: '',
      currentBalance: 0,
      date: todayStr,
      paymentType: 'Regular',
      noOfDays: '1',
      amount: ''
    }
  });

  const selectedRouteId = watch('routeId');
  const selectedClientId = watch('clientId');

  // Filter clients based on selected route
  const filteredClients = clients.filter(c => c.routeId === selectedRouteId);

  // Auto-populate Route Name
  useEffect(() => {
    if (selectedRouteId) {
      const route = routes.find(r => r.id === selectedRouteId);
      setValue('routeName', route ? route.name : '');
      // Reset client fields if route changes
      setValue('clientId', '');
      setValue('clientName', '');
      setValue('currentBalance', 0);
    }
  }, [selectedRouteId, routes, setValue]);

  // Auto-populate Client Name and Balance
  useEffect(() => {
    if (selectedClientId) {
      const client = clients.find(c => c.id === selectedClientId);
      setValue('clientName', client ? client.name : '');
      setValue('currentBalance', client ? client.balance : 0);
    } else {
      setValue('clientName', '');
      setValue('currentBalance', 0);
    }
  }, [selectedClientId, clients, setValue]);

  const onSubmit = async (data) => {
    const client = clients.find(c => c.id === data.clientId);
    if (!client) {
      showToast('Please select a valid client', 'error');
      return;
    }

    setLoading(true);
    // Mimic API delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    const enteredAmount = Number(data.amount);
    const balanceAfter = Math.max(0, client.balance - enteredAmount);
    
    // Remaining Days/Cycles calculation (noOfDays terms - collected days)
    const remainingDays = Math.max(0, client.noOfDays - Number(data.noOfDays));

    const collectionId = `T${String(collections.length + 1).padStart(3, '0')}`;

    const newEntry = {
      id: collectionId,
      clientId: data.clientId,
      clientName: data.clientName,
      routeId: data.routeId,
      routeName: data.routeName,
      balanceBefore: client.balance,
      amount: enteredAmount,
      balanceAfter,
      paymentType: data.paymentType,
      noOfDays: Number(data.noOfDays),
      date: data.date
    };

    addCollection(newEntry);
    setLoading(false);

    // Save details to display exact requested notification message
    setSuccessDetails({
      amount: enteredAmount,
      balance: balanceAfter,
      remainingDays
    });
    setShowSuccessModal(true);

    // Reset some fields
    reset({
      routeId: data.routeId, // retain route choice
      routeName: data.routeName,
      clientId: '',
      clientName: '',
      currentBalance: 0,
      date: todayStr,
      paymentType: 'Regular',
      noOfDays: '1',
      amount: ''
    });
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Title */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight">
          Collection Center
        </h1>
        <p className="text-sm font-semibold text-slate-400 mt-1">Record daybook transactions and amortize ledger balances</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Collection Form (Left column) */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-xl shadow-slate-100/40 lg:col-span-2 space-y-6">
          <div className="flex items-center gap-3 border-b border-slate-50 pb-3">
            <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl">
              <ClipboardCheck className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-800">Record Payments Ledger Entry</h3>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Route Dropdown */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Route ID / Name *
                </label>
                <select
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all font-semibold"
                  {...register('routeId', { required: 'Please select a route' })}
                >
                  <option value="">Select Route</option>
                  {routes.map(r => (
                    <option key={r.id} value={r.id}>{r.id} - {r.name}</option>
                  ))}
                </select>
                {errors.routeId && (
                  <p className="text-xs font-bold text-rose-500 mt-1">{errors.routeId.message}</p>
                )}
              </div>

              {/* Client Dropdown */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Client ID / Name *
                </label>
                <select
                  disabled={!selectedRouteId}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all font-semibold disabled:opacity-50"
                  {...register('clientId', { required: 'Please select a client' })}
                >
                  <option value="">Select Client</option>
                  {filteredClients.map(c => (
                    <option key={c.id} value={c.id}>{c.id} - {c.name}</option>
                  ))}
                </select>
                {errors.clientId && (
                  <p className="text-xs font-bold text-rose-500 mt-1">{errors.clientId.message}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Outstanding Balance */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Outstanding Balance (Read-only)
                </label>
                <div className="relative">
                  <IndianRupee className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    disabled
                    className="w-full pl-12 pr-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-slate-500 font-extrabold transition-all"
                    value={formatRupee(watch('currentBalance') || 0)}
                  />
                </div>
              </div>

              {/* Date Picker */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Payment Date *
                </label>
                <div className="relative">
                  <Calendar className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
                  <input
                    type="date"
                    className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all font-semibold"
                    {...register('date', { required: true })}
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Payment Type */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Payment Type *
                </label>
                <select
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all font-semibold"
                  {...register('paymentType')}
                >
                  <option value="Regular">Regular</option>
                  <option value="Advance">Advance</option>
                  <option value="Late">Late</option>
                </select>
              </div>

              {/* Number of days */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  No. of Days *
                </label>
                <input
                  type="number"
                  placeholder="e.g. 1"
                  className={`w-full px-4 py-3 bg-slate-50 border rounded-xl text-slate-800 focus:outline-none focus:ring-2 transition-all font-semibold ${
                    errors.noOfDays 
                      ? 'border-rose-400 focus:ring-rose-200 focus:border-rose-400' 
                      : 'border-slate-200 focus:ring-blue-100 focus:border-blue-500'
                  }`}
                  {...register('noOfDays', { required: 'Please enter number of days', min: 1 })}
                />
                {errors.noOfDays && (
                  <p className="text-xs font-bold text-rose-500 mt-1">{errors.noOfDays.message}</p>
                )}
              </div>

              {/* Amount */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Collected Amount *
                </label>
                <div className="relative">
                  <IndianRupee className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
                  <input
                    type="number"
                    placeholder="e.g. 1000"
                    className={`w-full pl-12 pr-4 py-3 bg-slate-50 border rounded-xl text-slate-800 focus:outline-none focus:ring-2 transition-all font-extrabold ${
                      errors.amount 
                        ? 'border-rose-400 focus:ring-rose-200 focus:border-rose-400' 
                        : 'border-slate-200 focus:ring-blue-100 focus:border-blue-500'
                    }`}
                    {...register('amount', { 
                      required: 'Collected Amount is required', 
                      min: { value: 1, message: 'Amount must be greater than 0' },
                      validate: (val) => {
                        const bal = watch('currentBalance');
                        if (Number(val) > bal) {
                          return `Cannot exceed outstanding balance of ${formatRupee(bal)}`;
                        }
                      }
                    })}
                  />
                </div>
                {errors.amount && (
                  <p className="text-xs font-bold text-rose-500 mt-1">{errors.amount.message}</p>
                )}
              </div>
            </div>

            <div className="pt-4 flex justify-end">
              <button
                type="submit"
                disabled={loading}
                className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 text-white font-extrabold rounded-xl shadow-lg shadow-blue-100 hover:shadow-blue-200 transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Saving Entry...</span>
                  </>
                ) : (
                  <>
                    <ArrowUpRight className="w-5 h-5" />
                    <span>Record Collection</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Recent Collections Feed (Right column) */}
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xl shadow-slate-100/40 space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-50 pb-2">
            <Coins className="w-5 h-5 text-emerald-500" />
            <h3 className="text-base font-bold text-slate-800">Daybook Ledger Feed</h3>
          </div>
          
          <div className="space-y-3 max-h-[400px] overflow-y-auto custom-scrollbar pr-1">
            {collections.map((col, idx) => (
              <div 
                key={idx}
                className="p-3 bg-slate-50/50 hover:bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between gap-3 text-xs transition-colors"
              >
                <div className="text-left space-y-1">
                  <p className="font-bold text-slate-800">{col.clientName}</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase">
                    {col.routeId} • {col.paymentType} • {col.date}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-extrabold text-emerald-600 text-sm">+{formatRupee(col.amount)}</p>
                  <p className="text-[9px] font-semibold text-rose-400">Bal: {formatRupee(col.balanceAfter)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Premium Submit Success Receipt Modal */}
      {showSuccessModal && successDetails && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-sm w-full border border-slate-100 shadow-2xl space-y-6 text-center animate-in scale-in duration-300">
            <div className="mx-auto w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center animate-bounce">
              <ClipboardCheck className="w-8 h-8" />
            </div>
            
            <div>
              <h3 className="text-xl font-black text-slate-800 tracking-tight">Collection Success</h3>
              <p className="text-xs font-semibold text-slate-400 mt-1">Transaction logged into digital daybook</p>
            </div>

            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 space-y-3 font-mono text-sm text-left">
              <div className="flex justify-between font-bold border-b border-dashed border-slate-200 pb-2">
                <span className="text-slate-500">Amount Added:</span>
                <span className="text-emerald-600">Rs {successDetails.amount.toLocaleString('en-IN')}/</span>
              </div>
              <div className="flex justify-between font-bold border-b border-dashed border-slate-200 pb-2">
                <span className="text-slate-500">Balance:</span>
                <span className="text-rose-500">{successDetails.balance.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between font-bold pt-1">
                <span className="text-slate-500">Remaining Days:</span>
                <span className="text-slate-700">{successDetails.remainingDays}</span>
              </div>
            </div>

            <button
              onClick={() => setShowSuccessModal(false)}
              className="w-full py-3 bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 text-white rounded-xl font-extrabold tracking-wide transition-all shadow-lg shadow-blue-100 active:scale-[0.99] cursor-pointer"
            >
              OK
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
