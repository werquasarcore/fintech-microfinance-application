import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAppData } from '../context/AppDataContext';
import { useToast } from '../context/ToastContext';
import { useForm } from 'react-hook-form';
import { Map, Plus, Eye, Users, ChevronRight, X, ArrowLeft, Building2 } from 'lucide-react';
import { formatRupee } from './DashboardHome';

// --- SUB-COMPONENT: RoutesList ---
export function RoutesList() {
  const { routes, addRoute } = useAppData();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    defaultValues: {
      routeId: '',
      routeName: ''
    }
  });

  const onSubmit = (data) => {
    // Check if Route ID already exists
    const duplicate = routes.find(
      (r) => r.id.toLowerCase() === data.routeId.trim().toLowerCase()
    );
    if (duplicate) {
      showToast('Route ID already exists', 'error');
      return;
    }

    addRoute({
      id: data.routeId.trim().toUpperCase(),
      name: data.routeName.trim(),
      clientCount: 0
    });

    showToast('New route added successfully', 'success');
    reset();
    setIsOpen(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight">
            Geographical Routes
          </h1>
          <p className="text-sm font-semibold text-slate-400 mt-1">Manage collection routes and customer allocation</p>
        </div>
        <button
          onClick={() => setIsOpen(true)}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg shadow-blue-100 hover:shadow-blue-200 active:scale-[0.99] transition-all cursor-pointer text-sm"
        >
          <Plus className="w-5 h-5" />
          <span>Add New Route</span>
        </button>
      </div>

      {/* Routes Grid / Table */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-100/40 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Route ID</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Route Name</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Clients Allocated</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 text-right uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {routes.map((route) => (
                <tr key={route.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-blue-50 text-blue-700 rounded-lg text-xs font-bold">
                      {route.id}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <Map className="w-4 h-4 text-slate-400" />
                      <span className="font-bold text-slate-700">{route.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5 text-slate-500 font-semibold text-sm">
                      <Users className="w-4 h-4 text-slate-400" />
                      <span>{route.clientCount} clients</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => navigate(`/dashboard/routes/${route.id}`)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 bg-slate-100 hover:bg-blue-600 hover:text-white rounded-lg text-slate-600 transition-all font-bold text-xs cursor-pointer shadow-sm group-hover:shadow-md"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add New Route Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            
            <div className="bg-gradient-to-tr from-blue-600 to-indigo-600 p-6 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Map className="w-5 h-5 text-blue-100" />
                <h3 className="text-lg font-bold">Add Geographical Route</h3>
              </div>
              <button
                onClick={() => { reset(); setIsOpen(false); }}
                className="p-1 rounded-lg text-blue-100 hover:bg-white/10 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-5">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Route ID (Unique)
                </label>
                <input
                  type="text"
                  placeholder="e.g. R4"
                  className={`w-full px-4 py-3 bg-slate-50 border rounded-xl text-slate-800 focus:outline-none focus:ring-2 transition-all font-semibold uppercase ${
                    errors.routeId 
                      ? 'border-rose-400 focus:ring-rose-200 focus:border-rose-400' 
                      : 'border-slate-200 focus:ring-blue-100 focus:border-blue-500'
                  }`}
                  {...register('routeId', { required: 'Route ID is required' })}
                />
                {errors.routeId && (
                  <p className="text-xs font-bold text-rose-500 mt-1">{errors.routeId.message}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Route Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Koyambedu Market"
                  className={`w-full px-4 py-3 bg-slate-50 border rounded-xl text-slate-800 focus:outline-none focus:ring-2 transition-all font-semibold ${
                    errors.routeName 
                      ? 'border-rose-400 focus:ring-rose-200 focus:border-rose-400' 
                      : 'border-slate-200 focus:ring-blue-100 focus:border-blue-500'
                  }`}
                  {...register('routeName', { required: 'Route Name is required' })}
                />
                {errors.routeName && (
                  <p className="text-xs font-bold text-rose-500 mt-1">{errors.routeName.message}</p>
                )}
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => { reset(); setIsOpen(false); }}
                  className="px-4 py-2.5 text-sm font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-all shadow-md shadow-blue-100 cursor-pointer"
                >
                  Create Route
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}

// --- SUB-COMPONENT: RouteDetail ---
export function RouteDetail() {
  const { routeId } = useParams();
  const navigate = useNavigate();
  const { routes, clients } = useAppData();

  const route = routes.find((r) => r.id === routeId);
  const routeClients = clients.filter((c) => c.routeId === routeId);

  if (!route) {
    return (
      <div className="text-center p-8 bg-white border border-slate-100 shadow-lg rounded-2xl">
        <h3 className="text-lg font-bold text-slate-700">Route not found</h3>
        <Link to="/dashboard/routes" className="text-blue-600 underline text-sm mt-2 block">
          Go back to Routes
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Go Back */}
      <Link 
        to="/dashboard/routes" 
        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-slate-600 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Routes</span>
      </Link>

      {/* Header card */}
      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xl shadow-slate-100/40 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="p-4 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-2xl text-white shadow-lg">
            <Map className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 bg-blue-50 border border-blue-100 rounded text-[10px] font-bold text-blue-700 uppercase">
                Route Code: {route.id}
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-800 mt-1">{route.name}</h1>
          </div>
        </div>

        <div className="px-4 py-2 bg-slate-50 border border-slate-100 rounded-2xl flex items-center gap-2 self-start sm:self-auto">
          <Users className="w-5 h-5 text-blue-600" />
          <span className="text-sm font-bold text-slate-600">
            {routeClients.length} clients registered
          </span>
        </div>
      </div>

      {/* Clients Allocation list */}
      <div>
        <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
          <span>Allocated Clients</span>
        </h3>
        
        {routeClients.length === 0 ? (
          <div className="p-12 text-center bg-white rounded-3xl border border-dashed border-slate-200">
            <Users className="w-8 h-8 text-slate-300 mx-auto mb-3" />
            <h4 className="font-bold text-slate-700">No clients in this route</h4>
            <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
              Allocate a client to this route from the clients creation page.
            </p>
            <button
              onClick={() => navigate('/dashboard/clients/new')}
              className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-md cursor-pointer"
            >
              Add New Client
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-100/40 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100">
                    <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Client ID</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Name</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Contact</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Business</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Loan Amt</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Balance</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {routeClients.map((client) => (
                    <tr 
                      key={client.id} 
                      onClick={() => navigate(`/dashboard/clients/${client.id}`)}
                      className="hover:bg-slate-50/50 cursor-pointer transition-colors"
                    >
                      <td className="px-6 py-4 font-bold text-blue-600 text-sm">
                        {client.id}
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-bold text-slate-700">{client.name}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-slate-500 font-semibold text-sm">{client.contact}</span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-1.5">
                          <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span className="text-slate-600 font-semibold text-sm truncate max-w-[150px]">
                            {client.businessName}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-slate-700 font-extrabold text-sm">
                        {formatRupee(client.loanAmount)}
                      </td>
                      <td className="px-6 py-4 text-rose-500 font-extrabold text-sm">
                        {formatRupee(client.balance)}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${
                          client.status === 'Green' 
                            ? 'bg-emerald-100 text-emerald-800' 
                            : 'bg-rose-100 text-rose-800'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${client.status === 'Green' ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                          <span>{client.status === 'Green' ? 'On Time' : 'Overdue'}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

    </div>
  );
}
