import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { IndianRupee, Lock, User, AlertCircle, Loader2 } from 'lucide-react';

export default function Login() {
  const { login, unverifiedEmail, setUnverifiedEmail, isBackendConnected } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();

  // Listen to incoming redirect verify flags from Spring Boot email link
  useEffect(() => {
    const verified = searchParams.get('verified');
    if (verified === 'true') {
      showToast('Your email verification was successful! You can now log in.', 'success');
      setSearchParams({});
    } else if (verified === 'false') {
      showToast('Email verification link was invalid or has expired.', 'error');
      setSearchParams({});
    }
  }, [searchParams, setSearchParams, showToast]);

  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      username: '',
      password: ''
    }
  });

  const onSubmit = async (data) => {
    setLoading(true);
    // Mimic API delay
    await new Promise((resolve) => setTimeout(resolve, 800));
    
    const res = await login(data.username, data.password);
    setLoading(false);

    if (res.success) {
      showToast('Logged in successfully', 'success');
      navigate('/dashboard');
    } else if (res.unverified) {
      showToast('Account is unverified. Please check your email.', 'warning');
    } else {
      showToast(res.error || 'Invalid credentials', 'error');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4 relative overflow-hidden">
      
      {/* Decorative Gradients */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-gradient-to-tr from-blue-400/20 to-emerald-400/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-gradient-to-br from-emerald-400/20 to-blue-400/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-100 p-8 sm:p-10 relative z-10">
        
        {/* App Logo & Title */}
        <div className="flex flex-col items-center mb-8">
          <div className="p-4 bg-gradient-to-tr from-blue-600 to-emerald-500 rounded-2xl shadow-xl shadow-blue-100 text-white mb-4 animate-bounce">
            <IndianRupee className="w-8 h-8" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight text-center">
            MicroFinance Manager
          </h1>
          <p className="text-sm font-semibold text-slate-400 mt-1">Secure Core Financial Panel</p>
          
          {/* Connection status tag */}
          <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold mt-3 shadow-inner ${
            isBackendConnected 
              ? 'bg-emerald-100 text-emerald-800' 
              : 'bg-amber-100 text-amber-800'
          }`}>
            <span className={`w-1.5 h-1.5 rounded-full ${isBackendConnected ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`} />
            <span>{isBackendConnected ? 'Spring Boot Online' : 'Local Offline Mock'}</span>
          </span>
        </div>

        {/* Unverified Email Alert Banner */}
        {unverifiedEmail && (
          <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-2xl flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="text-left">
              <h4 className="text-sm font-bold text-amber-800">Email Verification Required</h4>
              <p className="text-xs text-amber-600 font-medium mt-0.5">
                Kindly check your email (<span className="font-bold">{unverifiedEmail}</span>) & verify to Login.
              </p>
              {isBackendConnected && (
                <p className="text-[10px] text-emerald-600 font-bold mt-1">
                  💡 Hint: Since you are running locally, check your IDE/Java Server console for the activation link!
                </p>
              )}
              <button 
                onClick={() => setUnverifiedEmail(null)}
                className="text-xs font-bold text-amber-800 underline mt-2 hover:text-amber-950 block"
              >
                Dismiss
              </button>
            </div>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
              Username
            </label>
            <div className="relative">
              <User className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Enter username"
                className={`w-full pl-12 pr-4 py-3 bg-slate-50 border rounded-xl text-slate-800 focus:outline-none focus:ring-2 transition-all font-medium ${
                  errors.username 
                    ? 'border-rose-400 focus:ring-rose-200 focus:border-rose-400' 
                    : 'border-slate-200 focus:ring-blue-100 focus:border-blue-500'
                }`}
                {...register('username', { required: 'Username is required' })}
              />
            </div>
            {errors.username && (
              <p className="text-xs font-bold text-rose-500 mt-1">{errors.username.message}</p>
            )}
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
                Password
              </label>
              <Link 
                to="/forgot-password"
                className="text-xs font-bold text-blue-600 hover:text-blue-800 hover:underline"
              >
                Forgot Password?
              </Link>
            </div>
            <div className="relative">
              <Lock className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
              <input
                type="password"
                placeholder="••••••••"
                className={`w-full pl-12 pr-4 py-3 bg-slate-50 border rounded-xl text-slate-800 focus:outline-none focus:ring-2 transition-all font-medium ${
                  errors.password 
                    ? 'border-rose-400 focus:ring-rose-200 focus:border-rose-400' 
                    : 'border-slate-200 focus:ring-blue-100 focus:border-blue-500'
                }`}
                {...register('password', { required: 'Password is required' })}
              />
            </div>
            {errors.password && (
              <p className="text-xs font-bold text-rose-500 mt-1">{errors.password.message}</p>
            )}
          </div>

          {/* Links Row */}
          <div className="flex justify-between items-center pt-1">
            <Link 
              to="/forgot-username" 
              className="text-xs font-bold text-slate-500 hover:text-slate-700 hover:underline"
            >
              Forgot Username?
            </Link>
          </div>

          {/* Submit & Sign Up Buttons */}
          <div className="pt-2 flex flex-col gap-3">
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 text-white rounded-xl font-bold tracking-wide transition-all shadow-lg shadow-blue-100 hover:shadow-blue-200 active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:pointer-events-none"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Logging in...</span>
                </>
              ) : (
                <span>Login</span>
              )}
            </button>

            <Link
              to="/signup"
              className="w-full py-3 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 rounded-xl font-bold tracking-wide transition-all active:scale-[0.99] block text-center shadow-sm"
            >
              Sign Up
            </Link>
          </div>
        </form>

        {/* Security badge */}
        <p className="text-[10px] text-center text-slate-400 font-semibold mt-8 uppercase tracking-wider">
          🔒 Secure 256-bit SSL Banking Connection
        </p>
      </div>
    </div>
  );
}
