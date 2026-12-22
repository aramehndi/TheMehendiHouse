import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import { apiRequest, clearToken, getToken, saveToken } from "../lib/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [authReady, setAuthReady] = useState(false);

  useEffect(() => {
    let active = true;

    async function restoreSession() {
      if (!getToken()) {
        if (active) setAuthReady(true);
        return;
      }

      try {
        const data = await apiRequest("/api/auth/me");

        if (active) {
          setUser(data.user);
        }
      } catch {
        clearToken();

        if (active) {
          setUser(null);
        }
      } finally {
        if (active) {
          setAuthReady(true);
        }
      }
    }

    restoreSession();

    return () => {
      active = false;
    };
  }, []);

  const register = useCallback(async (formData) => {
    const data = await apiRequest("/api/auth/register", {
      method: "POST",
      body: JSON.stringify(formData),
    });

    saveToken(data.token);
    setUser(data.user);

    return data;
  }, []);

  const login = useCallback(async (formData) => {
    const data = await apiRequest("/api/auth/login", {
      method: "POST",
      body: JSON.stringify(formData),
    });

    saveToken(data.token);
    setUser(data.user);

    return data;
  }, []);

  const logout = useCallback(() => {
    clearToken();
    setUser(null);
  }, []);

  const updateProfile = useCallback(async (updates) => {
    const data = await apiRequest("/api/auth/me", {
      method: "PATCH",
      body: JSON.stringify(updates),
    });

    setUser(data.user);

    return data;
  }, []);

  const value = {
    user,
    isAuthenticated: Boolean(user),
    authReady,
    register,
    login,
    logout,
    updateProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider.");
  }

  return context;
}
