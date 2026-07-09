// ---- Module 1: Axios ----
// One shared Axios "instance" so we don't repeat baseURL/headers everywhere.
// The interceptor below runs before EVERY request and attaches the JWT
// automatically — this is what makes a route "logged in" from then on.
import axios from "axios";

const api = axios.create({
  baseURL: "/api", // proxied to http://localhost:5000/api by vite.config.js
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// If the backend ever says the token is invalid/expired, log the user out
// automatically instead of leaving them stuck on a broken screen.
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
    return Promise.reject(err);
  }
);

export default api;
