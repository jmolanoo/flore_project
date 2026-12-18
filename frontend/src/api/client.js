import axios from "axios";
import { API_BASE_URL } from "../config/env";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
});

export const extractApiError = (error, fallback = "Ocurrió un error inesperado") => {
  const data = error?.response?.data;
  if (!data) return error?.message || fallback;
  if (Array.isArray(data)) return data[0] || fallback;
  if (Array.isArray(data.errors) && data.errors.length > 0) return data.errors[0];
  if (typeof data.message === "string" && data.message.trim()) return data.message;
  if (typeof data.error === "string" && data.error.trim()) return data.error;
  return fallback;
};

export default apiClient;
