import mongoose from "mongoose";
import Reservation from "../models/reservation.model.js";
import Table from "../models/table.model.js";
import { env } from "../config/env.js";
import { AppError } from "../errors/AppError.js";
import { USER_ROLES } from "../constants/roles.js";
import {
  RESERVATION_DURATION_MINUTES,
  RESERVATION_STATUSES,
} from "../constants/reservationStatus.js";
import {
  buildReservationWindow,
  generateShortCode,
  getUtcDayRange,
} from "../utils/time.js";
import { buildPaginatedResponse, parsePagination } from "../utils/pagination.js";
import { ADMIN_EVENTS, emitAdminEvent } from "../utils/eventBus.js";

/**
 * Finds active (non-canceled) reservations overlapping a UTC [startAt, endAt) window.
 */
export const findOverlappingReservations = async ({ tableIds, startAt, endAt }) => {
  return Reservation.find({
    mesa: { $in: tableIds },
    estado: { $ne: "cancelada" },
    startAt: { $lt: endAt },
    endAt: { $gt: startAt },
  });
};

export const listReservations = async (query = {}) => {
  const filter = {};

  if (query.estado && query.estado !== "all") {
    if (!RESERVATION_STATUSES.includes(query.estado)) {
      throw new AppError("Estado de reserva inválido", 400);
    }
    filter.estado = query.estado;
  }

  if (query.date && !Number.isNaN(Date.parse(query.date))) {
    const { startOfDay, endOfDay } = getUtcDayRange(query.date);
    filter.fecha = { $gte: startOfDay, $lt: endOfDay };
  }

  if (query.search && query.search.trim()) {
    const regex = new RegExp(query.search.trim(), "i");
    filter.$or = [
      { cliente: regex },
      { confirmationCode: regex },
      { phone: regex },
      { email: regex },
    ];
  }

  const { page, limit, skip, isPaginated } = parsePagination(query);
  if (!isPaginated) {
    return Reservation.find(filter)
      .populate("mesa")
      .sort({ startAt: -1, createdAt: -1 });
  }

  const [items, total] = await Promise.all([
    Reservation.find(filter)
      .populate("mesa")
      .sort({ startAt: -1, createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Reservation.countDocuments(filter),
  ]);

  return buildPaginatedResponse(items, total, page, limit);
};

export const listReservationsByUser = async (userId) => {
  return Reservation.find({ user: userId })
    .populate("mesa")
    .sort({ startAt: -1, createdAt: -1 });
};

export const createReservation = async ({
  cliente,
  phone,
  email,
  guestCount = 2,
  mesa,
  fecha,
  horaInicio,
  userId = null,
}) => {
  if (!mongoose.Types.ObjectId.isValid(mesa)) {
    throw new AppError("Mesa inválida", 400);
  }

  const window = buildReservationWindow(fecha, horaInicio, RESERVATION_DURATION_MINUTES);

  if (window.startAt.getTime() < Date.now() - 5 * 60 * 1000) {
    throw new AppError("No puedes reservar en una fecha u hora pasada", 400);
  }

  const openMinutes = env.businessOpenHour * 60;
  const closeMinutes = env.businessCloseHour * 60;
  if (window.startMinutes < openMinutes || window.endMinutes > closeMinutes) {
    throw new AppError(
      `Horario de reservas disponible entre ${String(env.businessOpenHour).padStart(2, "0")}:00 y ${String(env.businessCloseHour).padStart(2, "0")}:00`,
      400
    );
  }

  const table = await Table.findById(mesa);
  if (!table) {
    throw new AppError("Mesa no encontrada", 404);
  }

  if (guestCount > table.capacity) {
    throw new AppError(
      `La mesa #${table.number} solo tiene capacidad para ${table.capacity} personas`,
      400
    );
  }

  const overlapping = await findOverlappingReservations({
    tableIds: [mesa],
    startAt: window.startAt,
    endAt: window.endAt,
  });

  if (overlapping.length > 0) {
    throw new AppError("La mesa ya está reservada en ese horario.", 400);
  }

  const saved = await Reservation.create({
    user: userId || null,
    cliente,
    phone: phone || undefined,
    email: email || undefined,
    guestCount,
    mesa,
    fecha: window.fechaUtc,
    horaInicio,
    horaFin: window.horaFin,
    startAt: window.startAt,
    endAt: window.endAt,
    confirmationCode: generateShortCode("RSV"),
  });

  const populated = await saved.populate("mesa");

  emitAdminEvent(ADMIN_EVENTS.RESERVATION_CREATED, {
    id: populated._id,
    confirmationCode: populated.confirmationCode,
    cliente: populated.cliente,
    tableNumber: populated.mesa?.number,
  });

  return populated;
};

export const updateReservationStatus = async (id, estado) => {
  const updated = await Reservation.findByIdAndUpdate(
    id,
    { estado },
    { new: true, runValidators: true }
  ).populate("mesa");

  if (!updated) {
    throw new AppError("Reserva no encontrada", 404);
  }

  emitAdminEvent(ADMIN_EVENTS.RESERVATION_UPDATED, {
    id: updated._id,
    estado: updated.estado,
  });

  return updated;
};

export const cancelReservationByUser = async (id, user) => {
  const reservation = await Reservation.findById(id);
  if (!reservation) {
    throw new AppError("Reserva no encontrada", 404);
  }

  const isEmployee = user.role === USER_ROLES.EMPLOYEE;
  const isOwner = reservation.user && String(reservation.user) === String(user.id);

  if (!isEmployee && !isOwner) {
    throw new AppError("No tienes permisos para cancelar esta reserva", 403);
  }

  if (reservation.estado === "cancelada") {
    throw new AppError("La reserva ya se encuentra cancelada", 400);
  }

  reservation.estado = "cancelada";
  await reservation.save();
  const populated = await reservation.populate("mesa");

  emitAdminEvent(ADMIN_EVENTS.RESERVATION_UPDATED, {
    id: populated._id,
    estado: populated.estado,
  });

  return populated;
};

export const deleteReservation = async (id) => {
  const deleted = await Reservation.findByIdAndDelete(id);
  if (!deleted) {
    throw new AppError("Reserva no encontrada", 404);
  }

  emitAdminEvent(ADMIN_EVENTS.RESERVATION_DELETED, { id });
};
