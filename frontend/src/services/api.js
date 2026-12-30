import axios from "axios";

export const getStoredToken = () =>
  localStorage.getItem("token") ||
  sessionStorage.getItem("token");

const API = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL ||
    "http://localhost:5000/api",

  headers: {
    "Content-Type": "application/json",
  },
});

const isPublicAuthRequest = (url = "") => {
  return (
    url.startsWith("/auth/login") ||
    url.startsWith("/auth/google") ||
    url.startsWith("/auth/register") ||
    url.startsWith("/auth/forgot-password") ||
    url.startsWith("/auth/reset-password/")
  );
};

// Request interceptor
API.interceptors.request.use(
  (config) => {
    const token = getStoredToken();

    const existingAuthorization =
      config.headers.get("Authorization");

    if (
      token &&
      !existingAuthorization &&
      !isPublicAuthRequest(config.url)
    ) {
      config.headers.set("Authorization", `Bearer ${token}`);
    }

    return config;
  },

  (error) => Promise.reject(error),
);

// Response interceptor
API.interceptors.response.use(
  (response) => response,

  (error) => {
    const status = error.response?.status;

    const authorization =
      error.config?.headers?.get?.("Authorization") ||
      error.config?.headers?.Authorization;

    const currentToken = getStoredToken();

    if (
      status === 401 &&
      currentToken &&
      authorization === `Bearer ${currentToken}` &&
      !isPublicAuthRequest(error.config?.url)
    ) {
      window.dispatchEvent(
        new CustomEvent("auth:unauthorized", {
          detail: {
            token: currentToken,
            code: error.response?.data?.code,
          },
        }),
      );
    }
    return Promise.reject(error);
  },
);

export default API;