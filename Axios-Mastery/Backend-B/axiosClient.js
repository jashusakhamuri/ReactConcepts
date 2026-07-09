const axios = require("axios");

// This is the core lesson of Backend B:
// Axios isn't only used in the browser/React — it's used server-to-server too.
const BACKEND_A_URL = process.env.BACKEND_A_URL || "http://localhost:5000";

const axiosClient = axios.create({
  baseURL: BACKEND_A_URL,
  timeout: 5000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Simple logging interceptor so learners can see every outgoing call
axiosClient.interceptors.request.use((config) => {
  console.log(`[Backend B -> Backend A] ${config.method.toUpperCase()} ${config.url}`);
  return config;
});

axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error(`[Backend B] Error calling Backend A: ${error.message}`);
    return Promise.reject(error);
  }
);

module.exports = axiosClient;
