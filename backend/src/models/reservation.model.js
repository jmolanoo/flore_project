import mongoose from "mongoose";
import { RESERVATION_STATUSES } from "../constants/reservationStatus.js";

const reservationSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
    cliente: { type: String, required: true, trim: true },
    phone: { type: String, trim: true },
    email: { type: String, trim: true, lowercase: true },
    guestCount: { type: Number, default: 2, min: 1 },
    mesa: { type: mongoose.Schema.Types.ObjectId, ref: "Table", required: true },
    fecha: { type: Date, required: true },
    horaInicio: { type: String, required: true },
    horaFin: { type: String, required: true },
    startAt: { type: Date, required: true },
    endAt: { type: Date, required: true },
    confirmationCode: { type: String, trim: true },
    estado: {
      type: String,
      enum: RESERVATION_STATUSES,
      default: "pendiente",
    },
  },
  { timestamps: true }
);

reservationSchema.index({ mesa: 1, estado: 1, startAt: 1, endAt: 1 });
reservationSchema.index({ user: 1, createdAt: -1 });
reservationSchema.index({ confirmationCode: 1 }, { unique: true, sparse: true });

export default mongoose.model("Reservation", reservationSchema);
