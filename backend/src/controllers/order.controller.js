import * as orderService from "../services/order.service.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const createOrder = asyncHandler(async (req, res) => {
  const order = await orderService.createOrder({
    ...req.body,
    userId: req.user?.id || null,
  });
  res.status(201).json({
    message: "Orden creada correctamente",
    order,
  });
});

export const getOrders = asyncHandler(async (req, res) => {
  const result = await orderService.listOrders(req.query);
  res.json(result);
});

export const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await orderService.listOrdersByUser(req.user.id);
  res.json(orders);
});

export const getOrdersByStatus = asyncHandler(async (req, res) => {
  const orders = await orderService.listOrdersByStatus(req.params.status);
  res.json(orders);
});

export const updateOrderStatus = asyncHandler(async (req, res) => {
  const order = await orderService.updateOrderStatus(req.params.id, req.body.status);
  res.json(order);
});

export const getOrderStatistics = asyncHandler(async (_req, res) => {
  const stats = await orderService.getOrderStatistics();
  res.json(stats);
});
