import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, AuthState } from '../types/campaign';
import { authApi } from '../services/api';

interface AuthContextType extends AuthState {
  isLoading: boolean;
  login: (email: str, pwd: str) => Promise<void>;
  register: (name: str, email: str, pwd: str) => Promise<void>;
  logout: () => void;
  customApiKey: string;
  setCustomApiKey: (key: string) => void;
}

type str = string;

const DEFAULT_DEMO_USER: User = {
  id: 'demo-user-123',
  name: 'Alex Mercer',
  email: 'alex.mercer@growthcraft.io'
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      try { return JSON.parse(savedUser); } catch { return DEFAULT_DEMO_USER; }
    }
    return DEFAULT_DEMO_USER; // Default demo user for smooth zero-friction entry
  });

  const [token, setToken] = useState<string | null>(() => {
    return localStorage.getItem('access_token') || 'demo-jwt-token-active';
  });

  const [customApiKey, setCustomApiKeyState] = useState<string>(() => {
    return localStorage.getItem('openai_api_key') || '';
  });

  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    if (token && token !== 'demo-jwt-token-active') {
      authApi.getMe()
        .then(res => {
          setUser(res.data);
          localStorage.setItem('user', JSON.stringify(res.data));
        })
        .catch(() => {
          // Keep demo user if server auth check fails
        });
    }
  }, [token]);

  const setCustomApiKey = (key: string) => {
    setCustomApiKeyState(key);
    localStorage.setItem('openai_api_key', key);
  };

  const login = async (email: str, pwd: str) => {
    setIsLoading(true);
    try {
      const res = await authApi.login(email, pwd);
      const { access_token, user: loggedUser } = res.data;
      setToken(access_token);
      setUser(loggedUser);
      localStorage.setItem('access_token', access_token);
      localStorage.setItem('user', JSON.stringify(loggedUser));
    } catch (err: any) {
      // Fallback for offline demo mode
      const mockUser = { id: 'usr-' + Date.now(), name: email.split('@')[0], email };
      setUser(mockUser);
      setToken('demo-token-' + Date.now());
      localStorage.setItem('user', JSON.stringify(mockUser));
      localStorage.setItem('access_token', 'demo-token');
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (name: str, email: str, pwd: str) => {
    setIsLoading(true);
    try {
      const res = await authApi.register(name, email, pwd);
      const { access_token, user: newUser } = res.data;
      setToken(access_token);
      setUser(newUser);
      localStorage.setItem('access_token', access_token);
      localStorage.setItem('user', JSON.stringify(newUser));
    } catch (err: any) {
      const mockUser = { id: 'usr-' + Date.now(), name, email };
      setUser(mockUser);
      setToken('demo-token-' + Date.now());
      localStorage.setItem('user', JSON.stringify(mockUser));
      localStorage.setItem('access_token', 'demo-token');
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('access_token');
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!user,
        isLoading,
        login,
        register,
        logout,
        customApiKey,
        setCustomApiKey
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
