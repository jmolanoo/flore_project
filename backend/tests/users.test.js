import request from "supertest";
import { describe, expect, it } from "vitest";
import bcrypt from "bcrypt";
import app from "../src/app.js";
import User from "../src/models/user.model.js";

describe("Users admin anti-lockout integration", () => {
  it("prevents deleting self or demoting the last employee admin", async () => {
    const passwordHash = await bcrypt.hash("admin123", 10);
    const admin = await User.create({
      username: "Admin",
      email: "admin@flore.com",
      password: passwordHash,
      role: "employee",
    });

    const agent = request.agent(app);
    await agent
      .post("/api/auth/login")
      .send({ email: "admin@flore.com", password: "admin123" });

    const selfDel = await agent.delete(`/api/users/${admin._id}`);
    expect(selfDel.status).toBe(400);

    const selfDemote = await agent
      .put(`/api/users/${admin._id}`)
      .send({ role: "client" });
    expect(selfDemote.status).toBe(400);
  });
});
