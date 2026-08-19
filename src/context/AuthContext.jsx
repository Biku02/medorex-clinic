import { createContext, useContext, useState, useEffect, useCallback } from "react";
import * as authService from "../services/authService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isGuest, setIsGuest] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("medorex_user");
    if (stored) setUser(JSON.parse(stored));
    setLoading(false);
  }, []);

  const persistSession = (loggedInUser, token) => {
    setUser(loggedInUser);
    setIsGuest(false);
    localStorage.setItem("medorex_user", JSON.stringify(loggedInUser));
    localStorage.setItem("medorex_token", token);
  };

  // Creates the account and logs the user in immediately — no OTP step.
  const signup = useCallback(async (payload) => {
    const result = await authService.signup(payload);
    persistSession(result.user, result.token);
    return result.user;
  }, []);

  const login = useCallback(async (credentials) => {
    const result = await authService.loginWithPhone(credentials);
    persistSession(result.user, result.token);
    return result.user;
  }, []);

  const resetPassword = useCallback(async ({ phone, newPassword }) => {
    return authService.resetPassword({ phone, newPassword });
  }, []);

  const continueAsGuest = useCallback(() => {
    setIsGuest(true);
    setUser(null);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setIsGuest(false);
    localStorage.removeItem("medorex_user");
    localStorage.removeItem("medorex_token");
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isGuest,
        loading,
        signup,
        login,
        resetPassword,
        continueAsGuest,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);