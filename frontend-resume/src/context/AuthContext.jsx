
import React, {
  createContext,
  useContext,
  useState,
  useEffect
} from 'react';

import { defaultMockUser } from '../mocks/mockUser';

const AuthContext = createContext(null);

const STORAGE_KEY = 'ai_resume_auth_user';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch (error) {
      localStorage.removeItem(STORAGE_KEY);
      return null;
    }
  });

  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch (error) {
      console.error('Failed to sync auth state:', error);
    }
  }, [user]);

  const login = async (email, password) => {
    setIsLoading(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 300));

      if (!email || !password || !email.includes('@')) {
        throw new Error('Please enter a valid email and password.');
      }

      if (password === 'wrongpassword') {
        throw new Error('Invalid email or password.');
      }

      const loggedInUser = {
        ...defaultMockUser,
        email,
        name:
          email
            .split('@')[0]
            .replace(/[._-]/g, ' ')
            .replace(/\b\w/g, letter => letter.toUpperCase()) ||
          'User'
      };

      setUser(loggedInUser);
      return loggedInUser;
    } finally {
      setIsLoading(false);
    }
  };

  const signup = async (name, email, password) => {
    setIsLoading(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 300));

      if (!name || !email || !email.includes('@') || !password) {
        throw new Error('Please fill in all required fields.');
      }

      const newUser = {
        ...defaultMockUser,
        id: `usr_${Date.now()}`,
        name,
        email
      };

      setUser(newUser);
      return newUser;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        signup,
        logout,
        setUser
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return context;
};
