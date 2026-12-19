
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:3001",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Simulate network latency (500ms)
api.interceptors.request.use(async (config) => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return config;
});

// Centralized Response Error Handling
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response) {
      // Server responded with an error status
      error.message =
        error.response.data?.message ||
        `Server Error: ${error.response.status}`;
    } else if (error.request) {
      // Request was sent but no response received
      error.message = "Cannot connect to the server. Please try again.";
    } else {
      // Error while setting up the request
      error.message = "Something went wrong. Please try again.";
    }

    return Promise.reject(error);
  }
);

export default api;
