import mongoose from "mongoose";
import { USER_ROLES, USER_ROLE_VALUES } from "../constants/roles.js";

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, trim: true },
    password: { type: String, required: true },
    email: { type: String, required: true, unique: true, trim: true, lowercase: true },
    phone: { type: String, trim: true, default: "" },
    address: { type: String, trim: true, default: "" },
    role: { type: String, enum: USER_ROLE_VALUES, default: USER_ROLES.CLIENT },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
