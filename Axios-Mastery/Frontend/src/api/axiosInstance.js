import axios from "axios";

// This is THE Axios Instance used across the whole frontend.
// Every page talks only to Backend B (the API Gateway) — never Backend A directly.
const api = axios.create({
baseURL: "http://localhost:8000",
  timeout: 8000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor - could attach an auth token here
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    console.log(`[Axios Request] ${config.method.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor - centralised error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      console.error(`[Axios Response Error] ${error.response.status}: ${error.response.data?.message}`);
    } else if (error.code === "ECONNABORTED") {
      console.error("[Axios Response Error] Request timed out");
    } else {
      console.error("[Axios Response Error] Network error");
    }
    return Promise.reject(error);
  }
);

export default api;
