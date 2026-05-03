import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Splash from '../pages/Splash';
import LanguageSelection from '../pages/LanguageSelection';
import Auth from '../pages/Auth';
import Permissions from '../pages/Permissions';
import ContactSync from '../pages/ContactSync';
import Dashboard from '../pages/Dashboard';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/auth" />;
};

export const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Splash />} />
        <Route path="/language" element={<LanguageSelection />} />
        <Route path="/auth" element={<Auth />} />
        <Route 
          path="/permissions" 
          element={
            <ProtectedRoute>
              <Permissions />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/contact-sync" 
          element={
            <ProtectedRoute>
              <ContactSync />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } 
        />
      </Routes>
    </BrowserRouter>
  );
};
