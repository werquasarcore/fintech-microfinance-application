import React from 'react';
import { AuthProvider } from './context/AuthContext';
import { AppDataProvider } from './context/AppDataContext';
import { ToastProvider } from './context/ToastContext';
import { AppRoutes } from './routes/AppRoutes';

function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <AppDataProvider>
          <div className="min-h-screen w-full bg-slate-50 text-slate-800 font-sans antialiased overflow-x-hidden print:bg-white print:text-black">
            <AppRoutes />
          </div>
        </AppDataProvider>
      </AuthProvider>
    </ToastProvider>
  );
}

export default App;
