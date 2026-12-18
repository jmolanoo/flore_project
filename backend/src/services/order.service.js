import mongoose from "mongoose";
import Order from "../models/order.model.js";
import Dish from "../models/dish.model.js";
import Reservation from "../models/reservation.model.js";
import { AppError } from "../errors/AppError.js";
import { ORDER_STATUSES } from "../constants/orderStatus.js";
import { generateShortCode } from "../utils/time.js";
import { buildPaginatedResponse, parsePagination } from "../utils/pagination.js";
import { ADMIN_EVENTS, emitAdminEvent } from "../utils/eventBus.js";

const BUSINESS_OFFSET_MS = -300 * 60 * 1000; // Colombia UTC-5

const getBusinessDayBounds = (daysAgo = 0) => {
  const localNow = new Date(Date.now() + BUSINESS_OFFSET_MS);
  localNow.setUTCDate(localNow.getUTCDate() - daysAgo);
  const year = localNow.getUTCFullYear();
  const month = localNow.getUTCMonth();
  const day = localNow.getUTCDate();

  const startUtc = new Date(Date.UTC(year, month, day, 0, 0, 0, 0) - BUSINESS_OFFSET_MS);
  const endUtc = new Date(startUtc.getTime() + 24 * 60 * 60 * 1000);
  const label = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

  return { startUtc, endUtc, label };
};

export const createOrder = async ({ customer, items, userId = null }) => {
  const rawIdentifiers = items.map((item) => item.dishId);
  const objectIds = rawIdentifiers.filter((id) => mongoose.Types.ObjectId.isValid(id));
  const slugs = rawIdentifiers.map((id) => id.toLowerCase());

  const dishes = await Dish.find({
    $or: [
      ...(objectIds.length > 0 ? [{ _id: { $in: objectIds } }] : []),
      { slug: { $in: slugs } },
    ],
  });

  const dishLookup = new Map();
  for (const dish of dishes) {
    dishLookup.set(String(dish._id), dish);
    dishLookup.set(dish.slug.toLowerCase(), dish);
  }

  const verifiedItems = items.map((item) => {
    const matchedDish =
      dishLookup.get(item.dishId) || dishLookup.get(item.dishId.toLowerCase());

    if (!matchedDish) {
      throw new AppError(`El plato "${item.title || item.dishId}" no existe en el menú`, 400);
    }

    if (!matchedDish.available) {
      throw new AppError(`El plato "${matchedDish.title_es}" no está disponible en este momento`, 400);
    }

    return {
      dishId: matchedDish.slug,
      title: matchedDish.title_es,
      price: matchedDish.price,
      quantity: item.quantity,
      image: matchedDish.image || "",
    };
  });

  const computedTotal = Number(
    verifiedItems
      .reduce((sum, item) => sum + item.price * item.quantity, 0)
      .toFixed(2)
  );

  const created = await Order.create({
    user: userId || null,
    orderNumber: generateShortCode("FLR"),
    customer,
    items: verifiedItems,
    total: computedTotal,
    date: new Date(),
  });

  emitAdminEvent(ADMIN_EVENTS.ORDER_CREATED, {
    id: created._id,
    orderNumber: created.orderNumber,
    customerName: created.customer.name,
    total: created.total,
  });

  return created;
};

export const listOrders = async (query = {}) => {
  const filter = {};

  if (query.status && query.status !== "all") {
    if (!ORDER_STATUSES.includes(query.status)) {
      throw new AppError(`Estado inválido — usa: ${ORDER_STATUSES.join(", ")}`, 400);
    }
    filter.status = query.status;
  }

  if (query.search && query.search.trim()) {
    const regex = new RegExp(query.search.trim(), "i");
    filter.$or = [
      { orderNumber: regex },
      { "customer.name": regex },
      { "customer.phone": regex },
      { "customer.address": regex },
    ];
  }

  const { page, limit, skip, isPaginated } = parsePagination(query);
  if (!isPaginated) {
    return Order.find(filter).sort({ createdAt: -1 });
  }

  const [items, total] = await Promise.all([
    Order.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
    Order.countDocuments(filter),
  ]);

  return buildPaginatedResponse(items, total, page, limit);
};

export const listOrdersByUser = async (userId) => {
  return Order.find({ user: userId }).sort({ createdAt: -1 });
};

export const listOrdersByStatus = async (status) => {
  if (!ORDER_STATUSES.includes(status)) {
    throw new AppError(`Estado inválido — usa: ${ORDER_STATUSES.join(", ")}`, 400);
  }

  return Order.find({ status }).sort({ createdAt: -1 });
};

