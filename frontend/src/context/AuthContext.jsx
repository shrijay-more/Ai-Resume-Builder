import { createContext, useState, useEffect, useCallback } from "react";

import API, { getStoredToken } from "../services/api.js";

const AuthContext = createContext();

const getAuthStorage = () =>
  localStorage.getItem("token") ? localStorage : sessionStorage;

const getStoredAuth = () => {
  const storage = getAuthStorage();
  const token = storage.getItem("token");

  if (!token) {
    return {
      token: null,
      user: null,
    };
  }

  try {
    const storedUser = storage.getItem("user");

    return {
      token,
      user: storedUser ? JSON.parse(storedUser) : null,
    };
  } catch {
    return {
      token,
      user: null,
    };
  }
};

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(getStoredAuth);
  const [checkedToken, setCheckedToken] = useState(null);
  const [sessionMessage, setSessionMessage] = useState("");

  const isAuthLoading = Boolean(auth.token) && checkedToken !== auth.token;

  // Clear the current session
  const clearAuth = useCallback((expectedToken, message = "") => {
    if (expectedToken !== undefined && getStoredToken() !== expectedToken) {
      return false;
    }

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");

    setAuth({
      token: null,
      user: null,
    });

    setCheckedToken(null);
    setSessionMessage(message);

    return true;
  }, []);

  // Establish a new login session
  const login = (token, user, rememberMe) => {
    const storage = rememberMe ? localStorage : sessionStorage;

    const otherStorage = rememberMe ? sessionStorage : localStorage;

    otherStorage.removeItem("token");
    otherStorage.removeItem("user");

    storage.setItem("token", token);
    storage.setItem("user", JSON.stringify(user));

    setSessionMessage("");
    setCheckedToken(null);

    setAuth({
      token,
      user,
    });
  };

  // Logout current session
  const logout = async () => {
    const currentSessionToken = auth.token;

    try {
      if (currentSessionToken && getStoredToken() === currentSessionToken) {
        await API.post("/auth/logout", null, {
          headers: {
            Authorization: `Bearer ${currentSessionToken}`,
          },
        });
      }
    } catch (error) {
      console.error("Backend logout failed:", error.message);
    } finally {
      clearAuth(currentSessionToken);
    }
  };

  // Handle expired or invalidated sessions
  useEffect(() => {
    const handleUnauthorized = (event) => {
      const { token, code } = event.detail || {};

      if (!token) return;

      const message =
        code === "SESSION_INVALIDATED"
          ? "Your session is no longer active. You may have signed in on another device. Please log in again."
          : "Your session has expired. Please log in again.";

      clearAuth(token, message);
    };

    window.addEventListener("auth:unauthorized", handleUnauthorized);

    return () => {
      window.removeEventListener("auth:unauthorized", handleUnauthorized);
    };
  }, [clearAuth]);

  // Synchronize remembered sessions between browser tabs
  useEffect(() => {
    const handleStorageChange = (event) => {
      if (
        event.storageArea !== localStorage ||
        (event.key !== "token" && event.key !== null)
      ) {
        return;
      }

      const storedAuth = getStoredAuth();

      setAuth((previousAuth) =>
        previousAuth.token === storedAuth.token ? previousAuth : storedAuth,
      );

      setSessionMessage("");
    };

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  // Validate the session on startup, login and window focus
  useEffect(() => {
    const token = auth.token;

    if (!token) return;

    const controller = new AbortController();

    let isValidating = false;

    const validateSession = async () => {
      if (
        controller.signal.aborted ||
        isValidating ||
        getStoredToken() !== token
      ) {
        return;
      }

      isValidating = true;

      try {
        const response = await API.get("/auth/profile", {
          signal: controller.signal,
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (controller.signal.aborted || getStoredToken() !== token) {
          return;
        }

        const updatedUser = response.data.user;
        const storage = getAuthStorage();

        storage.setItem("user", JSON.stringify(updatedUser));

        setAuth((previousAuth) =>
          previousAuth.token === token
            ? {
                ...previousAuth,
                user: updatedUser,
              }
            : previousAuth,
        );
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error("Session validation failed:", error.message);
        }
      } finally {
        isValidating = false;

        if (!controller.signal.aborted && getStoredToken() === token) {
          setCheckedToken(token);
        }
      }
    };

    validateSession();

    window.addEventListener("focus", validateSession);

    return () => {
      controller.abort();

      window.removeEventListener("focus", validateSession);
    };
  }, [auth.token]);

  return (
    <AuthContext.Provider
      value={{
        token: auth.token,
        user: auth.user,
        isAuthenticated: Boolean(auth.token),
        isAuthLoading,
        sessionMessage,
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
