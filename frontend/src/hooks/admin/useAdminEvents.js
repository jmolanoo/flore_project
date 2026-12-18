import { useEffect } from "react";
import Swal from "sweetalert2";
import { API_BASE_URL } from "../../config/env";
import { useOrders } from "../../context/OrderContext";
import { useReservations } from "../../context/ReservationContext";

const notifyAdmin = (title) => {
  Swal.fire({
    toast: true,
    position: "top-end",
    icon: "info",
    title,
    showConfirmButton: false,
    timer: 3500,
    timerProgressBar: true,
  });
};

export default function useAdminEvents() {
  const { loadOrders, loadStats } = useOrders();
  const { loadReservations } = useReservations();

  useEffect(() => {
    if (typeof EventSource === "undefined") return undefined;

    const streamUrl = `${API_BASE_URL.replace(/\/$/, "")}/events`;
    const eventSource = new EventSource(streamUrl, { withCredentials: true });

    const handleOrderCreated = (event) => {
      try {
        const data = JSON.parse(event.data);
        const orderNum = data?.payload?.orderNumber || "";
        notifyAdmin(`Nuevo pedido ${orderNum}`.trim());
      } catch {
        notifyAdmin("Nuevo pedido recibido");
      }
      loadOrders();
      loadStats();
    };

    const handleOrderUpdated = () => {
      loadOrders();
      loadStats();
    };

    const handleReservationCreated = (event) => {
      try {
        const data = JSON.parse(event.data);
        const client = data?.payload?.cliente || "";
        notifyAdmin(`Nueva reserva ${client}`.trim());
      } catch {
        notifyAdmin("Nueva reserva recibida");
      }
      loadReservations();
      loadStats();
    };

    const handleReservationChange = () => {
      loadReservations();
      loadStats();
    };

    eventSource.addEventListener("order:created", handleOrderCreated);
    eventSource.addEventListener("order:updated", handleOrderUpdated);
    eventSource.addEventListener("reservation:created", handleReservationCreated);
    eventSource.addEventListener("reservation:updated", handleReservationChange);
    eventSource.addEventListener("reservation:deleted", handleReservationChange);

    return () => {
      eventSource.close();
    };
  }, [loadOrders, loadStats, loadReservations]);
}
