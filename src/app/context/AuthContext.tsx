import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { User } from '../types';
import { mockUsers } from '../data/mockData';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (userData: Omit<User, 'id'>) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Mock authentication - in production, this would call an API
    const foundUser = mockUsers.find(u => u.email === email);
    
    if (foundUser && password === 'password') {
      setUser(foundUser);
      return true;
    }
    
    return false;
  };

  const register = async (userData: Omit<User, 'id'>): Promise<boolean> => {
    // Mock registration - in production, this would call an API
    const existingUser = mockUsers.find(u => u.email === userData.email);
    
    if (existingUser) {
      return false; // User already exists
    }
    
    // Create new user with generated ID
    const newUser: User = {
      ...userData,
      id: `user-${Date.now()}`,
    };
    
    // In a real app, this would be saved to a database
    mockUsers.push(newUser);
    
    return true;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{
      user,
      login,
      register,
      logout,
      isAuthenticated: !!user,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
