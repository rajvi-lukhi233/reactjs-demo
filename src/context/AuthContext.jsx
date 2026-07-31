import { createContext, useContext, useState } from "react";
import { loginUser, logoutUser, registerUser } from "../api";
import { ROLES } from "../constants/roles";
import {
  clearAuthStorage,
  getStoredUser,
  saveAuthStorage,
} from "../utils/storage";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(getStoredUser);

  const persistAuth = (userData) => {
    const { token, ...userInfo } = userData;
    saveAuthStorage(token, userInfo);
    setUser(userInfo);
  };

  const clearAuth = () => {
    clearAuthStorage();
    setUser(null);
  };

  const signup = async (formData) => {
    const response = await registerUser(formData);
    if (response.success) {
      const userData = response.data;
      persistAuth({
        id: userData._id || userData.id,
        name: userData.name,
        email: userData.email,
        role: userData.role,
        token: userData.token,
      });
    }
    return response;
  };

  const login = async (credentials) => {
    const response = await loginUser(credentials);
    if (response.success) {
      persistAuth(response.data);
    }
    return response;
  };

  const logout = async () => {
    try {
      await logoutUser();
    } catch {
      // Clear local session even if API call fails
    } finally { 
      clearAuth();
    }
  };

  const value = {
    user,
    isAuthenticated: Boolean(user),
    isAdmin: user?.role === ROLES.ADMIN,
    signup,
    login,
    logout,
  };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
