import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema(
  {
    dishId: { type: String, required: true },
    title: { type: String, required: true },
    price: { type: Number, required: true },
    quantity: { type: Number, required: true }
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    customer: {
      name: { type: String, required: true },
      address: { type: String, required: true },
      phone: { type: String, required: true },
      description: { type: String }
    },

    items: {
      type: [orderItemSchema],
      required: true,
      validate: v => v.length > 0
    },

    total: { type: Number, required: true },

    status: {
      type: String,
      enum: [
        "pending",
        "accepted",
        "preparing",
        "delivering",
        "completed",
        "canceled"
      ],
      default: "pending"
    },

    date: { type: Date, required: true }
  },
  { timestamps: true }
);

export default mongoose.model("Order", orderSchema);
