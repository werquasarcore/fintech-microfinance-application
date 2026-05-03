import { AuthProvider } from './context/AuthContext';
import { LanguageProvider } from './context/LanguageContext';
import { AppRoutes } from './routes/AppRoutes';

function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <div className="min-h-screen w-full overflow-x-hidden bg-slate-50 text-slate-900 font-sans">
          <AppRoutes />
        </div>
      </AuthProvider>
    </LanguageProvider>
  );
}

export default App;
