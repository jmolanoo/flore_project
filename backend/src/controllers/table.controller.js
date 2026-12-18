import * as tableService from "../services/table.service.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const createTable = asyncHandler(async (req, res) => {
  const table = await tableService.createTable(req.body);
  res.status(201).json(table);
});

export const getTables = asyncHandler(async (_req, res) => {
  const tables = await tableService.listTables();
  res.json(tables);
});

export const updateTable = asyncHandler(async (req, res) => {
  const updated = await tableService.updateTable(req.params.id, req.body);
  res.json(updated);
});

export const deleteTable = asyncHandler(async (req, res) => {
  await tableService.deleteTable(req.params.id);
  res.json({ message: "Mesa eliminada correctamente" });
});

export const getAvailableTables = asyncHandler(async (req, res) => {
  const tables = await tableService.findAvailableTables(req.validatedQuery);
  res.json(tables);
});
