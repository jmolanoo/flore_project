import apiClient from "./client";

export const getDishesRequest = (params = {}) => apiClient.get("/dishes", { params });
export const createDishRequest = (data) => apiClient.post("/dishes", data);
export const updateDishRequest = (id, data) => apiClient.put(`/dishes/${id}`, data);
export const updateDishAvailabilityRequest = (id, available) =>
  apiClient.patch(`/dishes/${id}/availability`, { available });
export const deleteDishRequest = (id) => apiClient.delete(`/dishes/${id}`);
