import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { ArrowLeft, ShieldCheck, Loader2 } from 'lucide-react';

export default function PrivacyPolicy() {
  const location = useLocation();
  const navigate = useNavigate();
  const { registerUser } = useAuth();
  const { showToast } = useToast();
  
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const signupData = location.state?.signupData;

  // Protect page from direct URL access without registering first
  useEffect(() => {
    if (!signupData) {
      showToast('Please fill out the signup form first.', 'error');
      navigate('/signup');
    }
  }, [signupData, navigate, showToast]);

  const handleConfirmRegister = async () => {
    if (!agreed || !signupData) return;
    
    setLoading(true);
    // Mimic network registration delay
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    registerUser(signupData);
    setLoading(false);
    
    showToast('Registration successful! Verification email sent to your email ID.', 'success');
    navigate('/');
  };

  if (!signupData) return null;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between relative">
      
      {/* Scrollable Policy Content Area */}
      <div className="max-w-3xl mx-auto w-full px-6 pt-10 pb-36 flex-1 flex flex-col">
        {/* Go Back */}
        <Link 
          to="/signup" 
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-slate-600 mb-6 transition-colors self-start"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Sign Up</span>
        </Link>

        {/* Header */}
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-200">
          <div className="p-2.5 bg-blue-100 text-blue-600 rounded-xl">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-800 tracking-tight">
              Privacy Policy & Disclaimer
            </h1>
            <p className="text-xs text-slate-400 font-semibold mt-0.5">Please review the terms of service below</p>
          </div>
        </div>

        {/* Scrollable Text Body */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-100 shadow-sm space-y-6 text-sm text-slate-500 leading-relaxed max-h-[50vh] overflow-y-auto custom-scrollbar">
          <section>
            <h3 className="text-base font-bold text-slate-800 mb-2">1. Acceptance of Terms</h3>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam nec arcu ac tellus tristique sodales. 
              Suspendisse vulputate, diam vel placerat elementum, lectus lectus scelerisque tellus, non lobortis lectus 
              justo vel purus. In sit amet facilisis lectus. Praesent aliquet lorem leo, sit amet lacinia arcu sodales et. 
              Duis tincidunt nulla sapien, sed auctor magna lobortis vitae. Vestibulum elementum eros in risus dapibus 
              porttitor.
            </p>
          </section>

          <section>
            <h3 className="text-base font-bold text-slate-800 mb-2">2. Privacy & Data Collection</h3>
            <p>
              Integer efficitur finibus odio, vel luctus risus gravida ac. Aliquam tristique egestas sapien eu eleifend. 
              Donec ut magna quis est facilisis dictum et vel urna. Sed eget sem porta, tincidunt magna eu, accumsan massa. 
              Cras elementum sollicitudin felis eu efficitur. Mauris elementum sodales tristique. Pellentesque ut porta erat. 
              Donec tincidunt imperdiet mauris non accumsan.
            </p>
            <p className="mt-2">
              We gather information such as username, email address, and contact mobile number 
              solely to authenticate your credentials on this local node of the MicroFinance Manager network.
            </p>
          </section>

          <section>
            <h3 className="text-base font-bold text-slate-800 mb-2">3. Financial Disclaimer</h3>
            <p>
              The microfinance information, data calculations (including daily/monthly payment cycle end dates, interest, and 
              Green/Red status lists) provided in this dashboard are meant for management demonstration purposes. Real-world financial 
              lending carries risks, and proper financial auditing must be conducted outside of this mock client portal. MicroFinance 
              Manager does not directly disburse legal currency or assume liability for loan defaults.
            </p>
          </section>

          <section>
            <h3 className="text-base font-bold text-slate-800 mb-2">4. User Authentication & Verification</h3>
            <p>
              To ensure system integrity, new registrations are put in a pending state until a verification email simulation is 
              triggered. Standard demo profiles like "admin" and "student" are pre-verified for convenience, while custom registrations 
              will require simulated email check parameters to authorize dashboard privileges.
            </p>
          </section>

          <section>
            <h3 className="text-base font-bold text-slate-800 mb-2">5. Governing Law</h3>
            <p>
              Morbi tincidunt lorem elementum libero porttitor, id pulvinar nulla facilisis. Ut pulvinar finibus arcu vel maximus. 
              Donec elementum ex augue, at lacinia dolor molestie a. Mauris imperdiet in sapien id pharetra. Proin rhoncus lectus at 
              urna lobortis facilisis. In in sapien nisl.
            </p>
          </section>
        </div>
      </div>

      {/* Sticky Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 shadow-2xl py-5 px-6 z-20">
        <div className="max-w-3xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          {/* Agreement Checkbox */}
          <label className="flex items-start sm:items-center gap-3 cursor-pointer select-none group">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="w-5 h-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer transition-colors mt-0.5 sm:mt-0"
            />
            <span className="text-xs sm:text-sm text-slate-500 font-semibold group-hover:text-slate-700 transition-colors">
              I have read and agree to the Privacy Policy and Disclaimer
            </span>
          </label>

          {/* Confirm & Register Button */}
          <button
            onClick={handleConfirmRegister}
            disabled={!agreed || loading}
            className={`px-6 py-3.5 rounded-xl font-bold text-sm tracking-wide transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer ${
              agreed && !loading
                ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-100 hover:shadow-blue-200 active:scale-[0.99]'
                : 'bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed shadow-none'
            }`}
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Registering...</span>
              </>
            ) : (
              <span>Confirm & Register</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
