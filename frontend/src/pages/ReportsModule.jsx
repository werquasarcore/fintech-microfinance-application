import React, { useState, useEffect } from 'react';
import { useAppData, formatDateString } from '../context/AppDataContext';
import { useToast } from '../context/ToastContext';
import { 
  FileText, 
  Map, 
  Users, 
  Calendar, 
  Filter, 
  Printer, 
  IndianRupee, 
  Search,
  ChevronDown
} from 'lucide-react';
import { formatRupee } from './DashboardHome';

export default function ReportsModule() {
  const { routes, clients, collections } = useAppData();
  const { showToast } = useToast();
  
  const [activeReport, setActiveReport] = useState('routes-summary');

  // Filters state
  const [selectedRouteId, setSelectedRouteId] = useState('');
  const [selectedClientId, setSelectedClientId] = useState('');
  const [clientTypeFilter, setClientTypeFilter] = useState('All'); // All, Regular, Advance, Late
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  // Handle cascading dropdown: clear client if route changes
  useEffect(() => {
    setSelectedClientId('');
  }, [selectedRouteId]);

  const handlePrint = () => {
    showToast('Preparing printable ledger sheet...', 'info');
    setTimeout(() => {
      window.print();
    }, 500);
  };

  // --- REPORT GENERATION LOGIC ---

  // Report 1 Data: Routes Summary
  const report1Data = routes;

  // Report 2 Data: All Clients by Route (Filtered by Route + Date range of client start date)
  const report2Data = clients.filter(c => {
    const matchRoute = selectedRouteId ? c.routeId === selectedRouteId : true;
    
    let matchDates = true;
    if (startDate) {
      matchDates = matchDates && (new Date(c.startDate) >= new Date(startDate));
    }
    if (endDate) {
      matchDates = matchDates && (new Date(c.startDate) <= new Date(endDate));
    }

    return matchRoute && matchDates;
  });

  // Report 3 Data: Single Client
  const selectedClient = clients.find(c => c.id === selectedClientId);
  const clientCollections = collections.filter(col => col.clientId === selectedClientId);

  // Report 4 Data: Collections by Client Type (Filtered by Route + Client + Payment Type + Collection Date range)
  const report4Data = collections.filter(col => {
    const matchRoute = selectedRouteId ? col.routeId === selectedRouteId : true;
    const matchClient = selectedClientId ? col.clientId === selectedClientId : true;
    const matchType = clientTypeFilter !== 'All' ? col.paymentType === clientTypeFilter : true;
    
    let matchDates = true;
    if (startDate) {
      matchDates = matchDates && (new Date(col.date) >= new Date(startDate));
    }
    if (endDate) {
      matchDates = matchDates && (new Date(col.date) <= new Date(endDate));
    }

    return matchRoute && matchClient && matchType && matchDates;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Title (Hidden during print) */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 print:hidden">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight">
            Financial Ledger Reports
          </h1>
          <p className="text-sm font-semibold text-slate-400 mt-1">Audit, export, and print microfinance registers</p>
        </div>
        <button
          onClick={handlePrint}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-lg shadow-emerald-100 hover:shadow-emerald-200 active:scale-[0.99] transition-all cursor-pointer text-sm"
        >
          <Printer className="w-5 h-5" />
          <span>Print / Save PDF</span>
        </button>
      </div>

      {/* Printable Header Decoration (Visible ONLY during print) */}
      <div className="hidden print:flex flex-col items-center border-b-2 border-slate-800 pb-4 mb-6 text-slate-800">
        <h2 className="text-2xl font-black tracking-wide">MICROFINANCE MANAGEMENT SYSTEM</h2>
        <p className="text-sm font-bold uppercase tracking-wider mt-1 text-slate-600">AUDITED FINANCIAL STATEMENT & REPORTS</p>
        <div className="flex gap-4 text-xs font-semibold mt-3 text-slate-500">
          <span>Date Generated: {formatDateString(new Date())}</span>
          <span>•</span>
          <span>Report Mode: {activeReport.replace('-', ' ').toUpperCase()}</span>
        </div>
      </div>

      {/* Report Selection Sidebar tabs (Hidden during print) */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Left Control Panel */}
        <div className="space-y-6 lg:col-span-1 print:hidden">
          
          {/* Report Choice */}
          <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-xl shadow-slate-100/40 space-y-1">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest px-3 mb-3">Report Category</h4>
            
            {[
              { id: 'routes-summary', label: '1. Routes Summary' },
              { id: 'all-clients', label: '2. All Clients by Route' },
              { id: 'single-client', label: '3. Single Client Report' },
              { id: 'collections-type', label: '4. Collections by Type' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveReport(tab.id);
                  // Reset filters
                  setSelectedRouteId('');
                  setSelectedClientId('');
                  setClientTypeFilter('All');
                  setStartDate('');
                  setEndDate('');
                }}
                className={`w-full text-left px-4 py-3 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer ${
                  activeReport === tab.id
                    ? 'bg-blue-50 text-blue-600 shadow-sm shadow-blue-50/50'
                    : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Filter Panel */}
          <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-xl shadow-slate-100/40 space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-50 pb-2">
              <Filter className="w-4 h-4 text-blue-600" />
              <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Report Filters</h4>
            </div>

            {/* Filter 1: Route ID (Used in 2, 3, 4) */}
            {activeReport !== 'routes-summary' && (
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Route</label>
                <select
                  value={selectedRouteId}
                  onChange={(e) => setSelectedRouteId(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-700 font-bold focus:outline-none focus:ring-1 focus:ring-blue-500"
                >
                  <option value="">All Routes</option>
                  {routes.map(r => (
                    <option key={r.id} value={r.id}>{r.id} - {r.name}</option>
                  ))}
                </select>
              </div>
            )}

            {/* Filter 2: Client ID (Used in 3, 4) */}
            {(activeReport === 'single-client' || activeReport === 'collections-type') && (
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Client</label>
                <select
                  value={selectedClientId}
                  onChange={(e) => setSelectedClientId(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-700 font-bold focus:outline-none focus:ring-1 focus:ring-blue-500"
                >
                  <option value="">Select Client</option>
                  {clients
                    .filter(c => selectedRouteId ? c.routeId === selectedRouteId : true)
                    .map(c => (
                      <option key={c.id} value={c.id}>{c.id} - {c.name}</option>
                    ))
                  }
                </select>
              </div>
            )}

            {/* Filter 3: Client Payment Type (Used in 4) */}
            {activeReport === 'collections-type' && (
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Client Type</label>
                <select
                  value={clientTypeFilter}
                  onChange={(e) => setClientTypeFilter(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-700 font-bold focus:outline-none focus:ring-1 focus:ring-blue-500"
                >
                  <option value="All">All Types</option>
                  <option value="Regular">Regular</option>
                  <option value="Advance">Advance</option>
                  <option value="Late">Late</option>
                </select>
              </div>
            )}

            {/* Filter 4: Date Ranges (Used in 2, 4) */}
            {(activeReport === 'all-clients' || activeReport === 'collections-type') && (
              <div className="space-y-3">
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Date range</label>
                <div>
                  <span className="text-[10px] font-bold text-slate-400 block mb-1">Start Date</span>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-700 font-semibold focus:outline-none"
                  />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-400 block mb-1">End Date</span>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-700 font-semibold focus:outline-none"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Preview Panel - Styled to look print-ready */}
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xl shadow-slate-100/40 lg:col-span-3 min-h-[500px] flex flex-col justify-between print:w-full print:p-0 print:border-none print:shadow-none">
          
          {/* Main content display */}
          <div className="space-y-6">
            
            {/* Header info about report */}
            <div className="border-b border-slate-100 pb-3 flex justify-between items-center print:hidden">
              <h3 className="text-base font-bold text-slate-800 uppercase tracking-wide">
                Report Document View
              </h3>
              <span className="px-2.5 py-1 bg-slate-100 text-slate-500 rounded-lg text-xs font-bold font-sans">
                {activeReport.replace('-', ' ').toUpperCase()}
              </span>
            </div>

            {/* --- REPORT 1 DISPLAY: Routes Summary --- */}
            {activeReport === 'routes-summary' && (
              <div className="space-y-4">
                <h3 className="hidden print:block text-base font-bold text-slate-800 mb-2">1. ROUTES SUMMARY SHEET</h3>
                
                <table className="w-full text-left border-collapse border border-slate-200 print:text-xs">
                  <thead>
                    <tr className="bg-slate-50 print:bg-slate-100 border-b border-slate-200">
                      <th className="px-4 py-3 text-xs font-bold text-slate-700 border-r border-slate-200 uppercase tracking-wider">Route ID</th>
                      <th className="px-4 py-3 text-xs font-bold text-slate-700 border-r border-slate-200 uppercase tracking-wider">Route Name</th>
                      <th className="px-4 py-3 text-xs font-bold text-slate-700 uppercase tracking-wider">No. of Clients</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {report1Data.map((r) => (
                      <tr key={r.id} className="hover:bg-slate-50/50">
                        <td className="px-4 py-3 font-bold text-slate-800 border-r border-slate-200">{r.id}</td>
                        <td className="px-4 py-3 font-bold text-slate-700 border-r border-slate-200">{r.name}</td>
                        <td className="px-4 py-3 font-semibold text-slate-600">{r.clientCount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* --- REPORT 2 DISPLAY: All Clients by Route --- */}
            {activeReport === 'all-clients' && (
              <div className="space-y-4">
                <h3 className="hidden print:block text-base font-bold text-slate-800 mb-2">2. ALL CLIENTS BY GEOGRAPHICAL ROUTE</h3>
                
                {selectedRouteId && (
                  <p className="text-xs font-bold text-slate-500 print:text-slate-800">
                    Route Code: {selectedRouteId} | {routes.find(r => r.id === selectedRouteId)?.name}
                  </p>
                )}

                <table className="w-full text-left border-collapse border border-slate-200 print:text-xs">
                  <thead>
                    <tr className="bg-slate-50 print:bg-slate-100 border-b border-slate-200">
                      <th className="px-4 py-3 text-xs font-bold text-slate-700 border-r border-slate-200 uppercase">Client ID</th>
                      <th className="px-4 py-3 text-xs font-bold text-slate-700 border-r border-slate-200 uppercase">Name</th>
                      <th className="px-4 py-3 text-xs font-bold text-slate-700 border-r border-slate-200 uppercase">Loan</th>
                      <th className="px-4 py-3 text-xs font-bold text-slate-700 border-r border-slate-200 uppercase">Payment</th>
                      <th className="px-4 py-3 text-xs font-bold text-slate-700 border-r border-slate-200 uppercase">Balance</th>
                      <th className="px-4 py-3 text-xs font-bold text-slate-700 border-r border-slate-200 uppercase">Rem Days</th>
                      <th className="px-4 py-3 text-xs font-bold text-slate-700 uppercase">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {report2Data.map((c) => {
                      const paymentCollected = Number(c.loanAmount) - Number(c.balance);
                      // Calculate remaining days roughly
                      const remDays = c.noOfDays - Math.round((paymentCollected / c.loanAmount) * c.noOfDays);

                      return (
                        <tr key={c.id} className="hover:bg-slate-50/50">
                          <td className="px-4 py-3 font-bold text-blue-700 border-r border-slate-200">{c.id}</td>
                          <td className="px-4 py-3 font-bold text-slate-700 border-r border-slate-200">{c.name}</td>
                          <td className="px-4 py-3 font-extrabold text-slate-700 border-r border-slate-200">{formatRupee(c.loanAmount)}</td>
                          <td className="px-4 py-3 font-extrabold text-emerald-600 border-r border-slate-200">{formatRupee(paymentCollected)}</td>
                          <td className="px-4 py-3 font-extrabold text-rose-500 border-r border-slate-200">{formatRupee(c.balance)}</td>
                          <td className="px-4 py-3 font-semibold text-slate-600 border-r border-slate-200">{Math.max(0, remDays)} days</td>
                          <td className="px-4 py-3 font-bold">
                            <span className={c.status === 'Green' ? 'text-emerald-600' : 'text-rose-500'}>
                              {c.status}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            {/* --- REPORT 3 DISPLAY: Single Client Report --- */}
            {activeReport === 'single-client' && (
              <div className="space-y-6">
                <h3 className="hidden print:block text-base font-bold text-slate-800 mb-2">3. SINGLE CLIENT DETAILED STATEMENT</h3>
                
                {!selectedClient ? (
                  <div className="text-center p-8 bg-slate-50 border border-dashed border-slate-200 rounded-2xl">
                    <Search className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                    <h5 className="font-bold text-slate-500">Please choose a client from filters panel</h5>
                  </div>
                ) : (
                  <div className="space-y-6 animate-in fade-in duration-300">
                    {/* Header info */}
                    <div className="grid grid-cols-2 gap-4 border border-slate-200 p-4 rounded-xl">
                      <div className="text-left space-y-1">
                        <p className="text-xs font-bold text-slate-400 uppercase">Borrower Profile</p>
                        <p className="text-lg font-black text-slate-800">{selectedClient.name}</p>
                        <p className="text-xs font-bold text-slate-500">ID: {selectedClient.id} | Contact: {selectedClient.contact}</p>
                        <p className="text-xs font-semibold text-slate-400">Route: {selectedClient.routeId} - {selectedClient.routeName}</p>
                      </div>
                      <div className="text-right space-y-1 self-center">
                        <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-bold ${
                          selectedClient.status === 'Green' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                        }`}>
                          Account Status: {selectedClient.status}
                        </span>
                        <p className="text-sm font-bold text-slate-400 mt-2">Outstanding Principal:</p>
                        <p className="text-xl font-black text-rose-500 leading-none">{formatRupee(selectedClient.balance)}</p>
                      </div>
                    </div>

                    {/* Detailed Loan Stats */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                      <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl space-y-1 text-left">
                        <span className="text-slate-400 font-bold uppercase">Lending Cycle</span>
                        <p className="font-bold text-slate-700">{selectedClient.paymentCycle}</p>
                      </div>
                      <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl space-y-1 text-left">
                        <span className="text-slate-400 font-bold uppercase">Disbursed Principal</span>
                        <p className="font-extrabold text-slate-700">{formatRupee(selectedClient.loanAmount)}</p>
                      </div>
                      <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl space-y-1 text-left">
                        <span className="text-slate-400 font-bold uppercase">Payment Duration</span>
                        <p className="font-bold text-slate-700">{selectedClient.noOfDays} cycles</p>
                      </div>
                    </div>

                    {/* Collection transaction log table */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Ledger Collections History</h4>
                      
                      <table className="w-full text-left border-collapse border border-slate-200 print:text-xs">
                        <thead>
                          <tr className="bg-slate-50 print:bg-slate-100 border-b border-slate-200">
                            <th className="px-4 py-2 text-xs font-bold text-slate-700 border-r border-slate-200 uppercase">Tx ID</th>
                            <th className="px-4 py-2 text-xs font-bold text-slate-700 border-r border-slate-200 uppercase">Payment Date</th>
                            <th className="px-4 py-2 text-xs font-bold text-slate-700 border-r border-slate-200 uppercase">Payment Type</th>
                            <th className="px-4 py-2 text-xs font-bold text-slate-700 border-r border-slate-200 uppercase">Days Credited</th>
                            <th className="px-4 py-2 text-xs font-bold text-slate-700 uppercase">Collected Amt</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 text-slate-600">
                          {clientCollections.map((col) => (
                            <tr key={col.id}>
                              <td className="px-4 py-2 font-bold text-slate-800 border-r border-slate-200">{col.id}</td>
                              <td className="px-4 py-2 font-semibold border-r border-slate-200">{formatDateString(col.date)}</td>
                              <td className="px-4 py-2 font-bold border-r border-slate-200 text-slate-700">{col.paymentType}</td>
                              <td className="px-4 py-2 font-semibold border-r border-slate-200">{col.noOfDays} days</td>
                              <td className="px-4 py-2 font-extrabold text-emerald-600">+{formatRupee(col.amount)}</td>
                            </tr>
                          ))}
                          {clientCollections.length === 0 && (
                            <tr>
                              <td colSpan="5" className="px-4 py-3 text-center italic text-slate-400">No collection records recorded.</td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* --- REPORT 4 DISPLAY: Collections by Client Type --- */}
            {activeReport === 'collections-type' && (
              <div className="space-y-4">
                <h3 className="hidden print:block text-base font-bold text-slate-800 mb-2">4. COLLECTIONS HISTORY LISTINGS</h3>
                
                <div className="flex gap-4 text-xs font-semibold text-slate-500 print:text-slate-800">
                  {selectedRouteId && <span>Route: {selectedRouteId}</span>}
                  {clientTypeFilter !== 'All' && <span>Filter Type: {clientTypeFilter}</span>}
                  {startDate && <span>Start: {formatDateString(startDate)}</span>}
                  {endDate && <span>End: {formatDateString(endDate)}</span>}
                </div>

                <table className="w-full text-left border-collapse border border-slate-200 print:text-xs">
                  <thead>
                    <tr className="bg-slate-50 print:bg-slate-100 border-b border-slate-200">
                      <th className="px-4 py-3 text-xs font-bold text-slate-700 border-r border-slate-200 uppercase">Tx ID</th>
                      <th className="px-4 py-3 text-xs font-bold text-slate-700 border-r border-slate-200 uppercase">Client Name</th>
                      <th className="px-4 py-3 text-xs font-bold text-slate-700 border-r border-slate-200 uppercase">Route</th>
                      <th className="px-4 py-3 text-xs font-bold text-slate-700 border-r border-slate-200 uppercase">Date</th>
                      <th className="px-4 py-3 text-xs font-bold text-slate-700 border-r border-slate-200 uppercase">Type</th>
                      <th className="px-4 py-3 text-xs font-bold text-slate-700 uppercase">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {report4Data.map((col) => (
                      <tr key={col.id} className="hover:bg-slate-50/50">
                        <td className="px-4 py-3 font-bold text-slate-800 border-r border-slate-200">{col.id}</td>
                        <td className="px-4 py-3 font-bold text-slate-700 border-r border-slate-200">{col.clientName}</td>
                        <td className="px-4 py-3 font-semibold text-slate-500 border-r border-slate-200">{col.routeName}</td>
                        <td className="px-4 py-3 font-semibold text-slate-500 border-r border-slate-200">{formatDateString(col.date)}</td>
                        <td className="px-4 py-3 font-bold text-slate-700 border-r border-slate-200">{col.paymentType}</td>
                        <td className="px-4 py-3 font-black text-emerald-600">+{formatRupee(col.amount)}</td>
                      </tr>
                    ))}
                    {report4Data.length === 0 && (
                      <tr>
                        <td colSpan="6" className="px-4 py-4 text-center italic text-slate-400">No collection records match filters.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}

          </div>

          {/* Audit signature (ONLY during print) */}
          <div className="hidden print:flex justify-between items-center mt-20 pt-10 border-t border-slate-300 text-xs font-bold text-slate-600">
            <div className="text-center">
              <div className="w-40 border-b border-slate-400 mb-2"></div>
              <span>Lending Officer Signature</span>
            </div>
            <div className="text-center">
              <div className="w-40 border-b border-slate-400 mb-2"></div>
              <span>Auditor Signature</span>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
