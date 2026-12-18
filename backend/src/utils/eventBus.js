import { EventEmitter } from "node:events";

const adminEventBus = new EventEmitter();
adminEventBus.setMaxListeners(100);

export const ADMIN_EVENTS = Object.freeze({
  ORDER_CREATED: "order:created",
  ORDER_UPDATED: "order:updated",
  RESERVATION_CREATED: "reservation:created",
  RESERVATION_UPDATED: "reservation:updated",
  RESERVATION_DELETED: "reservation:deleted",
});

export const emitAdminEvent = (type, payload) => {
  adminEventBus.emit("event", {
    type,
    payload,
    timestamp: new Date().toISOString(),
  });
};

export const subscribeAdminEvents = (listener) => {
  adminEventBus.on("event", listener);
  return () => adminEventBus.off("event", listener);
};
