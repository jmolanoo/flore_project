import * as dishService from "../services/dish.service.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getDishes = asyncHandler(async (req, res) => {
  const includeUnavailable = req.query.includeUnavailable === "true";
  const dishes = await dishService.listDishes({
    category: req.query.category,
    search: req.query.search,
    includeUnavailable,
  });
  res.json(dishes);
});

export const createDish = asyncHandler(async (req, res) => {
  const dish = await dishService.createDish(req.body);
  res.status(201).json(dish);
});

export const updateDish = asyncHandler(async (req, res) => {
  const updated = await dishService.updateDish(req.params.id, req.body);
  res.json(updated);
});

export const updateDishAvailability = asyncHandler(async (req, res) => {
  const updated = await dishService.updateDishAvailability(
    req.params.id,
    req.body.available
  );
  res.json(updated);
});

export const deleteDish = asyncHandler(async (req, res) => {
  await dishService.deleteDish(req.params.id);
  res.json({ message: "Plato eliminado correctamente" });
});
