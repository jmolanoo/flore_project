import Table from "../models/table.model.js";
import Reservation from "../models/reservation.model.js";
import { AppError } from "../errors/AppError.js";
import { RESERVATION_DURATION_MINUTES } from "../constants/reservationStatus.js";
import { buildReservationWindow, parseTimeToMinutes } from "../utils/time.js";
import { findOverlappingReservations } from "./reservation.service.js";

export const listTables = async () => {
  return Table.find().sort({ number: 1 });
};

export const createTable = async (data) => {
  try {
    return await Table.create(data);
  } catch (error) {
    if (error.code === 11000) {
      throw new AppError("El número de mesa ya existe", 409);
    }
    throw error;
  }
};

export const updateTable = async (id, data) => {
  try {
    const updated = await Table.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    });

    if (!updated) {
      throw new AppError("Mesa no encontrada", 404);
    }

    return updated;
  } catch (error) {
    if (error.code === 11000) {
      throw new AppError("El número de mesa ya existe", 409);
    }
    throw error;
  }
};

export const deleteTable = async (id) => {
  const tableExists = await Table.exists({ _id: id });
  if (!tableExists) {
    throw new AppError("Mesa no encontrada", 404);
  }

  const hasActiveReservations = await Reservation.exists({
    mesa: id,
    estado: { $in: ["pendiente", "confirmada"] },
    endAt: { $gte: new Date() },
  });

  if (hasActiveReservations) {
    throw new AppError(
      "No se puede eliminar la mesa porque tiene reservas activas",
      409
    );
  }

  await Table.findByIdAndDelete(id);
};

export const findAvailableTables = async ({
  zona,
  fecha,
  horaInicio,
  horaFin,
  guestCount,
}) => {
  const filter = {};
  if (zona) filter.zone = zona;
  if (guestCount) filter.capacity = { $gte: Number(guestCount) };

  const candidateTables = await Table.find(filter).sort({ capacity: 1, number: 1 });
  if (candidateTables.length === 0) {
    return [];
  }

  const duration =
    horaFin && parseTimeToMinutes(horaFin) > parseTimeToMinutes(horaInicio)
      ? parseTimeToMinutes(horaFin) - parseTimeToMinutes(horaInicio)
      : RESERVATION_DURATION_MINUTES;

  const window = buildReservationWindow(fecha, horaInicio, duration);
  const tableIds = candidateTables.map((table) => table._id);
  const overlapping = await findOverlappingReservations({
    tableIds,
    startAt: window.startAt,
    endAt: window.endAt,
  });

  const occupiedIds = new Set(overlapping.map((res) => res.mesa.toString()));
  return candidateTables.filter((table) => !occupiedIds.has(table._id.toString()));
};
