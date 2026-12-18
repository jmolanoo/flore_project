import apiClient from "./client";

export const getTablesRequest = () => apiClient.get("/tables");
export const createTableRequest = (data) => apiClient.post("/tables", data);
export const updateTableRequest = (id, data) => apiClient.put(`/tables/${id}`, data);
export const deleteTableRequest = (id) => apiClient.delete(`/tables/${id}`);
export const getAvailableTablesRequest = (params) =>
  apiClient.get("/tables/available", { params });
