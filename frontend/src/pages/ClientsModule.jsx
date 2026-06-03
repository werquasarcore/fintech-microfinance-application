import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAppData, formatDateString } from '../context/AppDataContext';
import { useToast } from '../context/ToastContext';
import { useForm } from 'react-hook-form';
import { 
  Users, 
  Plus, 
  Eye, 
  Trash2, 
  Building2, 
  ArrowLeft, 
  Calendar, 
  CreditCard, 
  Info,
  CheckCircle,
  FileCheck,
  ChevronRight,
  ChevronLeft,
  MapPin,
  Lock,
  ArrowRight
} from 'lucide-react';
import { formatRupee } from './DashboardHome';
import ConfirmDialog from '../components/ConfirmDialog';

// --- SUB-COMPONENT 1: ClientsList ---
export function ClientsList() {
  const { clients, deleteClient } = useAppData();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [selectedClientId, setSelectedClientId] = useState(null);

  const handleDeleteClick = (e, id) => {
    e.stopPropagation(); // prevent row click navigation
    setSelectedClientId(id);
    setConfirmOpen(true);
  };

  const handleConfirmDelete = () => {
    if (selectedClientId) {
      deleteClient(selectedClientId);
      showToast(`Client ${selectedClientId} deleted successfully`, 'success');
    }
    setConfirmOpen(false);
    setSelectedClientId(null);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight">
            Client Registry
          </h1>
          <p className="text-sm font-semibold text-slate-400 mt-1">Manage borrower profiles and active loan sheets</p>
        </div>
        <button
          onClick={() => navigate('/dashboard/clients/new')}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg shadow-blue-100 hover:shadow-blue-200 active:scale-[0.99] transition-all cursor-pointer text-sm"
        >
          <Plus className="w-5 h-5" />
          <span>Add New Client</span>
        </button>
      </div>

      {/* Clients Table */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-100/40 overflow-hidden">
        {clients.length === 0 ? (
          <div className="p-12 text-center">
            <Users className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h4 className="font-bold text-slate-700">No clients registered</h4>
            <p className="text-xs text-slate-400 mt-1">Get started by creating a new client profile.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Client ID</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Name</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Route</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Business</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Loan Amt</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Balance</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-400 text-right uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {clients.map((client) => (
                  <tr 
                    key={client.id} 
                    onClick={() => navigate(`/dashboard/clients/${client.id}`)}
                    className="hover:bg-slate-50/50 cursor-pointer transition-colors group"
                  >
                    <td className="px-6 py-4 font-bold text-blue-600 text-sm">
                      {client.id}
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-bold text-slate-700">{client.name}</div>
                      <div className="text-xs font-semibold text-slate-400">{client.contact}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-50 border border-slate-100 rounded-lg text-xs font-bold text-slate-600">
                        {client.routeName}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1.5">
                        <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span className="text-slate-600 font-semibold text-sm truncate max-w-[140px]">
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
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => navigate(`/dashboard/clients/${client.id}`)}
                          className="p-1.5 bg-slate-100 hover:bg-blue-600 hover:text-white rounded-lg text-slate-500 hover:shadow-md transition-all cursor-pointer"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={(e) => handleDeleteClick(e, client.id)}
                          className="p-1.5 bg-slate-100 hover:bg-rose-600 hover:text-white rounded-lg text-slate-500 hover:shadow-md transition-all cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Confirmation delete modal */}
      <ConfirmDialog
        isOpen={confirmOpen}
        title="Delete Client Profile?"
        message={`Are you sure you want to delete client ${selectedClientId}? This will delete all their historical collection logs permanently.`}
        confirmText="Yes, Delete"
        cancelText="Cancel"
        onConfirm={handleConfirmDelete}
        onCancel={() => setConfirmOpen(false)}
      />

    </div>
  );
}

// --- SUB-COMPONENT 2: AddClientForm ---
export function AddClientForm() {
  const { routes, clients, addClient } = useAppData();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [photoPreview, setPhotoPreview] = useState(null);

  // Auto-generate Client ID
  const nextClientNumber = clients.length + 1;
  const generatedClientId = `C${String(nextClientNumber).padStart(3, '0')}`;

  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm({
    defaultValues: {
      routeId: '',
      routeName: '',
      clientId: generatedClientId,
      clientName: '',
      contact: '',
      email: '',
      businessName: '',
      sameAddress: false,
      
      // Business Address
      bDoorNo: '', bAddress1: '', bAddress2: '', bCity: '', bDistrict: '', bState: 'Tamil Nadu', bPincode: '', bLandmark: '',
      
      // Residence Address
      rDoorNo: '', rAddress1: '', rAddress2: '', rCity: '', rDistrict: '', rState: 'Tamil Nadu', rPincode: '', rLandmark: '',

      // Loan Details
      startDate: '',
      loanAmount: '',
      paymentCycle: 'Daily',
      noOfDays: '',
      endDate: '',
      issueDate: '',

      // Files mock
      photoName: 'profile_pic.jpg',
      idProofName: 'id_card.pdf',
      addressProofName: 'utility_bill.pdf'
    }
  });

  const selectedRouteId = watch('routeId');
  const sameAddress = watch('sameAddress');
  const startDate = watch('startDate');
  const noOfDays = watch('noOfDays');

  // Auto-populate Route Name based on Route ID
  useEffect(() => {
    if (selectedRouteId) {
      const route = routes.find(r => r.id === selectedRouteId);
      setValue('routeName', route ? route.name : '');
    }
  }, [selectedRouteId, routes, setValue]);

  // Auto-calculate End Date based on Start Date + No. of Days
  useEffect(() => {
    if (startDate && noOfDays) {
      const date = new Date(startDate);
      if (!isNaN(date.getTime())) {
        date.setDate(date.getDate() + Number(noOfDays));
        const endDateStr = date.toISOString().split('T')[0];
        setValue('endDate', endDateStr);
      }
    } else {
      setValue('endDate', '');
    }
  }, [startDate, noOfDays, setValue]);

  // Handle Mock File uploads preview
  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setValue('photoName', file.name);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const formData = watch();

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const onSubmit = () => {
    // Compile addresses
    const businessAddress = {
      doorNo: formData.bDoorNo,
      address1: formData.bAddress1,
      address2: formData.bAddress2,
      city: formData.bCity,
      district: formData.bDistrict,
      state: formData.bState,
      pincode: formData.bPincode,
      landmark: formData.bLandmark
    };

    const residenceAddress = formData.sameAddress ? businessAddress : {
      doorNo: formData.rDoorNo,
      address1: formData.rAddress1,
      address2: formData.rAddress2,
      city: formData.rCity,
      district: formData.rDistrict,
      state: formData.rState,
      pincode: formData.rPincode,
      landmark: formData.rLandmark
    };

    const newClient = {
      id: generatedClientId,
      routeId: formData.routeId,
      routeName: formData.routeName,
      name: formData.clientName,
      contact: formData.contact,
      email: formData.email,
      businessName: formData.businessName,
      businessAddress,
      residenceAddress,
      sameAddress: formData.sameAddress,
      loanAmount: Number(formData.loanAmount),
      balance: Number(formData.loanAmount), // initial balance equals loan amount
      paymentCycle: formData.paymentCycle,
      noOfDays: Number(formData.noOfDays),
      startDate: formData.startDate,
      endDate: formData.endDate,
      issueDate: formData.issueDate,
      status: 'Green', // start green
      photo: photoPreview || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
      idProof: formData.idProofName,
      addressProof: formData.addressProofName
    };

    addClient(newClient);
    showToast(`Client ${generatedClientId} registered successfully!`, 'success');
    navigate('/dashboard/clients');
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Go Back */}
      <Link 
        to="/dashboard/clients" 
        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-slate-600 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Cancel & Go Back</span>
      </Link>

      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight font-sans">
          Register Borrower
        </h1>
        <p className="text-sm font-semibold text-slate-400 mt-1">Create a new microfinance ledger sheet in 3 steps</p>
      </div>

      {/* Step Tracker UI */}
      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between max-w-xl mx-auto">
        {[
          { label: 'Client Profile', number: 1 },
          { label: 'Loan Details', number: 2 },
          { label: 'Preview & Submit', number: 3 }
        ].map((s) => (
          <div key={s.number} className="flex items-center gap-2">
            <span className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs shadow-md transition-all ${
              step >= s.number 
                ? 'bg-blue-600 text-white shadow-blue-100' 
                : 'bg-slate-100 text-slate-400 shadow-none'
            }`}>
              {s.number}
            </span>
            <span className={`hidden sm:inline text-xs font-bold ${
              step === s.number ? 'text-slate-800' : 'text-slate-400'
            }`}>
              {s.label}
            </span>
            {s.number < 3 && <ChevronRight className="w-4 h-4 text-slate-300 hidden sm:block" />}
          </div>
        ))}
      </div>

      {/* Main wizard wrapper */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-100/40 p-6 sm:p-8 max-w-4xl mx-auto">
        <form onSubmit={handleSubmit(step === 3 ? onSubmit : handleNext)}>
          
          {/* STEP 1: CLIENT PROFILE */}
          {step === 1 && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <h3 className="text-base font-bold text-slate-800 border-b border-slate-50 pb-2">
                1. Client General Profile Details
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Route Dropdown */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                    Route ID *
                  </label>
                  <select
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all font-semibold"
                    {...register('routeId', { required: true })}
                  >
                    <option value="">Select Route</option>
                    {routes.map(r => (
                      <option key={r.id} value={r.id}>{r.id} - {r.name}</option>
                    ))}
                  </select>
                </div>

                {/* Auto-populated Route Name */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                    Route Name
                  </label>
                  <input
                    type="text"
                    disabled
                    placeholder="Auto-populated"
                    className="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-slate-500 transition-all font-semibold"
                    {...register('routeName')}
                  />
                </div>

                {/* Generated Client ID */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                    Client ID
                  </label>
                  <input
                    type="text"
                    disabled
                    className="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-slate-500 transition-all font-extrabold"
                    {...register('clientId')}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Client Name */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                    Client Name *
                  </label>
                  <input
                    type="text"
                    placeholder="Full legal name"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all font-semibold"
                    {...register('clientName', { required: true })}
                  />
                </div>

                {/* Contact */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                    Contact Number *
                  </label>
                  <input
                    type="tel"
                    placeholder="10-digit number"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all font-semibold"
                    {...register('contact', { required: true, pattern: /^[0-9]{10}$/ })}
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                    Email ID *
                  </label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all font-semibold"
                    {...register('email', { required: true })}
                  />
                </div>
              </div>

              {/* Business Details */}
              <div className="space-y-4 pt-2">
                <h4 className="text-sm font-bold text-slate-700">Business Details</h4>
                
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                    Business Name *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Koyambedu Fruit Shop"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all font-semibold"
                    {...register('businessName', { required: true })}
                  />
                </div>

                {/* Address Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                  <div className="sm:col-span-1">
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Door No *</label>
                    <input type="text" className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-semibold" {...register('bDoorNo', { required: true })} />
                  </div>
                  <div className="sm:col-span-3">
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Address Line 1 (Road/Street) *</label>
                    <input type="text" className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-semibold" {...register('bAddress1', { required: true })} />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Address Line 2</label>
                    <input type="text" className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-semibold" {...register('bAddress2')} />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Town/City *</label>
                    <input type="text" className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-semibold" {...register('bCity', { required: true })} />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">District *</label>
                    <input type="text" className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-semibold" {...register('bDistrict', { required: true })} />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">State *</label>
                    <input type="text" className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-semibold" {...register('bState', { required: true })} />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Pincode *</label>
                    <input type="text" className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-semibold" {...register('bPincode', { required: true })} />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Landmark</label>
                    <input type="text" className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-semibold" {...register('bLandmark')} />
                  </div>
                </div>
              </div>

              {/* Residence Address Checkbox Toggle */}
              <div className="border-t border-slate-100 pt-4 space-y-4">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                    {...register('sameAddress')}
                  />
                  <span className="text-sm font-bold text-slate-700">Same as Business Address</span>
                </label>

                {/* If checkbox unchecked, show identical address block */}
                {!sameAddress && (
                  <div className="space-y-4 p-4 bg-slate-50/50 rounded-2xl border border-slate-100 animate-in slide-in-from-top-4 duration-300">
                    <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Residence Address Details</h5>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                      <div className="sm:col-span-1">
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Door No *</label>
                        <input type="text" className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm font-semibold" {...register('rDoorNo', { required: !sameAddress })} />
                      </div>
                      <div className="sm:col-span-3">
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Address Line 1 (Road/Street) *</label>
                        <input type="text" className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm font-semibold" {...register('rAddress1', { required: !sameAddress })} />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Address Line 2</label>
                        <input type="text" className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm font-semibold" {...register('rAddress2')} />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Town/City *</label>
                        <input type="text" className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm font-semibold" {...register('rCity', { required: !sameAddress })} />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">District *</label>
                        <input type="text" className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm font-semibold" {...register('rDistrict', { required: !sameAddress })} />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">State *</label>
                        <input type="text" className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm font-semibold" {...register('rState', { required: !sameAddress })} />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Pincode *</label>
                        <input type="text" className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm font-semibold" {...register('rPincode', { required: !sameAddress })} />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Landmark</label>
                        <input type="text" className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm font-semibold" {...register('rLandmark')} />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* KYC Document Uploads */}
              <div className="border-t border-slate-100 pt-4 space-y-4">
                <h4 className="text-sm font-bold text-slate-700">KYC Documents Attachments</h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {/* Passport Photo */}
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 border-dashed flex flex-col items-center text-center">
                    <span className="text-xs font-bold text-slate-500 mb-2">Passport Size Photo *</span>
                    {photoPreview ? (
                      <img src={photoPreview} className="w-16 h-16 rounded-full object-cover border border-slate-200 mb-2" alt="Preview" />
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-slate-200 flex items-center justify-center text-slate-400 mb-2 font-bold text-xs">IMG</div>
                    )}
                    <label className="px-3 py-1 bg-white hover:bg-slate-100 border border-slate-200 rounded-lg text-[10px] font-bold text-slate-600 cursor-pointer shadow-sm">
                      Upload Image Only
                      <input type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} required={!photoPreview} />
                    </label>
                    <span className="text-[10px] text-slate-400 truncate max-w-full mt-1.5 font-bold">
                      {formData.photoName}
                    </span>
                  </div>

                  {/* ID Proof */}
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 border-dashed flex flex-col items-center text-center justify-between">
                    <span className="text-xs font-bold text-slate-500 mb-2">KYC ID Proof (Aadhaar/PAN) *</span>
                    <label className="px-3 py-1 bg-white hover:bg-slate-100 border border-slate-200 rounded-lg text-[10px] font-bold text-slate-600 cursor-pointer shadow-sm">
                      Upload PDF/Image
                      <input type="file" accept="image/*,application/pdf" className="hidden" onChange={(e) => {
                        const file = e.target.files[0];
                        if (file) setValue('idProofName', file.name);
                      }} />
                    </label>
                    <span className="text-[10px] text-slate-400 truncate max-w-full mt-1.5 font-bold">
                      {formData.idProofName}
                    </span>
                  </div>

                  {/* Address Proof */}
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 border-dashed flex flex-col items-center text-center justify-between">
                    <span className="text-xs font-bold text-slate-500 mb-2">KYC Address Proof (Voter ID/Utility) *</span>
                    <label className="px-3 py-1 bg-white hover:bg-slate-100 border border-slate-200 rounded-lg text-[10px] font-bold text-slate-600 cursor-pointer shadow-sm">
                      Upload PDF/Image
                      <input type="file" accept="image/*,application/pdf" className="hidden" onChange={(e) => {
                        const file = e.target.files[0];
                        if (file) setValue('addressProofName', file.name);
                      }} />
                    </label>
                    <span className="text-[10px] text-slate-400 truncate max-w-full mt-1.5 font-bold">
                      {formData.addressProofName}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: LOAN DETAILS */}
          {step === 2 && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <h3 className="text-base font-bold text-slate-800 border-b border-slate-50 pb-2">
                2. Loan Cycle parameters
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Loan Amount */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                    Loan Amount (₹) *
                  </label>
                  <div className="relative">
                    <IndianRupee className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
                    <input
                      type="number"
                      placeholder="e.g. 50000"
                      className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all font-semibold"
                      {...register('loanAmount', { required: true, min: 1 })}
                    />
                  </div>
                </div>

                {/* Payment Cycle */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                    Payment Cycle *
                  </label>
                  <select
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all font-semibold"
                    {...register('paymentCycle')}
                  >
                    <option value="Daily">Daily</option>
                    <option value="Monthly">Monthly</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Start Date */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                    Start Date *
                  </label>
                  <input
                    type="date"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all font-semibold"
                    {...register('startDate', { required: true })}
                  />
                </div>

                {/* Number of Days */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                    No. of Days / Months *
                  </label>
                  <input
                    type="number"
                    placeholder="e.g. 100"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all font-semibold"
                    {...register('noOfDays', { required: true, min: 1 })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Auto Calculated End Date */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                    End Date (Auto-calculated)
                  </label>
                  <input
                    type="date"
                    disabled
                    className="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-slate-500 transition-all font-semibold"
                    {...register('endDate')}
                  />
                </div>

                {/* Issue Date */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                    Issue Date *
                  </label>
                  <input
                    type="date"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all font-semibold"
                    {...register('issueDate', { required: true })}
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: PREVIEW & SUBMIT */}
          {step === 3 && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <h3 className="text-base font-bold text-slate-800 border-b border-slate-50 pb-2">
                3. Final Review & Preview Sheet
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-slate-50/50 p-6 rounded-2xl border border-slate-100">
                {/* Profile review */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 pb-1">Client Profile Info</h4>
                  <div className="flex gap-4 items-center">
                    <img src={photoPreview || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150'} className="w-16 h-16 rounded-full object-cover border border-white shadow" alt="Photo" />
                    <div>
                      <p className="text-base font-extrabold text-slate-800">{formData.clientName}</p>
                      <p className="text-xs font-bold text-blue-600">{formData.clientId}</p>
                    </div>
                  </div>
                  
                  <div className="text-xs text-slate-600 space-y-1 pt-2">
                    <p><span className="font-bold text-slate-400">Route:</span> {formData.routeId} - {formData.routeName}</p>
                    <p><span className="font-bold text-slate-400">Contact:</span> {formData.contact}</p>
                    <p><span className="font-bold text-slate-400">Email ID:</span> {formData.email}</p>
                    <p><span className="font-bold text-slate-400">Business:</span> {formData.businessName}</p>
                    <p className="mt-2 font-bold text-slate-400">Business Address:</p>
                    <p className="italic leading-relaxed">
                      {formData.bDoorNo}, {formData.bAddress1}, {formData.bAddress2 && `${formData.bAddress2}, `}
                      {formData.bCity}, {formData.bDistrict}, {formData.bState} - {formData.bPincode}. Landmark: {formData.bLandmark || 'None'}
                    </p>
                    <p className="mt-2 font-bold text-slate-400">Residence Address:</p>
                    <p className="italic leading-relaxed">
                      {formData.sameAddress ? 'Same as Business Address' : (
                        `${formData.rDoorNo}, ${formData.rAddress1}, ${formData.rAddress2 && `${formData.rAddress2}, `}
                         ${formData.rCity}, ${formData.rDistrict}, ${formData.rState} - {formData.rPincode}. Landmark: {formData.rLandmark || 'None'}`
                      )}
                    </p>
                    <p className="mt-2 font-bold text-slate-400">KYC Documents Uploaded:</p>
                    <p className="font-semibold text-slate-500">
                      📄 ID Proof: {formData.idProofName} | Address Proof: {formData.addressProofName}
                    </p>
                  </div>
                </div>

                {/* Loan Review */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 pb-1">Loan Parameters</h4>
                  
                  <div className="text-xs text-slate-600 space-y-2">
                    <div>
                      <p className="font-bold text-slate-400">Disbursed Principal Amt:</p>
                      <p className="text-xl font-black text-emerald-600">{formatRupee(formData.loanAmount)}</p>
                    </div>
                    <div>
                      <p className="font-bold text-slate-400">Payment Cycle:</p>
                      <p className="font-bold text-slate-700">{formData.paymentCycle}</p>
                    </div>
                    <div>
                      <p className="font-bold text-slate-400">Cycle Duration:</p>
                      <p className="font-bold text-slate-700">{formData.noOfDays} days</p>
                    </div>
                    <div>
                      <p className="font-bold text-slate-400">Issue Date:</p>
                      <p className="font-bold text-slate-700">{formatDateString(formData.issueDate)}</p>
                    </div>
                    <div>
                      <p className="font-bold text-slate-400">Lending Schedule:</p>
                      <p className="font-bold text-slate-700">
                        {formatDateString(formData.startDate)} to {formatDateString(formData.endDate)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Navigation controls */}
          <div className="flex justify-between items-center mt-8 pt-4 border-t border-slate-100">
            {step > 1 ? (
              <button
                type="button"
                onClick={handleBack}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold rounded-xl transition-all cursor-pointer text-sm"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
            ) : (
              <div /> // spacing element
            )}

            {step < 3 ? (
              <button
                type="submit" // Will trigger HTML validation first
                className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-md shadow-blue-100 cursor-pointer text-sm"
              >
                <span>Continue</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onSubmit}
                className="inline-flex items-center gap-1.5 px-6 py-3 bg-gradient-to-r from-blue-600 to-emerald-500 hover:from-blue-700 hover:to-emerald-600 text-white font-extrabold rounded-xl transition-all shadow-lg shadow-blue-100 hover:shadow-blue-200 cursor-pointer text-sm"
              >
                <CheckCircle className="w-4 h-4" />
                <span>Confirm & Submit</span>
              </button>
            )}
          </div>
        </form>
      </div>

    </div>
  );
}

// --- SUB-COMPONENT 3: ClientProfile ---
export function ClientProfile() {
  const { clientId } = useParams();
  const { clients } = useAppData();
  const { showToast } = useToast();

  const client = clients.find(c => c.id === clientId);

  const handleViewDoc = (docName) => {
    showToast(`Opening KYC Document: ${docName} (Demo view)`, 'info');
  };

  if (!client) {
    return (
      <div className="text-center p-8 bg-white border border-slate-100 shadow-lg rounded-2xl max-w-md mx-auto">
        <h3 className="text-lg font-bold text-slate-700">Client profile not found</h3>
        <Link to="/dashboard/clients" className="text-blue-600 underline text-sm mt-2 block">
          Go back to Clients list
        </Link>
      </div>
    );
  }

  // Address formatter helper
  const renderAddress = (addr) => {
    if (!addr) return '';
    return (
      <span className="italic leading-relaxed">
        {addr.doorNo}, {addr.address1}, {addr.address2 && `${addr.address2}, `}
        {addr.city}, {addr.district}, {addr.state} - {addr.pincode}.
        {addr.landmark && ` Landmark: ${addr.landmark}`}
      </span>
    );
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Go Back */}
      <Link 
        to="/dashboard/clients" 
        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-slate-600 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Clients list</span>
      </Link>

      {/* Main card */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-100/40 p-6 sm:p-8 flex flex-col md:flex-row gap-6 items-start justify-between">
        <div className="flex flex-col sm:flex-row gap-5 items-center sm:items-start text-center sm:text-left">
          {/* Passport Photo */}
          <img 
            src={client.photo || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150'} 
            className="w-20 h-20 rounded-full object-cover border-4 border-slate-100 shadow-inner" 
            alt="Client Photo" 
          />
          <div>
            <div className="flex flex-col sm:flex-row items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-black text-slate-800 tracking-tight">{client.name}</h1>
              <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${
                client.status === 'Green' 
                  ? 'bg-emerald-100 text-emerald-800' 
                  : 'bg-rose-100 text-rose-800'
              }`}>
                <span className={`w-1.5 h-1.5 rounded-full ${client.status === 'Green' ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                <span>{client.status === 'Green' ? 'On Time' : 'Overdue'}</span>
              </span>
            </div>
            
            <p className="text-sm font-bold text-blue-600 mt-0.5">{client.id}</p>
            <p className="text-xs text-slate-400 font-semibold mt-1">
              Route: <span className="text-slate-500 font-bold">{client.routeId} - {client.routeName}</span>
            </p>
            <p className="text-xs text-slate-400 font-semibold">
              Contact: <span className="text-slate-500 font-bold">{client.contact}</span> | Email: <span className="text-slate-500 font-bold">{client.email}</span>
            </p>
          </div>
        </div>

        {/* Balance badge */}
        <div className="bg-slate-50 border border-slate-100 p-5 rounded-2xl text-center self-stretch md:self-auto flex flex-col justify-center min-w-[200px] shadow-inner">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Outstanding Balance</span>
          <span className="text-2xl font-black text-rose-500 tracking-tight">{formatRupee(client.balance)}</span>
          <span className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-widest">
            Principal Disbursed: {formatRupee(client.loanAmount)}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Left column: Addresses & KYC */}
        <div className="space-y-6">
          {/* Address card */}
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xl shadow-slate-100/40 space-y-4">
            <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-blue-600" />
              <span>Registered Addresses</span>
            </h3>
            
            <div className="space-y-3 text-sm">
              <div className="bg-slate-50/50 p-4 rounded-xl border border-slate-100 text-left">
                <span className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Business Place ({client.businessName})</span>
                <p className="text-slate-600 text-xs leading-relaxed">{renderAddress(client.businessAddress)}</p>
              </div>

              <div className="bg-slate-50/50 p-4 rounded-xl border border-slate-100 text-left">
                <span className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Residence Place</span>
                <p className="text-slate-600 text-xs leading-relaxed">
                  {client.sameAddress ? (
                    <span className="font-bold text-slate-400 italic">Same as Business Address</span>
                  ) : renderAddress(client.residenceAddress)}
                </p>
              </div>
            </div>
          </div>

          {/* KYC docs card */}
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xl shadow-slate-100/40 space-y-4">
            <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
              <FileCheck className="w-5 h-5 text-blue-600" />
              <span>KYC Attachments</span>
            </h3>

            <div className="divide-y divide-slate-100 text-sm">
              {/* Photo */}
              <div className="py-3 flex items-center justify-between">
                <div>
                  <p className="font-bold text-slate-700 text-xs">passport_size_photo.jpg</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase mt-0.5">Passport Photo</p>
                </div>
                <button
                  onClick={() => handleViewDoc(client.photo)}
                  className="px-3.5 py-1.5 bg-slate-100 hover:bg-blue-600 hover:text-white rounded-lg text-xs font-bold text-slate-600 transition-all cursor-pointer shadow-sm"
                >
                  View
                </button>
              </div>
              {/* ID Proof */}
              <div className="py-3 flex items-center justify-between">
                <div>
                  <p className="font-bold text-slate-700 text-xs">{client.idProof || 'id_proof.pdf'}</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase mt-0.5">KYC Identification Proof</p>
                </div>
                <button
                  onClick={() => handleViewDoc(client.idProof)}
                  className="px-3.5 py-1.5 bg-slate-100 hover:bg-blue-600 hover:text-white rounded-lg text-xs font-bold text-slate-600 transition-all cursor-pointer shadow-sm"
                >
                  View
                </button>
              </div>
              {/* Address Proof */}
              <div className="py-3 flex items-center justify-between">
                <div>
                  <p className="font-bold text-slate-700 text-xs">{client.addressProof || 'address_proof.pdf'}</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase mt-0.5">KYC Residential Proof</p>
                </div>
                <button
                  onClick={() => handleViewDoc(client.addressProof)}
                  className="px-3.5 py-1.5 bg-slate-100 hover:bg-blue-600 hover:text-white rounded-lg text-xs font-bold text-slate-600 transition-all cursor-pointer shadow-sm"
                >
                  View
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right column: Loan Cycle parameters */}
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xl shadow-slate-100/40 space-y-4 h-fit">
          <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-blue-600" />
            <span>Loan Parameters & Schedule</span>
          </h3>

          <div className="space-y-4 text-sm divide-y divide-slate-50">
            <div className="pt-2 flex justify-between">
              <span className="text-slate-400 font-bold">Lending Principal:</span>
              <span className="font-black text-slate-700">{formatRupee(client.loanAmount)}</span>
            </div>
            <div className="pt-3 flex justify-between">
              <span className="text-slate-400 font-bold">Outstanding Balance:</span>
              <span className="font-black text-rose-500">{formatRupee(client.balance)}</span>
            </div>
            <div className="pt-3 flex justify-between">
              <span className="text-slate-400 font-bold">Payment Cycle:</span>
              <span className="font-bold text-slate-700">{client.paymentCycle}</span>
            </div>
            <div className="pt-3 flex justify-between">
              <span className="text-slate-400 font-bold">Duration Terms:</span>
              <span className="font-bold text-slate-700">{client.noOfDays} cycles</span>
            </div>
            <div className="pt-3 flex justify-between">
              <span className="text-slate-400 font-bold">Issue Date:</span>
              <span className="font-bold text-slate-700">{formatDateString(client.issueDate)}</span>
            </div>
            <div className="pt-3 flex justify-between">
              <span className="text-slate-400 font-bold">Lending Schedule:</span>
              <span className="font-bold text-slate-700 text-right">
                {formatDateString(client.startDate)} to {formatDateString(client.endDate)}
              </span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
