import { createContext, useState, useContext } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  
  const [permissionsGranted, setPermissionsGranted] = useState(() => {
    return localStorage.getItem('permissionsGranted') === 'true';
  });
  
  const [contactsSynced, setContactsSynced] = useState(() => {
    return localStorage.getItem('contactsSynced') === 'true';
  });

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    setPermissionsGranted(false);
    setContactsSynced(false);
    localStorage.removeItem('user');
    localStorage.removeItem('permissionsGranted');
    localStorage.removeItem('contactsSynced');
  };
  
  const completePermissions = () => {
    setPermissionsGranted(true);
    localStorage.setItem('permissionsGranted', 'true');
  };
  
  const completeContactSync = () => {
    setContactsSynced(true);
    localStorage.setItem('contactsSynced', 'true');
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      isAuthenticated: !!user, 
      permissionsGranted,
      contactsSynced,
      login, 
      logout,
      completePermissions,
      completeContactSync
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
