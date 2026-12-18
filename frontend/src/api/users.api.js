import apiClient from "./client";

export const getUsersRequest = (params = {}) => apiClient.get("/users", { params });
export const updateUserRequest = (id, data) => apiClient.put(`/users/${id}`, data);
export const deleteUserRequest = (id) => apiClient.delete(`/users/${id}`);
