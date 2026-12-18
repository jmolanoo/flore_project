import request from "supertest";
import { describe, expect, it } from "vitest";
import bcrypt from "bcrypt";
import app from "../src/app.js";
import Dish from "../src/models/dish.model.js";
import User from "../src/models/user.model.js";

describe("Orders & Server-Side Pricing integration", () => {
  it("ignores client-tampered prices, stores item image, validates WhatsApp/address, and computes analytics", async () => {
    await Dish.create([
      {
        slug: "bowl_acai",
        title_es: "Bowl de Açaí",
        title_en: "Açaí Bowl",
        description_es: "Frutas frescas",
        description_en: "Fresh fruits",
        category: "Fresh Start",
        price: 22000,
        image: "https://example.com/acai.jpg",
        available: true,
      },
      {
        slug: "agotado_dish",
        title_es: "Plato Agotado",
        title_en: "Sold Out",
        description_es: "No disponible",
        description_en: "Unavailable",
        category: "Fresh Start",
        price: 15000,
        image: "https://example.com/soldout.jpg",
        available: false,
      },
    ]);

    const clientAgent = request.agent(app);
    await clientAgent.post("/api/auth/register").send({
      username: "Laura",
      email: "laura@flore.com",
      password: "password123",
    });

    const invalidWhatsapp = await clientAgent.post("/api/orders").send({
      customer: { name: "Laura", address: "Calle 5 # 10-20", phone: "12345" },
      items: [{ dishId: "bowl_acai", quantity: 1 }],
    });
    expect(invalidWhatsapp.status).toBe(400);

    const invalidAddress = await clientAgent.post("/api/orders").send({
      customer: { name: "Laura", address: "Cll", phone: "3001112233" },
      items: [{ dishId: "bowl_acai", quantity: 1 }],
    });
    expect(invalidAddress.status).toBe(400);

    const unavailableRes = await clientAgent.post("/api/orders").send({
      customer: { name: "Laura", address: "Calle 5 # 10-20", phone: "3001112233" },
      items: [{ dishId: "agotado_dish", quantity: 1 }],
    });
    expect(unavailableRes.status).toBe(400);

    const orderRes = await clientAgent.post("/api/orders").send({
      customer: { name: "Laura", address: "Calle 5 # 10-20", phone: "3001112233" },
      items: [{ dishId: "bowl_acai", title: "Fake", price: 1, quantity: 3 }],
      total: 3,
    });

    expect(orderRes.status).toBe(201);
    expect(orderRes.body.order.total).toBe(66000);
    expect(orderRes.body.order.items[0].price).toBe(22000);
    expect(orderRes.body.order.items[0].image).toBe("https://example.com/acai.jpg");
    expect(orderRes.body.order.orderNumber).toMatch(/^FLR-/);

    const mineRes = await clientAgent.get("/api/orders/mine");
    expect(mineRes.status).toBe(200);
    expect(mineRes.body).toHaveLength(1);

    const passwordHash = await bcrypt.hash("admin123", 10);
    await User.create({
      username: "Admin",
      email: "admin@flore.com",
      password: passwordHash,
      role: "employee",
    });

    const adminAgent = request.agent(app);
    await adminAgent
      .post("/api/auth/login")
      .send({ email: "admin@flore.com", password: "admin123" });

    const pagedRes = await adminAgent.get("/api/orders?page=1&limit=5&status=pending");
    expect(pagedRes.status).toBe(200);
    expect(pagedRes.body.items).toHaveLength(1);
    expect(pagedRes.body.pagination.total).toBe(1);

    const statusRes = await adminAgent
      .patch(`/api/orders/${orderRes.body.order._id}/status`)
      .send({ status: "completed" });
    expect(statusRes.status).toBe(200);
    expect(statusRes.body.status).toBe("completed");

    const statsRes = await adminAgent.get("/api/orders/stats");
    expect(statsRes.status).toBe(200);
    expect(statsRes.body.counts.completed).toBe(1);
    expect(statsRes.body.revenue.today).toBe(66000);
    expect(statsRes.body.topDishes[0].dishId).toBe("bowl_acai");
  });
});
