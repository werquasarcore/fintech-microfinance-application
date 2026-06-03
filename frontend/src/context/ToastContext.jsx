import React, { createContext, useContext, useState, useCallback } from 'react';
import { CheckCircle, AlertTriangle, Info, X, AlertCircle } from 'lucide-react';

const ToastContext = createContext();

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, type = 'success', duration = 4000) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, duration);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      
      {/* Toast Container */}
      <div className="fixed top-5 right-5 z-9999 flex flex-col gap-3 max-w-md w-full pointer-events-none">
        {toasts.map((toast) => {
          let bgColor = 'bg-white text-slate-800';
          let borderLeftColor = 'border-l-emerald-500';
          let Icon = CheckCircle;
          let iconColor = 'text-emerald-500';

          if (toast.type === 'error') {
            borderLeftColor = 'border-l-rose-500';
            Icon = AlertCircle;
            iconColor = 'text-rose-500';
          } else if (toast.type === 'info') {
            borderLeftColor = 'border-l-sky-500';
            Icon = Info;
            iconColor = 'text-sky-500';
          } else if (toast.type === 'warning') {
            borderLeftColor = 'border-l-amber-500';
            Icon = AlertTriangle;
            iconColor = 'text-amber-500';
          }

          return (
            <div
              key={toast.id}
              className={`pointer-events-auto flex items-center justify-between p-4 rounded-xl border border-slate-200 border-l-4 ${borderLeftColor} ${bgColor} shadow-xl transform translate-y-0 transition-all duration-300 animate-slide-in`}
              style={{
                animation: 'slideIn 0.3s ease-out forwards'
              }}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-5 h-5 ${iconColor} shrink-0`} />
                <span className="text-sm font-medium">{toast.message}</span>
              </div>
              <button
                onClick={() => removeToast(toast.id)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg transition-colors ml-4 shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          );
        })}
      </div>
      
      {/* Add slide-in animation styles directly to head if not present */}
      <style>{`
        @keyframes slideIn {
          from {
            transform: translateX(100%) translateY(-10px);
            opacity: 0;
          }
          to {
            transform: translateX(0) translateY(0);
            opacity: 1;
          }
        }
      `}</style>
    </ToastContext.Provider>
  );
};

export const useToast = () => useContext(ToastContext);
