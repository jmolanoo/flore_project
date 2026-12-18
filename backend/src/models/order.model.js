import mongoose from "mongoose";
import { ORDER_STATUSES } from "../constants/orderStatus.js";

const orderItemSchema = new mongoose.Schema(
  {
    dishId: { type: String, required: true },
    title: { type: String, required: true },
    price: { type: Number, required: true },
    quantity: { type: Number, required: true },
    image: { type: String, trim: true, default: "" },
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
    orderNumber: { type: String, trim: true },
    customer: {
      name: { type: String, required: true, trim: true },
      address: { type: String, required: true, trim: true },
      phone: { type: String, required: true, trim: true },
      description: { type: String, trim: true },
    },
    items: {
      type: [orderItemSchema],
      required: true,
      validate: (items) => items.length > 0,
    },
    total: { type: Number, required: true },
    status: {
      type: String,
      enum: ORDER_STATUSES,
      default: "pending",
    },
    date: { type: Date, required: true },
  },
  { timestamps: true }
);

orderSchema.index({ status: 1, createdAt: -1 });
orderSchema.index({ user: 1, createdAt: -1 });
orderSchema.index({ orderNumber: 1 }, { unique: true, sparse: true });

export default mongoose.model("Order", orderSchema);
