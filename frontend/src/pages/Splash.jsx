import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Landmark } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';

export default function Splash() {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const { isAuthenticated, permissionsGranted, contactsSynced } = useAuth();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!language) {
        navigate('/language');
      } else if (!isAuthenticated) {
        navigate('/auth');
      } else if (!permissionsGranted) {
        navigate('/permissions');
      } else if (!contactsSynced) {
        navigate('/contact-sync');
      } else {
        navigate('/dashboard');
      }
    }, 2500);
    return () => clearTimeout(timer);
  }, [navigate, language, isAuthenticated, permissionsGranted, contactsSynced]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gradient-fintech text-white">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex flex-col items-center"
      >
        <div className="p-6 bg-white/20 rounded-full backdrop-blur-md mb-6 shadow-xl">
          <Landmark size={64} className="text-white drop-shadow-md" />
        </div>
        <h1 className="text-4xl font-bold tracking-tight mb-2">FinTrust</h1>
        <p className="text-blue-100 text-lg tracking-wide font-medium">Empowering Your Future</p>
      </motion.div>
      <motion.div 
        className="absolute bottom-12 flex space-x-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
      >
        <div className="w-2.5 h-2.5 bg-white rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
        <div className="w-2.5 h-2.5 bg-white rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
        <div className="w-2.5 h-2.5 bg-white rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
      </motion.div>
    </div>
  );
}
