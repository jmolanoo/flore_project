import { useEffect, useState } from "react";
import { ORDER_STATUS, ORDER_STATUS_OPTIONS } from "../../constants/orderStatus";
import { useOrders } from "../../context/OrderContext";
import { useSettings } from "../../context/SettingsContext";
import { formatCurrency } from "../../utils/format";
import { buildOrderWhatsAppUrl } from "../../utils/whatsapp";
import ModalBase from "../common/ModalBase";

export default function OrderDetailsModal({ open, onClose, order }) {
  const { updateStatus, updating } = useOrders();
  const { whatsappTemplate } = useSettings();
  const [newStatus, setNewStatus] = useState(order?.status || "pending");

  useEffect(() => {
    if (order) {
      setNewStatus(order.status);
    }
  }, [order]);

  if (!open || !order) return null;

  const whatsappUrl = buildOrderWhatsAppUrl(order, whatsappTemplate);

  const handleUpdate = async () => {
    const res = await updateStatus(order._id, newStatus);
    if (res.success) {
      onClose();
    }
  };

  return (
    <ModalBase
      onClose={onClose}
      maxWidthClass="max-w-lg"
      title={`Pedido ${order.orderNumber || `#${order._id.slice(-6)}`}`}
      subtitle={new Date(order.createdAt).toLocaleString()}
      icon={
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M6 7h12l1 13H5L6 7Z" />
          <path d="M9 7a3 3 0 1 1 6 0" />
        </svg>
      }
    >
      <div className="mb-4 rounded-2xl bg-[#FFF9F7] border border-[#EAD9D5] p-4 space-y-1.5 text-sm">
        <p><strong>Cliente:</strong> {order.customer?.name}</p>
        <p><strong>WhatsApp:</strong> {order.customer?.phone}</p>
        <p><strong>Dirección:</strong> {order.customer?.address}</p>
        {order.customer?.description && (
          <p><strong>Notas:</strong> {order.customer.description}</p>
        )}
      </div>

      <div className="mb-4">
        <strong className="text-sm text-slate-700">Platos:</strong>
        <ul className="mt-2 space-y-2 max-h-48 overflow-y-auto pr-1">
          {order.items.map((item, idx) => (
            <li
              key={`${item.dishId}-${idx}`}
              className="px-3 py-2 rounded-xl bg-[#FFF9F7] border border-[#EAD9D5]/60 flex items-center justify-between gap-3 text-sm"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-9 h-9 rounded-lg object-cover shrink-0"
                  />
                )}
                <span className="truncate">
                  {item.title} × {item.quantity}
                </span>
              </div>
              <span className="font-semibold text-[#9C7696] shrink-0">
                {formatCurrency(Number(item.price) * item.quantity)}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mb-5 flex items-center justify-between border-y border-[#EAD9D5] py-3">
        <span className="text-sm font-semibold text-slate-600">Total del pedido</span>
        <span className="text-xl font-bold text-[#9C7696]">
          {formatCurrency(order.total)}
        </span>
      </div>

      <div className="mb-5">
        <label className="font-medium text-sm text-slate-700">Estado del pedido:</label>
        <select
          className="mt-1.5 w-full px-3.5 py-2.5 rounded-xl border border-gray-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#9C7696]"
          value={newStatus}
          onChange={(event) => setNewStatus(event.target.value)}
        >
          {ORDER_STATUS_OPTIONS.map((statusKey) => (
            <option key={statusKey} value={statusKey}>
              {ORDER_STATUS[statusKey].label}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        {whatsappUrl ? (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 transition shadow-sm"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M20.52 3.48A11.86 11.86 0 0012.06 0C5.47 0 .1 5.37.1 11.96c0 2.11.55 4.17 1.6 5.98L0 24l6.23-1.63a11.94 11.94 0 005.83 1.49h.01c6.59 0 11.96-5.37 11.96-11.96 0-3.2-1.25-6.21-3.51-8.42zM12.07 21.8h-.01a9.9 9.9 0 01-5.05-1.38l-.36-.22-3.7.97.99-3.61-.24-.37a9.92 9.92 0 01-1.52-5.23c0-5.47 4.45-9.92 9.93-9.92 2.65 0 5.14 1.03 7.01 2.91a9.86 9.86 0 012.91 7.02c0 5.47-4.46 9.93-9.96 9.93zm5.44-7.43c-.3-.15-1.76-.87-2.04-.97-.27-.1-.47-.15-.67.15s-.77.97-.94 1.17c-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.21 5.08 4.5.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35z" />
            </svg>
            Confirmar por WhatsApp
          </a>
        ) : (
          <span />
        )}

        <div className="flex gap-2.5 ml-auto">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer px-4 py-2.5 rounded-xl bg-gray-100 text-slate-700 hover:bg-gray-200 text-sm font-medium transition"
          >
            Cerrar
          </button>

          <button
            type="button"
            onClick={handleUpdate}
            disabled={updating}
            className="cursor-pointer px-4 py-2.5 rounded-xl bg-[#9C7696] text-white hover:bg-[#87627f] disabled:opacity-60 text-sm font-semibold transition"
          >
            {updating ? "Actualizando..." : "Actualizar Estado"}
          </button>
        </div>
      </div>
    </ModalBase>
  );
}
