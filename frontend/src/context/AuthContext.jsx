import React, { createContext, useContext, useState, useEffect } from 'react';
import { authApi } from '../api/authApi';
import axios from 'axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => {
    return localStorage.getItem('mf_jwt_token') || null;
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('mf_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [unverifiedEmail, setUnverifiedEmail] = useState(null);
  const [isBackendConnected, setIsBackendConnected] = useState(false);

  useEffect(() => {
    const checkBackend = async () => {
      try {
        await axios.get('http://localhost:8080/api/auth/verify-email?token=ping', { timeout: 1500 });
        setIsBackendConnected(true);
      } catch (err) {
        if (err.response) {
          setIsBackendConnected(true);
        } else {
          setIsBackendConnected(false);
          console.log("ℹ️ Spring Boot Backend offline. Operating in Local Offline Mock mode.");
        }
      }
    };
    checkBackend();
  }, []);

  const login = async (username, password) => {
    if (isBackendConnected) {
      try {
        const response = await authApi.login({ username, password });
        const { token: jwtToken, username: resUser, email } = response.data;

        setToken(jwtToken);
        setCurrentUser({ username: resUser, email });

        localStorage.setItem('mf_jwt_token', jwtToken);
        localStorage.setItem('mf_current_user', JSON.stringify({ username: resUser, email }));
        setUnverifiedEmail(null);

        return { success: true };
      } catch (error) {
        if (error.response && error.response.status === 401) {
          const data = error.response.data || {};
          if (data.unverified) {
            setUnverifiedEmail(data.email);
            return { success: false, unverified: true, error: 'Email verification pending.' };
          }
        }
        const errMsg = error.response?.data?.error || 'Authentication failed. Please verify credentials.';
        return { success: false, error: errMsg };
      }
    } else {
      // Local Offline Mock Login
      const mockUsers = JSON.parse(localStorage.getItem('mf_mock_users') || '[]');
      const user = mockUsers.find(u => u.username.toLowerCase() === username.toLowerCase());
      
      const defaultUsers = [
        { username: 'admin', password: 'password123', email: 'admin@finfinance.com' },
        { username: 'student', password: 'password123', email: 'student@finfinance.com' }
      ];
      const matchedDefault = defaultUsers.find(u => u.username.toLowerCase() === username.toLowerCase());

      const finalUser = user || matchedDefault;
      if (finalUser && finalUser.password === password) {
        // In mock mode, we assume all default users are verified, and new mock users are also auto-verified
        const mockToken = `mock_jwt_token_for_${finalUser.username}`;
        setToken(mockToken);
        setCurrentUser({ username: finalUser.username, email: finalUser.email });
        localStorage.setItem('mf_jwt_token', mockToken);
        localStorage.setItem('mf_current_user', JSON.stringify({ username: finalUser.username, email: finalUser.email }));
        setUnverifiedEmail(null);
        return { success: true };
      } else {
        return { success: false, error: 'Invalid credentials. Hint: use admin/password123' };
      }
    }
  };

  const registerUser = async (registrationData) => {
    if (isBackendConnected) {
      try {
        const response = await authApi.register(registrationData);
        return { success: true, message: response.data?.message };
      } catch (error) {
        const errMsg = error.response?.data?.error || 'Registration failed. Please check inputs.';
        return { success: false, error: errMsg };
      }
    } else {
      // Local Offline Mock Registration
      const mockUsers = JSON.parse(localStorage.getItem('mf_mock_users') || '[]');
      if (mockUsers.some(u => u.username.toLowerCase() === registrationData.username.toLowerCase())) {
        return { success: false, error: 'Username already exists.' };
      }
      mockUsers.push({
        username: registrationData.username,
        password: registrationData.password,
        email: registrationData.email,
        mobile: registrationData.mobile
      });
      localStorage.setItem('mf_mock_users', JSON.stringify(mockUsers));
      return { success: true, message: 'Mock Registration successful! Account is auto-verified in offline mode.' };
    }
  };

  const logout = () => {
    setToken(null);
    setCurrentUser(null);
    setUnverifiedEmail(null);
    localStorage.removeItem('mf_jwt_token');
    localStorage.removeItem('mf_current_user');
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        currentUser,
        isAuthenticated: !!token,
        unverifiedEmail,
        setUnverifiedEmail,
        isBackendConnected,
        login,
        registerUser,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
