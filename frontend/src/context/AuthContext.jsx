import { createContext, useState } from "react";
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
        await API.post(
          "/auth/logout",
          {},
          {
            headers: {
              Authorization: `Bearer ${auth.token}`,
            },
          },
        );
      }
    } catch (error) {
      console.error("Backend logout failed:", error.message);
    } finally {
      clearAuth()
    }
  };

  const clearAuth = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");

    setAuth({ token: null, user: null });
  };

  return (
    <AuthContext.Provider
      value={{
        token: auth.token,
        user: auth.user,
        isAuthenticated: !!auth.token,
        login,
        logout,
        clearAuth
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export default AuthContext;
