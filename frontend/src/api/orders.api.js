import apiClient from "./client";

export const createOrderRequest = (orderData) => apiClient.post("/orders", orderData);
export const getMyOrdersRequest = () => apiClient.get("/orders/mine");
export const getOrdersRequest = (params = {}) => apiClient.get("/orders", { params });
export const updateOrderStatusRequest = (id, status) =>
  apiClient.patch(`/orders/${id}/status`, { status });
export const getOrderStatisticsRequest = () => apiClient.get("/orders/stats");
