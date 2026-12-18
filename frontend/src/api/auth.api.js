import apiClient from "./client";

export const loginRequest = (credentials) => apiClient.post("/auth/login", credentials);
export const registerRequest = (payload) => apiClient.post("/auth/register", payload);
export const logoutRequest = () => apiClient.post("/auth/logout");
export const verifyTokenRequest = () => apiClient.get("/auth/verify");
export const updateProfileRequest = (data) => apiClient.put("/auth/profile", data);
