import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: { "Content-Type": "application/json" },
});

// Attach the token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Turn every error into { message, status }
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const data = error.response?.data;
    const status = error.response?.status;
    const message = data?.errors?.length
      ? data.errors.map((e) => e.message).join(", ")
      : data?.message || "Network error, please check your connection";

    // Token expired or invalid: clear it and go to login
    if (status === 401 && localStorage.getItem("token")) {
      localStorage.removeItem("token");
      if (window.location.pathname !== "/login")
        window.location.assign("/login");
    }
    return Promise.reject({ message, status });
  },
);

export default api;
