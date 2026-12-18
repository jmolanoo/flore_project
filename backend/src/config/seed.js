import bcrypt from "bcrypt";
import User from "../models/user.model.js";
import Table from "../models/table.model.js";
import Dish from "../models/dish.model.js";
import Order from "../models/order.model.js";
import Reservation from "../models/reservation.model.js";
import Setting from "../models/setting.model.js";
import { env } from "./env.js";
import { DEFAULT_MENU_DISHES } from "./defaultMenu.js";
import { USER_ROLES } from "../constants/roles.js";
import {
  DEFAULT_WHATSAPP_ORDER_TEMPLATE,
  WHATSAPP_TEMPLATE_KEY,
} from "../constants/whatsappTemplate.js";
import { RESERVATION_DURATION_MINUTES } from "../constants/reservationStatus.js";
import { buildReservationWindow } from "../utils/time.js";
import { logger } from "../utils/logger.js";

const DEFAULT_TABLES = [
  { number: 1, capacity: 2, zone: "principal" },
  { number: 2, capacity: 4, zone: "principal" },
  { number: 3, capacity: 4, zone: "terraza" },
  { number: 4, capacity: 6, zone: "terraza" },
  { number: 5, capacity: 6, zone: "vip" },
  { number: 6, capacity: 8, zone: "vip" },
];

const DEMO_CLIENTS = [
  {
    username: "Camila Restrepo",
    email: "camila@ejemplo.com",
    phone: "3004567890",
    address: "Calle 18 # 5-42, Neiva",
  },
  {
    username: "Mateo Vargas",
    email: "mateo@ejemplo.com",
    phone: "3112345678",
    address: "Carrera 12 # 21-15, Neiva",
  },
  {
    username: "Sofía Medina",
    email: "sofia@ejemplo.com",
    phone: "3158765432",
    address: "Avenida La Toma # 9-80, Neiva",
  },
  {
    username: "Daniel Perdomo",
    email: "daniel@ejemplo.com",
    phone: "3209876543",
    address: "Calle 8 # 34-19, Los Rosales",
  },
  {
    username: "Valentina Rojas",
    email: "valentina@ejemplo.com",
    phone: "3183456789",
    address: "Carrera 25 # 14-60, Altico",
  },
];

const businessDateOffset = (daysDelta = 0) => {
  const colombiaNow = new Date(Date.now() - 300 * 60 * 1000);
  colombiaNow.setUTCDate(colombiaNow.getUTCDate() + daysDelta);
  const datePart = colombiaNow.toISOString().split("T")[0];
  return `${datePart}T00:00:00.000Z`;
};

const daysAgoDate = (daysAgo, hourUtc = 16) => {
  const date = new Date();
  date.setUTCDate(date.getUTCDate() - daysAgo);
  date.setUTCHours(hourUtc, 15, 0, 0);
  return date;
};

/**
 * Seeds initial admin, tables, menu dishes, WhatsApp template, and realistic demo data.
 */
