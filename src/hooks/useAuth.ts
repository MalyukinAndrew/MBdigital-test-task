import { useState, useEffect, useCallback } from 'react';
import type { User } from '../types/index';
import {
  saveUserToStorage,
  getUserFromStorage,
  removeUserFromStorage,
} from '../utils/localStorage';
import { useNavigate } from 'react-router-dom';

interface UseAuthReturn {
  user: User | null;
  isAuthenticated: boolean;
  login: (userData: User) => void;
  logout: () => void;
  isLoading: boolean;
}

export const useAuth = (): UseAuthReturn => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    const savedUser = getUserFromStorage();
    if (savedUser) {
      setUser(savedUser);
    }
    setIsLoading(false);
  }, []);

  const login = useCallback(
    (userData: User) => {
      setUser(userData);
      const saved = saveUserToStorage(userData);

      navigate('/');

      if (!saved) {
        console.warn('Failed to save user to localStorage. Session may not persist.');
      }
    },
    [navigate]
  );

  const logout = useCallback(() => {
    setUser(null);
    const removed = removeUserFromStorage();
    if (!removed) {
      console.warn('Failed to remove user from localStorage.');
    }
  }, []);

  const isAuthenticated = user !== null;

  return {
    user,
    isAuthenticated,
    login,
    logout,
    isLoading,
  };
};
