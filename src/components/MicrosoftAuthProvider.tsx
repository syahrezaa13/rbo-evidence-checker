'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { 
  loginMicrosoft, 
  logoutMicrosoft, 
  isLoggedIn,
  getCurrentUser,
  getMsalInstance 
} from '@/lib/microsoft-graph';

interface MicrosoftUser {
  displayName: string;
  mail: string;
  userPrincipalName: string;
}

interface AuthContextType {
  user: MicrosoftUser | null;
  isAuthenticated: boolean;
  login: () => Promise<void>;
  logout: () => Promise<void>;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useMicrosoftAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useMicrosoftAuth must be used within MicrosoftAuthProvider');
  }
  return context;
};

interface Props {
  children: ReactNode;
}

export const MicrosoftAuthProvider = ({ children }: Props) => {
  const [user, setUser] = useState<MicrosoftUser | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Initialize MSAL and check auth status
    const initAuth = async () => {
      try {
        const instance = getMsalInstance();
        if (!instance) {
          setLoading(false);
          return;
        }

        await instance.initialize();
        
        if (isLoggedIn()) {
          const userData = await getCurrentUser();
          setUser(userData);
          setIsAuthenticated(true);
        }
      } catch (error) {
        console.error('Auth initialization failed:', error);
      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  const login = async () => {
    try {
      setLoading(true);
      await loginMicrosoft();
      const userData = await getCurrentUser();
      setUser(userData);
      setIsAuthenticated(true);
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      setLoading(true);
      await logoutMicrosoft();
      setUser(null);
      setIsAuthenticated(false);
    } catch (error) {
      console.error('Logout failed:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
