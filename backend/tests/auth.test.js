import request from "supertest";
import { describe, expect, it } from "vitest";
import bcrypt from "bcrypt";
import app from "../src/app.js";
import User from "../src/models/user.model.js";

describe("Auth & RBAC integration", () => {
  it("registers a new client user with phone & address, ignores forged role, and updates profile", async () => {
    const agent = request.agent(app);

    const res = await agent
      .post("/api/auth/register")
      .send({
        username: "Camila",
        email: "camila@flore.com",
        password: "password123",
        phone: "3001234567",
        address: "Calle 10 # 15-20",
        role: "employee",
      });

    expect(res.status).toBe(201);
    expect(res.body.role).toBe("client");
    expect(res.body.phone).toBe("3001234567");
    expect(res.body.address).toBe("Calle 10 # 15-20");
    expect(res.headers["set-cookie"]?.[0]).toContain("HttpOnly");

    const updateRes = await agent.put("/api/auth/profile").send({
      username: "Camila Gomez",
      phone: "3119998877",
      address: "Carrera 5 # 22-40",
    });

    expect(updateRes.status).toBe(200);
    expect(updateRes.body.username).toBe("Camila Gomez");
    expect(updateRes.body.phone).toBe("3119998877");
    expect(updateRes.body.address).toBe("Carrera 5 # 22-40");
  });

  it("rejects weak password or invalid WhatsApp number on registration", async () => {
    const weakPwd = await request(app).post("/api/auth/register").send({
      username: "Camila",
      email: "weak@flore.com",
      password: "onlyletters",
    });
    expect(weakPwd.status).toBe(400);

    const badPhone = await request(app).post("/api/auth/register").send({
      username: "Camila",
      email: "badphone@flore.com",
      password: "password123",
      phone: "123",
    });
    expect(badPhone.status).toBe(400);
  });

  it("rejects duplicate email registration", async () => {
    await request(app).post("/api/auth/register").send({
      username: "Camila",
      email: "camila@flore.com",
      password: "password123",
    });

    const dup = await request(app).post("/api/auth/register").send({
      username: "Otra",
      email: "camila@flore.com",
      password: "password123",
    });

    expect(dup.status).toBe(400);
  });

  it("logs in, verifies session, blocks client from admin routes, and logs out", async () => {
    const agent = request.agent(app);

    await agent.post("/api/auth/register").send({
      username: "Cliente",
      email: "cliente@flore.com",
      password: "password123",
    });

    const verifyRes = await agent.get("/api/auth/verify");
    expect(verifyRes.status).toBe(200);
    expect(verifyRes.body.email).toBe("cliente@flore.com");

    const forbidden = await agent.get("/api/users");
    expect(forbidden.status).toBe(403);

    await agent.post("/api/auth/logout");
    const afterLogout = await agent.get("/api/auth/verify");
    expect(afterLogout.status).toBe(401);
  });

  it("grants employee access to admin endpoints", async () => {
    const passwordHash = await bcrypt.hash("admin123", 10);
    await User.create({
      username: "Admin",
      email: "admin@flore.com",
      password: passwordHash,
      role: "employee",
    });

    const agent = request.agent(app);
    const loginRes = await agent
      .post("/api/auth/login")
      .send({ email: "admin@flore.com", password: "admin123" });
    expect(loginRes.status).toBe(200);

    const usersRes = await agent.get("/api/users");
    expect(usersRes.status).toBe(200);
    expect(usersRes.body).toHaveLength(1);
  });
});
