import Reservation from "../models/reservation.model.js";

const sumar90Minutos = (hora) => {
  const [h, m] = hora.split(':').map(Number);
  const date = new Date();
  date.setHours(h, m, 0, 0);
  date.setMinutes(date.getMinutes() + 90);

  const hh = String(date.getHours()).padStart(2, "0");
  const mm = String(date.getMinutes()).padStart(2, "0");
  return `${hh}:${mm}`;
};

export const createReservation = async (req, res) => {
  try {
    const { cliente, mesa, fecha, horaInicio } = req.body;

    const horaFin = sumar90Minutos(horaInicio);

    const overlapping = await Reservation.findOne({
      mesa,
      fecha,
      $or: [
        { horaInicio: { $lt: horaFin }, horaFin: { $gt: horaInicio } }
      ]
    });

    if (overlapping) {
      return res.status(400).json({
        message: "La mesa ya está reservada en ese horario."
      });
    }

    const saved = await Reservation.create({
      cliente,
      mesa,
      fecha,
      horaInicio,
      horaFin
    });

    res.status(201).json(saved);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getReservations = async (req, res) => {
  try {
    const reservations = await Reservation.find()
      .populate("mesa")
      .sort({ fecha: -1 });

    res.json(reservations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateReservationStatus = async (req, res) => {
  try {
    const { estado } = req.body;

    const updated = await Reservation.findByIdAndUpdate(
      req.params.id,
      { estado },
      { new: true }
    );

    if (!updated)
      return res.status(404).json({ message: "Reserva no encontrada" });

    res.json(updated);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteReservation = async (req, res) => {
  try {
    const deleted = await Reservation.findByIdAndDelete(req.params.id);

    if (!deleted)
      return res.status(404).json({ message: "Reserva no encontrada" });

    res.json({ message: "Reserva cancelada exitosamente" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
