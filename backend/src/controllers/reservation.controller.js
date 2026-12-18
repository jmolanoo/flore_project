import * as reservationService from "../services/reservation.service.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const createReservation = asyncHandler(async (req, res) => {
  const reservation = await reservationService.createReservation({
    ...req.body,
    userId: req.user?.id || null,
  });
  res.status(201).json(reservation);
});

export const getReservations = asyncHandler(async (req, res) => {
  const result = await reservationService.listReservations(req.query);
  res.json(result);
});

export const getMyReservations = asyncHandler(async (req, res) => {
  const reservations = await reservationService.listReservationsByUser(req.user.id);
  res.json(reservations);
});

export const updateReservationStatus = asyncHandler(async (req, res) => {
  const updated = await reservationService.updateReservationStatus(
    req.params.id,
    req.body.estado
  );
  res.json(updated);
});

export const cancelMyReservation = asyncHandler(async (req, res) => {
  const updated = await reservationService.cancelReservationByUser(
    req.params.id,
    req.user
  );
  res.json(updated);
});

export const deleteReservation = asyncHandler(async (req, res) => {
  await reservationService.deleteReservation(req.params.id);
  res.json({ message: "Reserva cancelada exitosamente" });
});
