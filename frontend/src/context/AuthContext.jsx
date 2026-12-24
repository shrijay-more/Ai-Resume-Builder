import { createContext, useState, useEffect, useCallback } from "react";
import API from "../services/api.js";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const getStoredAuth = () => {
    const token =
      localStorage.getItem("token") || sessionStorage.getItem("token");

    const userData =
      localStorage.getItem("user") || sessionStorage.getItem("user");

    return {
      token,
      user: userData ? JSON.parse(userData) : null,
    };
  };

  const [auth, setAuth] = useState(getStoredAuth);
  const [isAuthLoading, setIsAuthLoading] = useState(()=> Boolean(auth.token))

  const login = (token, user, rememberMe) => {
    const storage = rememberMe ? localStorage : sessionStorage;
    const otherStorage = rememberMe ? sessionStorage : localStorage;

    otherStorage.removeItem("token");
    otherStorage.removeItem("user");

    storage.setItem("token", token);
    storage.setItem("user", JSON.stringify(user));

    setAuth({ token, user });
  };

  const logout = async () => {
    try {
      if (auth.token) {
        await API.post("/auth/logout");
      }
    } catch (error) {
      console.error("Backend logout failed:", error.message);
    } finally {
      clearAuth();
    }
  };

  const clearAuth = useCallback(() => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");

    setAuth({ token: null, user: null });
  }, []);

  useEffect(() => {
    const handleUnauthorized = () => {
      clearAuth();
    };

    window.addEventListener("auth:unauthorized", handleUnauthorized);

    return () => {
      window.removeEventListener("auth:unauthorized", handleUnauthorized);
    };
  }, [clearAuth]);

  useEffect(() => {
  let isActive = true;

  const validateSession = async () => {
    if (!auth.token) {
      setIsAuthLoading(false);
      return;
    }

    setIsAuthLoading(true);

    try {
      const response = await API.get("/auth/profile");

      if (!isActive) return;

      const updatedUser = response.data.user;

      const storage = localStorage.getItem("token")
        ? localStorage
        : sessionStorage;

      if (storage.getItem("token") !== auth.token) return;

      storage.setItem("user", JSON.stringify(updatedUser));

      setAuth((previousAuth) => ({
        ...previousAuth,
        user: updatedUser,
      }));
    } catch (error) {
      if (!isActive) return;

      console.error(
        "Session validation failed:",
        error.message
      );
    } finally {
      if (isActive) {
        setIsAuthLoading(false);
      }
    }
  };

  validateSession();

  return () => {
    isActive = false;
  };
}, [auth.token]);

  return (
    <AuthContext.Provider
      value={{
        token: auth.token,
        user: auth.user,
        isAuthenticated: !!auth.token,
        isAuthLoading,
        login,
        logout,
        clearAuth,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export default AuthContext;