import type { User } from '../types/index';

const USER_STORAGE_KEY = 'authenticated_user';

export const saveUserToStorage = (user: User): boolean => {
  try {
    const userData = JSON.stringify(user);
    localStorage.setItem(USER_STORAGE_KEY, userData);
    return true;
  } catch (error) {
    console.error('Failed to save user to localStorage:', error);
    return false;
  }
};

export const getUserFromStorage = (): User | null => {
  try {
    const userData = localStorage.getItem(USER_STORAGE_KEY);
    if (userData) {
      return JSON.parse(userData) as User;
    } else return null;
  } catch (error) {
    console.error('Failed to get user from localStorage:', error);

    return null;
  }
};

export const removeUserFromStorage = (): boolean => {
  try {
    localStorage.removeItem(USER_STORAGE_KEY);
    return true;
  } catch (error) {
    console.error('Failed to remove user from localStorage:', error);
    return false;
  }
};

export const clearAllStorage = (): boolean => {
  try {
    localStorage.clear();
    return true;
  } catch (error) {
    console.error('Failed to clear localStorage:', error);
    return false;
  }
};
