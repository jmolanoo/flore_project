import mongoose from "mongoose";

const dishSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    title_es: { type: String, required: true, trim: true },
    title_en: { type: String, required: true, trim: true },
    description_es: { type: String, required: true, trim: true },
    description_en: { type: String, required: true, trim: true },
    label_es: { type: String, trim: true, default: "" },
    label_en: { type: String, trim: true, default: "" },
    category: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    image: { type: String, required: true, trim: true },
    available: { type: Boolean, default: true },
    featured: { type: Boolean, default: false },
    tags: { type: [String], default: [] },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

dishSchema.index({ category: 1, sortOrder: 1 });
dishSchema.index({ available: 1, featured: 1 });

export default mongoose.model("Dish", dishSchema);
