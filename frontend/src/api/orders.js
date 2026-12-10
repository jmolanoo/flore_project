// src/api/orders.js
import axios from "./axios";

// Obtener todas las órdenes
export const getOrdersRequest = () => axios.get("/orders");

// Actualizar estado de una orden
export const updateOrderStatusRequest = (id, status) =>
  axios.patch(`/orders/${id}/status`, { status });

// Obtener estadísticas de órdenes
export const getOrderStatisticsRequest = () => axios.get("/orders/stats");

export const createOrderRequest = (orderData) =>
  axios.post("/orders", orderData);