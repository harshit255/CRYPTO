import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, LoginCredentials, RegisterCredentials, AuthContextType } from '@/types/user';
import { userStorage } from '@/lib/userStorage';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: React.ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Check for existing user on app load
  useEffect(() => {
    const currentUser = userStorage.getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
      setIsAuthenticated(true);
    }
  }, []);

  const login = async (credentials: LoginCredentials): Promise<boolean> => {
    const success = await userStorage.login(credentials);
    if (success) {
      const currentUser = userStorage.getCurrentUser();
      setUser(currentUser);
      setIsAuthenticated(true);
    }
    return success;
  };

  const register = async (credentials: RegisterCredentials): Promise<boolean> => {
    const success = await userStorage.register(credentials);
    if (success) {
      const currentUser = userStorage.getCurrentUser();
      setUser(currentUser);
      setIsAuthenticated(true);
    }
    return success;
  };

  const logout = () => {
    userStorage.logout();
    setUser(null);
    setIsAuthenticated(false);
  };

  const value: AuthContextType = {
    user,
    login,
    register,
    logout,
    isAuthenticated,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
