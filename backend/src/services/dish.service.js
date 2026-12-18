import Dish from "../models/dish.model.js";
import { AppError } from "../errors/AppError.js";

const buildSlug = (text) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");

export const listDishes = async ({
  category,
  search,
  includeUnavailable = false,
} = {}) => {
  const filter = {};

  if (!includeUnavailable) {
    filter.available = true;
  }

  if (category && category !== "all") {
    filter.category = category;
  }

  if (search && search.trim()) {
    const regex = new RegExp(search.trim(), "i");
    filter.$or = [
      { title_es: regex },
      { title_en: regex },
      { description_es: regex },
      { description_en: regex },
      { category: regex },
    ];
  }

  return Dish.find(filter).sort({ sortOrder: 1, category: 1, title_es: 1 });
};

export const createDish = async (data) => {
  const slug = (data.slug || buildSlug(data.title_es)).toLowerCase();
  try {
    return await Dish.create({ ...data, slug });
  } catch (error) {
    if (error.code === 11000) {
      throw new AppError("Ya existe un plato con ese identificador", 409);
    }
    throw error;
  }
};

export const updateDish = async (id, data) => {
  try {
    const updated = await Dish.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    });
    if (!updated) {
      throw new AppError("Plato no encontrado", 404);
    }
    return updated;
  } catch (error) {
    if (error.code === 11000) {
      throw new AppError("Ya existe un plato con ese identificador", 409);
    }
    throw error;
  }
};

export const updateDishAvailability = async (id, available) => {
  const updated = await Dish.findByIdAndUpdate(
    id,
    { available },
    { new: true, runValidators: true }
  );
  if (!updated) {
    throw new AppError("Plato no encontrado", 404);
  }
  return updated;
};

export const deleteDish = async (id) => {
  const deleted = await Dish.findByIdAndDelete(id);
  if (!deleted) {
    throw new AppError("Plato no encontrado", 404);
  }
};
