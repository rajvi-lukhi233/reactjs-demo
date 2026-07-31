import { STORAGE_KEYS } from "../constants/config";

export const getStoredUser = () => {
  const stored = localStorage.getItem(STORAGE_KEYS.USER);
  if (!stored) return null;

  try {
    return JSON.parse(stored);
  } catch {
    clearAuthStorage();
    return null;
  }
};

export const getStoredToken = () => {
  return localStorage.getItem(STORAGE_KEYS.TOKEN);
};

export const saveAuthStorage = (token, user) => {
  localStorage.setItem(STORAGE_KEYS.TOKEN, token);
  localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
};

export const clearAuthStorage = () => {
  localStorage.removeItem(STORAGE_KEYS.TOKEN);
  localStorage.removeItem(STORAGE_KEYS.USER);
};
