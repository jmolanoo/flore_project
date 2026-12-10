import Order from "../models/order.model.js";
import { orderSchema } from "../schemas/order.schema.js";

export const createOrder = async (req, res) => {
  try {
    const validated = orderSchema.parse(req.body);

    const newOrder = new Order({
      ...validated,
      date: new Date()
    });

    await newOrder.save();

    res.status(201).json({
      message: "Orden creada correctamente",
      order: newOrder
    });
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};

export const getOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ date: 1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: "Error obteniendo las órdenes" });
  }
};

export const getOrdersByStatus = async (req, res) => {
  try {
    const { status } = req.params;

    const validStatuses = [
      "pending",
      "accepted",
      "preparing",
      "delivering",
      "completed",
      "canceled"
    ];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        error: "Estado inválido — usa: pending, accepted, preparing, delivering, completed o canceled"
      });
    }

    const orders = await Order.find({ status }).sort({ date: 1 }); // ← orden correcto

    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: "Error obteniendo las órdenes por estado" });
  }
};

export const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const validStatuses = [
      "pending",
      "accepted",
      "preparing",
      "delivering",
      "completed",
      "canceled",
    ];

    if (!validStatuses.includes(status))
      return res.status(400).json({ error: "Estado inválido" });

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!order) return res.status(404).json({ error: "Orden no encontrada" });

    res.json(order);
  } catch (err) {
    res.status(400).json({ error: "ID inválido" });
  }
};


export const getOrderStatistics = async (req, res) => {
  try {
    const stats = await Order.aggregate([
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 }
        }
      }
    ]);

    const formattedStats = {
      pending: 0,
      preparing: 0,
      completed: 0,
      accepted: 0,
      delivering: 0,
      canceled: 0
    };

    stats.forEach(item => {
      formattedStats[item._id] = item.count;
    });

    res.json(formattedStats);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error obteniendo estadísticas" });
  }
};
