import api from "./axios";

// Obtener todas las mesas
export const getTablesRequest = () => api.get("/tables");

// Crear mesa (si lo necesitas luego)
export const createTableRequest = (data) => api.post("/tables", data);

// Actualizar mesa
export const updateTableRequest = (id, data) => api.put(`/tables/${id}`, data);

// Eliminar mesa
export const deleteTableRequest = (id) => api.delete(`/tables/${id}`);

// Obtener mesas disponibles
export const getAvailableTablesRequest = (params) => api.get("/tables/available", { params });