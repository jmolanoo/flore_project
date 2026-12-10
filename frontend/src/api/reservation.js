// src/api/reservation.js
import api from "./axios";

export const getReservationsRequest = () => api.get("/reservations");

export const createReservationRequest = (data) => 
  api.post("/reservations", data);

export const updateReservationStatusRequest = (id, data) =>
  api.patch(`/reservations/${id}`, data);

export const deleteReservationRequest = (id) =>
  api.delete(`/reservations/${id}`);
