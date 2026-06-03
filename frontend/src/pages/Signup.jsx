import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useToast } from '../context/ToastContext';
import { IndianRupee, ArrowLeft, ShieldAlert } from 'lucide-react';

export default function Signup() {
  const { showToast } = useToast();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors }
  } = useForm({
    defaultValues: {
      username: '',
      password: '',
      confirmPassword: '',
      email: '',
      mobile: ''
    }
  });

  const passwordVal = watch('password');

  const onSubmit = (data) => {
    // Navigate to privacy policy and pass form data as Router state
    navigate('/privacy-policy', { state: { signupData: data } });
    showToast('Please read and agree to our Privacy Policy to complete registration.', 'info');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4 relative overflow-hidden">
      
      {/* Decorative Gradients */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-gradient-to-tr from-blue-400/20 to-emerald-400/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-gradient-to-br from-emerald-400/20 to-blue-400/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-100 p-8 sm:p-10 relative z-10 my-8">
        
        {/* Go Back */}
        <Link 
          to="/" 
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-slate-600 mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Login</span>
        </Link>

        {/* Header */}
        <div className="flex flex-col items-center mb-8">
          <div className="p-3 bg-gradient-to-tr from-blue-600 to-emerald-500 rounded-2xl shadow-xl shadow-blue-100 text-white mb-4">
            <IndianRupee className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight text-center">
            Create Core Account
          </h1>
          <p className="text-sm font-semibold text-slate-400 mt-1">Access the Microfinance Network</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Username */}
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
              Username
            </label>
            <input
              type="text"
              placeholder="johndoe"
              className={`w-full px-4 py-3 bg-slate-50 border rounded-xl text-slate-800 focus:outline-none focus:ring-2 transition-all font-semibold ${
                errors.username 
                  ? 'border-rose-400 focus:ring-rose-200 focus:border-rose-400' 
                  : 'border-slate-200 focus:ring-blue-100 focus:border-blue-500'
              }`}
              {...register('username', { required: 'Username is required' })}
            />
            {errors.username && (
              <p className="text-xs font-bold text-rose-500 mt-1">{errors.username.message}</p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Email */}
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                Email ID
              </label>
              <input
                type="email"
                placeholder="john@example.com"
                className={`w-full px-4 py-3 bg-slate-50 border rounded-xl text-slate-800 focus:outline-none focus:ring-2 transition-all font-semibold ${
                  errors.email 
                    ? 'border-rose-400 focus:ring-rose-200 focus:border-rose-400' 
                    : 'border-slate-200 focus:ring-blue-100 focus:border-blue-500'
                }`}
                {...register('email', { 
                  required: 'Email ID is required',
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: 'Invalid email address'
                  }
                })}
              />
              {errors.email && (
                <p className="text-xs font-bold text-rose-500 mt-1">{errors.email.message}</p>
              )}
            </div>

            {/* Mobile */}
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                Mobile Number
              </label>
              <input
                type="tel"
                placeholder="10-digit number"
                className={`w-full px-4 py-3 bg-slate-50 border rounded-xl text-slate-800 focus:outline-none focus:ring-2 transition-all font-semibold ${
                  errors.mobile 
                    ? 'border-rose-400 focus:ring-rose-200 focus:border-rose-400' 
                    : 'border-slate-200 focus:ring-blue-100 focus:border-blue-500'
                }`}
                {...register('mobile', { 
                  required: 'Mobile Number is required',
                  pattern: {
                    value: /^[0-9]{10}$/,
                    message: 'Mobile number must be exactly 10 digits'
                  }
                })}
              />
              {errors.mobile && (
                <p className="text-xs font-bold text-rose-500 mt-1">{errors.mobile.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Password */}
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                Password
              </label>
              <input
                type="password"
                placeholder="Min 8 characters"
                className={`w-full px-4 py-3 bg-slate-50 border rounded-xl text-slate-800 focus:outline-none focus:ring-2 transition-all font-semibold ${
                  errors.password 
                    ? 'border-rose-400 focus:ring-rose-200 focus:border-rose-400' 
                    : 'border-slate-200 focus:ring-blue-100 focus:border-blue-500'
                }`}
                {...register('password', { 
                  required: 'Password is required',
                  minLength: {
                    value: 8,
                    message: 'Password must be at least 8 characters'
                  }
                })}
              />
              {errors.password && (
                <p className="text-xs font-bold text-rose-500 mt-1">{errors.password.message}</p>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                Confirm Password
              </label>
              <input
                type="password"
                placeholder="Re-enter password"
                className={`w-full px-4 py-3 bg-slate-50 border rounded-xl text-slate-800 focus:outline-none focus:ring-2 transition-all font-semibold ${
                  errors.confirmPassword 
                    ? 'border-rose-400 focus:ring-rose-200 focus:border-rose-400' 
                    : 'border-slate-200 focus:ring-blue-100 focus:border-blue-500'
                }`}
                {...register('confirmPassword', { 
                  required: 'Please confirm your password',
                  validate: (val) => {
                    if (val !== passwordVal) {
                      return 'Passwords do not match';
                    }
                  }
                })}
              />
              {errors.confirmPassword && (
                <p className="text-xs font-bold text-rose-500 mt-1">{errors.confirmPassword.message}</p>
              )}
            </div>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              className="w-full py-3.5 bg-gradient-to-r from-blue-600 to-emerald-500 hover:from-blue-700 hover:to-emerald-600 text-white rounded-xl font-bold tracking-wide transition-all shadow-lg shadow-blue-100 hover:shadow-blue-200 active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Continue to Privacy Policy</span>
            </button>
          </div>
        </form>

        <p className="text-xs font-semibold text-center text-slate-400 mt-6">
          Already have an account?{' '}
          <Link to="/" className="text-blue-600 hover:underline">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
}
