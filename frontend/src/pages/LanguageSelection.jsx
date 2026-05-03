import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { Globe, CheckCircle2, ChevronRight } from 'lucide-react';

const languages = [
  { code: 'en', name: 'English', native: 'English' },
  { code: 'ta', name: 'Tamil', native: 'தமிழ்' },
  { code: 'hi', name: 'Hindi', native: 'हिन्दी' },
  { code: 'te', name: 'Telugu', native: 'తెలుగు' },
  { code: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ' },
];

export default function LanguageSelection() {
  const { language, selectLanguage } = useLanguage();
  const navigate = useNavigate();

  const handleContinue = () => {
    if (language) {
      navigate('/auth');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 p-6">
      <div className="flex-1 mt-12 max-w-md mx-auto w-full">
        <motion.div 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center justify-center p-4 bg-blue-100 text-blue-600 rounded-full mb-4 shadow-inner">
            <Globe size={32} />
          </div>
          <h1 className="text-2xl font-bold text-slate-900 mb-2">Choose Language</h1>
          <p className="text-slate-500">Select your preferred language to continue</p>
        </motion.div>

        <div className="space-y-3">
          {languages.map((lang, index) => (
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              key={lang.code}
            >
              <button
                onClick={() => selectLanguage(lang.code)}
                className={`w-full flex items-center justify-between p-4 rounded-2xl border-2 transition-all ${
                  language === lang.code 
                    ? 'border-blue-600 bg-blue-50 shadow-md shadow-blue-100' 
                    : 'border-slate-200 bg-white hover:border-blue-200 hover:bg-slate-50'
                }`}
              >
                <div className="flex flex-col items-start">
                  <span className="text-lg font-semibold text-slate-800">{lang.native}</span>
                  <span className="text-sm text-slate-500">{lang.name}</span>
                </div>
                {language === lang.code && (
                  <CheckCircle2 className="text-blue-600" size={24} />
                )}
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div 
        className="mt-auto pt-6 pb-4 max-w-md mx-auto w-full"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <button
          onClick={handleContinue}
          disabled={!language}
          className={`w-full flex items-center justify-center space-x-2 py-4 rounded-xl font-semibold text-lg transition-all ${
            language 
              ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-200 hover:shadow-blue-300' 
              : 'bg-slate-200 text-slate-400 cursor-not-allowed'
          }`}
        >
          <span>Continue</span>
          <ChevronRight size={20} />
        </button>
      </motion.div>
    </div>
  );
}
