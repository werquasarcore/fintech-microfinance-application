import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Camera, Phone, MapPin, CheckCircle, ChevronRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const permissions = [
  {
    id: 'notifications',
    title: 'Notifications',
    description: 'Get real-time updates on your loan status and important alerts.',
    icon: Bell,
    color: 'bg-blue-100 text-blue-600'
  },
  {
    id: 'camera',
    title: 'Camera Access',
    description: 'Required for KYC document scanning and profile setup.',
    icon: Camera,
    color: 'bg-emerald-100 text-emerald-600'
  },
  {
    id: 'phone',
    title: 'Phone Calls',
    description: 'Allow support team to reach you for loan verification.',
    icon: Phone,
    color: 'bg-purple-100 text-purple-600'
  },
  {
    id: 'location',
    title: 'Location',
    description: 'Used to find nearby branches and verify service availability.',
    icon: MapPin,
    color: 'bg-amber-100 text-amber-600'
  }
];

export default function Permissions() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [granted, setGranted] = useState({});
  const navigate = useNavigate();
  const { completePermissions } = useAuth();

  const handleAction = (isGranted) => {
    setGranted({ ...granted, [permissions[currentIndex].id]: isGranted });
    
    if (currentIndex < permissions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      completePermissions();
      navigate('/contact-sync');
    }
  };

  const currentPerm = permissions[currentIndex];
  const Icon = currentPerm.icon;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 p-6">
      {/* Progress Bar */}
      <div className="w-full flex space-x-2 mt-8 mb-12">
        {permissions.map((_, idx) => (
          <div 
            key={idx} 
            className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
              idx <= currentIndex ? 'bg-blue-600' : 'bg-slate-200'
            }`}
          />
        ))}
      </div>

      <div className="flex-1 flex flex-col items-center justify-center -mt-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 0.9, x: 50 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.9, x: -50 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col items-center text-center max-w-sm w-full"
          >
            <div className={`p-6 rounded-full ${currentPerm.color} mb-8 shadow-inner`}>
              <Icon size={64} />
            </div>
            
            <h2 className="text-2xl font-bold text-slate-900 mb-4">{currentPerm.title}</h2>
            <p className="text-slate-500 text-lg mb-8 leading-relaxed">
              {currentPerm.description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <motion.div 
        className="mt-auto space-y-4 max-w-sm mx-auto w-full pb-8"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <button
          onClick={() => handleAction(true)}
          className="w-full flex items-center justify-center space-x-2 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold text-lg transition-all shadow-lg shadow-blue-200"
        >
          <span>Allow Access</span>
          <CheckCircle size={20} />
        </button>
        <button
          onClick={() => handleAction(false)}
          className="w-full py-4 bg-transparent text-slate-500 hover:text-slate-700 rounded-xl font-medium transition-colors"
        >
          Skip for now
        </button>
      </motion.div>
    </div>
  );
}
