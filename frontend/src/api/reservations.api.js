import apiClient from "./client";

export const getReservationsRequest = (params = {}) =>
  apiClient.get("/reservations", { params });
export const getMyReservationsRequest = () => apiClient.get("/reservations/mine");
export const createReservationRequest = (data) => apiClient.post("/reservations", data);
export const updateReservationStatusRequest = (id, estado) =>
  apiClient.patch(`/reservations/${id}`, { estado });
export const cancelMyReservationRequest = (id) =>
  apiClient.patch(`/reservations/${id}/cancel`);
export const deleteReservationRequest = (id) => apiClient.delete(`/reservations/${id}`);
