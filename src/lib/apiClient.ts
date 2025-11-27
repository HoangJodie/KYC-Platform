import axios from "axios";
import type { InternalAxiosRequestConfig } from "axios";
import { paramsSerializer } from "../utils/paramsSerializer";

const apiClient = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    timeout: 5000,
    headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
    },
    paramsSerializer,
});

apiClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = localStorage.getItem("accessToken") || sessionStorage.getItem("accessToken");

  if (token && !config.headers?.has("Authorization")) {
    config.headers?.set("Authorization", `Bearer ${token}`);
  }

  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    return Promise.reject(error);
  },
);

export default apiClient;
