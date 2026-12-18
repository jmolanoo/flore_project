import request from "supertest";
import { describe, expect, it } from "vitest";
import bcrypt from "bcrypt";
import app from "../src/app.js";
import Table from "../src/models/table.model.js";
import User from "../src/models/user.model.js";

const getFutureDateIso = (daysAhead = 2) => {
  const date = new Date();
  date.setUTCDate(date.getUTCDate() + daysAhead);
  return `${date.toISOString().split("T")[0]}T00:00:00.000Z`;
};

describe("Reservations & Table Availability integration", () => {
  it("validates dates/hours, prevents double booking, protects active tables, and allows client cancel", async () => {
    const tableSmall = await Table.create({ number: 1, capacity: 2, zone: "principal" });
    const tableLarge = await Table.create({ number: 2, capacity: 6, zone: "terraza" });
    const futureDate = getFutureDateIso(2);

    const pastRes = await request(app).post("/api/reservations").send({
      cliente: "Juan",
      mesa: String(tableLarge._id),
      fecha: "2020-01-01T00:00:00.000Z",
      horaInicio: "10:00",
      guestCount: 2,
    });
    expect(pastRes.status).toBe(400);

    const afterHoursRes = await request(app).post("/api/reservations").send({
      cliente: "Juan",
      mesa: String(tableLarge._id),
      fecha: futureDate,
      horaInicio: "21:30",
      guestCount: 2,
    });
    expect(afterHoursRes.status).toBe(400);

    const overCapacityRes = await request(app).post("/api/reservations").send({
      cliente: "Juan",
      mesa: String(tableSmall._id),
      fecha: futureDate,
      horaInicio: "10:00",
      guestCount: 4,
    });
    expect(overCapacityRes.status).toBe(400);

    const clientAgent = request.agent(app);
    await clientAgent.post("/api/auth/register").send({
      username: "Sofia",
      email: "sofia@flore.com",
      password: "password123",
    });

    const bookingRes = await clientAgent.post("/api/reservations").send({
      cliente: "Sofia",
      mesa: String(tableLarge._id),
      fecha: futureDate,
      horaInicio: "10:00",
      guestCount: 4,
    });
    expect(bookingRes.status).toBe(201);
    expect(bookingRes.body.confirmationCode).toMatch(/^RSV-/);

    const overlapRes = await request(app).post("/api/reservations").send({
      cliente: "Otro",
      mesa: String(tableLarge._id),
      fecha: futureDate,
      horaInicio: "10:30",
      guestCount: 4,
    });
    expect(overlapRes.status).toBe(400);

    const availRes = await request(app).get(
      `/api/tables/available?fecha=${futureDate}&horaInicio=10:00&guestCount=4`
    );
    expect(availRes.status).toBe(200);
    expect(availRes.body).toHaveLength(0);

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

    const delActiveTable = await adminAgent.delete(`/api/tables/${tableLarge._id}`);
    expect(delActiveTable.status).toBe(409);

    const cancelRes = await clientAgent.patch(
      `/api/reservations/${bookingRes.body._id}/cancel`
    );
    expect(cancelRes.status).toBe(200);
    expect(cancelRes.body.estado).toBe("cancelada");

    const availAfterCancel = await request(app).get(
      `/api/tables/available?fecha=${futureDate}&horaInicio=10:00&guestCount=4`
    );
    expect(availAfterCancel.status).toBe(200);
    expect(availAfterCancel.body).toHaveLength(1);
  });
});
