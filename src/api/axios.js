import axios from "axios";
import { API_BASE_URL } from "../constants/config";
import { getStoredToken } from "../utils/storage";

const api = axios.create({
  baseURL: API_BASE_URL,
});

api.interceptors.request.use((config) => {
  const token = getStoredToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