export const seedDatabase = async () => {
  const employeeExists = await User.exists({ role: USER_ROLES.EMPLOYEE });
  if (!employeeExists) {
    const hashedPassword = await bcrypt.hash(env.seedAdminPassword, 10);
    await User.create({
      username: "Admin Floré",
      email: env.seedAdminEmail.toLowerCase(),
      password: hashedPassword,
      phone: "3000000000",
      address: "Centro Comercial Santa Lucía Plaza, Neiva",
      role: USER_ROLES.EMPLOYEE,
    });
    logger.info({ email: env.seedAdminEmail }, "Seeded default admin user");
  }

  if ((await Table.countDocuments()) === 0) {
    await Table.insertMany(DEFAULT_TABLES);
    logger.info({ count: DEFAULT_TABLES.length }, "Seeded default tables");
  }

  if ((await Dish.countDocuments()) === 0) {
    await Dish.insertMany(DEFAULT_MENU_DISHES);
    logger.info({ count: DEFAULT_MENU_DISHES.length }, "Seeded default dishes");
  }

  if (!(await Setting.exists({ key: WHATSAPP_TEMPLATE_KEY }))) {
    await Setting.create({
      key: WHATSAPP_TEMPLATE_KEY,
      value: DEFAULT_WHATSAPP_ORDER_TEMPLATE,
    });
    logger.info("Seeded default WhatsApp template setting");
  }

  let clients = await User.find({ role: USER_ROLES.CLIENT }).sort({ createdAt: 1 });
  if (clients.length === 0) {
    const clientPasswordHash = await bcrypt.hash("cliente123", 10);
    clients = await User.insertMany(
      DEMO_CLIENTS.map((client) => ({
        ...client,
        password: clientPasswordHash,
        role: USER_ROLES.CLIENT,
      }))
    );
    logger.info({ count: clients.length }, "Seeded demo client users");
  }

  if ((await Order.countDocuments()) === 0 || !(await Setting.exists({ key: "demo_orders_seeded" }))) {
    const dishes = await Dish.find().sort({ sortOrder: 1 });
    const dishBySlug = new Map(dishes.map((dish) => [dish.slug, dish]));
    const pickItem = (slug, quantity) => {
      const dish = dishBySlug.get(slug) || dishes[0];
      return {
        dishId: dish.slug,
        title: dish.title_es,
        price: dish.price,
        quantity,
        image: dish.image || "",
      };
    };

    const orderDefinitions = [
      {
        orderNumber: "FLR-1001",
        clientIdx: 0,
        status: "pending",
        daysAgo: 0,
        hour: 14,
        description: "Pago por Nequi, por favor incluir servilletas.",
        items: [pickItem("bowl_acai", 2), pickItem("soda_lychee", 2)],
      },
      {
        orderNumber: "FLR-1002",
        clientIdx: 1,
        status: "preparing",
        daysAgo: 0,
        hour: 15,
        description: "Sin granola en el parfait, gracias.",
        items: [pickItem("calentado_flore", 1), pickItem("parfait_berries", 1), pickItem("soda_maracuya", 1)],
      },
      {
        orderNumber: "FLR-1003",
        clientIdx: 2,
        status: "accepted",
        daysAgo: 0,
        hour: 16,
        description: "Portería conjunto Los Rosales, apto 402.",
        items: [pickItem("desayuno_clasico", 2), pickItem("tostadas_francesas", 1)],
      },
      {
        orderNumber: "FLR-1004",
        clientIdx: 3,
        status: "delivering",
        daysAgo: 1,
        hour: 15,
        description: "Pago en efectivo con billete de 50 mil.",
        items: [pickItem("pancakes_floretto", 2), pickItem("soda_frutos_rojos", 2)],
      },
      {
        orderNumber: "FLR-1005",
        clientIdx: 4,
        status: "completed",
        daysAgo: 1,
        hour: 17,
        description: "",
        items: [pickItem("waffle_colombiano", 1), pickItem("omelette_trufado", 1)],
      },
      {
        orderNumber: "FLR-1006",
        clientIdx: 0,
        status: "completed",
        daysAgo: 2,
        hour: 15,
        description: "Dejar en recepción.",
        items: [pickItem("bowl_acai", 1), pickItem("hash_brown_veggie", 2)],
      },
      {
        orderNumber: "FLR-1007",
        clientIdx: 1,
        status: "completed",
        daysAgo: 3,
        hour: 14,
        description: "",
        items: [pickItem("calentado_flore", 2), pickItem("soda_lychee", 1)],
      },
      {
        orderNumber: "FLR-1008",
        clientIdx: 2,
        status: "completed",
        daysAgo: 4,
        hour: 16,
        description: "Pago con Daviplata.",
        items: [pickItem("waffles_de_pandebono", 2), pickItem("bowl_primavera", 1)],
      },
      {
        orderNumber: "FLR-1009",
        clientIdx: 3,
        status: "completed",
        daysAgo: 5,
        hour: 15,
        description: "",
        items: [pickItem("sandwich_de_huevo", 2), pickItem("parfait_manzanas_chai", 2)],
      },
      {
        orderNumber: "FLR-1010",
        clientIdx: 4,
        status: "canceled",
        daysAgo: 5,
        hour: 18,
        description: "Cliente reprogramó para mañana.",
        items: [pickItem("bowl_frutal", 1)],
      },
    ];

    const orderDocs = orderDefinitions.map((def) => {
      const client = clients[def.clientIdx % clients.length];
      const total = def.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
      const timestamp = daysAgoDate(def.daysAgo, def.hour);

      return {
        user: client._id,
        orderNumber: def.orderNumber,
        customer: {
          name: client.username,
          address: client.address || "Calle 10 # 5-20, Neiva",
          phone: client.phone || "3004567890",
          description: def.description,
        },
        items: def.items,
        total,
        status: def.status,
        date: timestamp,
        createdAt: timestamp,
        updatedAt: timestamp,
      };
    });

    await Order.collection.insertMany(orderDocs);
    await Setting.updateOne(
      { key: "demo_orders_seeded" },
      { $set: { value: true } },
      { upsert: true }
    );
    logger.info({ count: orderDocs.length }, "Seeded demo orders");
  }

  if ((await Reservation.countDocuments()) === 0) {
    const tables = await Table.find().sort({ number: 1 });
    if (tables.length > 0 && clients.length > 0) {
      const reservationDefs = [
        { code: "RSV-DEMO01", clientIdx: 0, tableIdx: 1, daysOffset: 0, horaInicio: "09:00", guestCount: 3, estado: "confirmada" },
        { code: "RSV-DEMO02", clientIdx: 1, tableIdx: 2, daysOffset: 0, horaInicio: "11:30", guestCount: 4, estado: "pendiente" },
        { code: "RSV-DEMO03", clientIdx: 2, tableIdx: 4, daysOffset: 0, horaInicio: "16:00", guestCount: 5, estado: "confirmada" },
        { code: "RSV-DEMO04", clientIdx: 3, tableIdx: 0, daysOffset: 1, horaInicio: "10:00", guestCount: 2, estado: "pendiente" },
        { code: "RSV-DEMO05", clientIdx: 4, tableIdx: 3, daysOffset: 1, horaInicio: "13:00", guestCount: 6, estado: "confirmada" },
        { code: "RSV-DEMO06", clientIdx: 0, tableIdx: 5, daysOffset: 2, horaInicio: "10:30", guestCount: 7, estado: "confirmada" },
        { code: "RSV-DEMO07", clientIdx: 1, tableIdx: 1, daysOffset: 2, horaInicio: "15:00", guestCount: 4, estado: "cancelada" },
      ];

      const reservationDocs = reservationDefs.map((def) => {
        const client = clients[def.clientIdx % clients.length];
        const table = tables[def.tableIdx % tables.length];
        const fechaStr = businessDateOffset(def.daysOffset);
        const window = buildReservationWindow(
          fechaStr,
          def.horaInicio,
          RESERVATION_DURATION_MINUTES
        );

        return {
          user: client._id,
          cliente: client.username,
          phone: client.phone || "3004567890",
          email: client.email,
          guestCount: Math.min(def.guestCount, table.capacity),
          mesa: table._id,
          fecha: window.fechaUtc,
          horaInicio: def.horaInicio,
          horaFin: window.horaFin,
          startAt: window.startAt,
          endAt: window.endAt,
          confirmationCode: def.code,
          estado: def.estado,
        };
      });

      await Reservation.insertMany(reservationDocs);
      logger.info({ count: reservationDocs.length }, "Seeded demo reservations");
    }
  }
};
