import Table from "../models/table.model.js";
import Reservation from "../models/reservation.model.js";

export const createTable = async (req, res) => {
  try {
    const saved = await Table.create(req.body);
    res.status(201).json(saved);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: "El número de mesa ya existe" });
    }
    res.status(500).json({ message: error.message });
  }
};

export const getTables = async (req, res) => {
  try {
    const tables = await Table.find().sort({ number: 1 });
    res.json(tables);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateTable = async (req, res) => {
  try {
    const updated = await Table.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Mesa no encontrada" });
    }

    res.json(updated);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: "El número de mesa ya existe" });
    }
    res.status(500).json({ message: error.message });
  }
};

export const deleteTable = async (req, res) => {
  try {
    const deleted = await Table.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Mesa no encontrada" });
    }

    res.json({ message: "Mesa eliminada correctamente" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAvailableTables = async (req, res) => {
  try {
    const { zona, fecha, horaInicio, horaFin } = req.query;

    if (!zona || !fecha || !horaInicio || !horaFin) {
      return res.status(400).json({
        message: "zona, fecha, horaInicio y horaFin son requeridos"
      });
    }

    const mesasZona = await Table.find({ zone: zona });

    if (mesasZona.length === 0) {
      return res.json([]);
    }

    const idsMesas = mesasZona.map(m => m._id);

    const reservasSolapadas = await Reservation.find({
      mesa: { $in: idsMesas },
      fecha,
      $or: [
        { horaInicio: { $lt: horaFin }, horaFin: { $gt: horaInicio } }
      ]
    });

    const mesasOcupadas = reservasSolapadas.map(r => r.mesa.toString());

    const mesasDisponibles = mesasZona.filter(
      m => !mesasOcupadas.includes(m._id.toString())
    );

    res.json(mesasDisponibles);
    
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
