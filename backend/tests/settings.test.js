import request from "supertest";
import { describe, expect, it } from "vitest";
import bcrypt from "bcrypt";
import app from "../src/app.js";
import User from "../src/models/user.model.js";

describe("Settings & WhatsApp Template integration", () => {
  it("restricts WhatsApp template endpoints to employees and persists custom templates", async () => {
    const unauth = await request(app).get("/api/settings/whatsapp-template");
    expect(unauth.status).toBe(401);

    const clientAgent = request.agent(app);
    await clientAgent.post("/api/auth/register").send({
      username: "Cliente Test",
      email: "client_settings@flore.com",
      password: "password123",
    });

    const forbidden = await clientAgent.get("/api/settings/whatsapp-template");
    expect(forbidden.status).toBe(403);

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

    const defaultRes = await adminAgent.get("/api/settings/whatsapp-template");
    expect(defaultRes.status).toBe(200);
    expect(defaultRes.body.template).toContain("{{nombre}}");
    expect(defaultRes.body.variables.length).toBeGreaterThanOrEqual(5);

    const tooShort = await adminAgent
      .put("/api/settings/whatsapp-template")
      .send({ template: "Hola" });
    expect(tooShort.status).toBe(400);

    const custom = "¡Feliz Navidad {{nombre}}! Tu pedido {{pedido}} ({{detalle}}) suma {{total}} hacia {{direccion}}.";
    const saveRes = await adminAgent
      .put("/api/settings/whatsapp-template")
      .send({ template: custom });
    expect(saveRes.status).toBe(200);
    expect(saveRes.body.template).toBe(custom);

    const persisted = await adminAgent.get("/api/settings/whatsapp-template");
    expect(persisted.status).toBe(200);
    expect(persisted.body.template).toBe(custom);
  });
});
