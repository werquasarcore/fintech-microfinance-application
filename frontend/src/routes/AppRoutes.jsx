import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Pages
import Login from '../pages/Login';
import Signup from '../pages/Signup';
import PrivacyPolicy from '../pages/PrivacyPolicy';
import ForgotUsername from '../pages/ForgotUsername';
import ForgotPassword from '../pages/ForgotPassword';

// Dashboard layout & pages
import DashboardLayout from '../components/DashboardLayout';
import DashboardHome from '../pages/DashboardHome';
import { RoutesList, RouteDetail } from '../pages/RoutesModule';
import { ClientsList, AddClientForm, ClientProfile } from '../pages/ClientsModule';
import CollectionsModule from '../pages/CollectionsModule';
import ReportsModule from '../pages/ReportsModule';

// Protected Route Guard
const ProtectedRoute = ({ children }) => {
  const { currentUser } = useAuth();
  return currentUser ? children : <Navigate to="/" replace />;
};

export const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Credentials Onboarding */}
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/forgot-username" element={<ForgotUsername />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* Protected Dashboard core shell */}
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          {/* Nested Subpanels */}
          <Route index element={<DashboardHome />} />
          <Route path="routes" element={<RoutesList />} />
          <Route path="routes/:routeId" element={<RouteDetail />} />
          <Route path="clients" element={<ClientsList />} />
          <Route path="clients/new" element={<AddClientForm />} />
          <Route path="clients/:clientId" element={<ClientProfile />} />
          <Route path="collections" element={<CollectionsModule />} />
          <Route path="reports" element={<ReportsModule />} />
        </Route>

        {/* Catch-all fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};