export const updateOrderStatus = async (id, status) => {
  const order = await Order.findByIdAndUpdate(
    id,
    { status },
    { new: true, runValidators: true }
  );

  if (!order) {
    throw new AppError("Orden no encontrada", 404);
  }

  emitAdminEvent(ADMIN_EVENTS.ORDER_UPDATED, {
    id: order._id,
    orderNumber: order.orderNumber,
    status: order.status,
  });

  return order;
};

export const getOrderStatistics = async () => {
  const todayBounds = getBusinessDayBounds(0);
  const sevenDaysStart = getBusinessDayBounds(6).startUtc;

  const [
    statusCountsRaw,
    revenueSummaryRaw,
    todayRevenueRaw,
    sevenDaysTrendRaw,
    topDishesRaw,
    todayReservations,
  ] = await Promise.all([
    Order.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]),
    Order.aggregate([
      { $match: { status: { $ne: "canceled" } } },
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: "$total" },
          orderCount: { $sum: 1 },
          completedRevenue: {
            $sum: { $cond: [{ $eq: ["$status", "completed"] }, "$total", 0] },
          },
        },
      },
    ]),
    Order.aggregate([
      {
        $match: {
          status: { $ne: "canceled" },
          createdAt: { $gte: todayBounds.startUtc, $lt: todayBounds.endUtc },
        },
      },
      { $group: { _id: null, revenue: { $sum: "$total" } } },
    ]),
    Order.aggregate([
      {
        $match: {
          status: { $ne: "canceled" },
          createdAt: { $gte: sevenDaysStart, $lt: todayBounds.endUtc },
        },
      },
      {
        $group: {
          _id: {
            $dateToString: {
              format: "%Y-%m-%d",
              date: "$createdAt",
              timezone: "-05:00",
            },
          },
          orders: { $sum: 1 },
          revenue: { $sum: "$total" },
        },
      },
    ]),
    Order.aggregate([
      { $match: { status: { $ne: "canceled" } } },
      { $unwind: "$items" },
      {
        $group: {
          _id: "$items.dishId",
          title: { $first: "$items.title" },
          quantity: { $sum: "$items.quantity" },
          revenue: { $sum: { $multiply: ["$items.price", "$items.quantity"] } },
        },
      },
      { $sort: { quantity: -1 } },
      { $limit: 5 },
    ]),
    Reservation.countDocuments({
      estado: { $in: ["pendiente", "confirmada"] },
      startAt: { $gte: todayBounds.startUtc, $lt: todayBounds.endUtc },
    }),
  ]);

  const counts = ORDER_STATUSES.reduce((acc, status) => {
    acc[status] = 0;
    return acc;
  }, {});

  let totalOrders = 0;
  for (const item of statusCountsRaw) {
    if (Object.hasOwn(counts, item._id)) {
      counts[item._id] = item.count;
      totalOrders += item.count;
    }
  }

  const summary = revenueSummaryRaw[0] || {
    totalRevenue: 0,
    orderCount: 0,
    completedRevenue: 0,
  };

  const trendMap = new Map(sevenDaysTrendRaw.map((row) => [row._id, row]));
  const dailyTrend = [];
  let last7DaysRevenue = 0;

  for (let daysAgo = 6; daysAgo >= 0; daysAgo -= 1) {
    const { label } = getBusinessDayBounds(daysAgo);
    const row = trendMap.get(label);
    const dayRevenue = row ? Number(row.revenue.toFixed(2)) : 0;
    last7DaysRevenue += dayRevenue;
    dailyTrend.push({
      date: label,
      orders: row ? row.orders : 0,
      revenue: dayRevenue,
    });
  }

  return {
    ...counts,
    counts: { ...counts, total: totalOrders },
    revenue: {
      today: Number((todayRevenueRaw[0]?.revenue || 0).toFixed(2)),
      last7Days: Number(last7DaysRevenue.toFixed(2)),
      totalCompleted: Number((summary.completedRevenue || 0).toFixed(2)),
      averageTicket:
        summary.orderCount > 0
          ? Number((summary.totalRevenue / summary.orderCount).toFixed(2))
          : 0,
    },
    dailyTrend,
    topDishes: topDishesRaw.map((dish) => ({
      dishId: dish._id,
      title: dish.title,
      quantity: dish.quantity,
      revenue: Number(dish.revenue.toFixed(2)),
    })),
    todayReservations,
  };
};
