import axios from "axios";
import { store } from "../store/store";
import { logout } from "../features/auth/authSlice";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 15000,
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const message = error.response?.data?.message || "";

    // Do not log out users for ordinary permission-denied responses.
    const sessionInvalid =
      status === 401 ||
      (status === 403 &&
        message.toLowerCase().includes("deactivated"));

    if (sessionInvalid && localStorage.getItem("token")) {
      store.dispatch(logout());
    }

    return Promise.reject(error);
  }
);

export default api;
