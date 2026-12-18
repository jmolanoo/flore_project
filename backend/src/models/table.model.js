import mongoose from "mongoose";
import { TABLE_ZONES } from "../constants/tableZones.js";

const tableSchema = new mongoose.Schema(
  {
    number: { type: Number, required: true, unique: true },
    capacity: { type: Number, required: true },
    zone: { type: String, enum: TABLE_ZONES, required: true },
  },
  { timestamps: true }
);

export default mongoose.model("Table", tableSchema);
