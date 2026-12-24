import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export default API;

API.interceptors.request.use(
  (config) => {
    const token =
      localStorage.getItem("token") || sessionStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);


API.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    const status = error.response?.status;
    const authorization =
      error.config?.headers?.Authorization;

    const currentToken =
      localStorage.getItem("token") ||
      sessionStorage.getItem("token");

    if (
      status === 401 &&
      currentToken &&
      authorization === `Bearer ${currentToken}` &&
      !error.config?.url?.startsWith("/auth/login") &&
      !error.config?.url?.startsWith("/auth/google") &&
      !error.config?.url?.startsWith("/auth/register")
    ) {
      window.dispatchEvent(new Event("auth:unauthorized"));
    }

    return Promise.reject(error);
  }
);