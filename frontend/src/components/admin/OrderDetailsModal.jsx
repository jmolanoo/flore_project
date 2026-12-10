import React, { useState } from "react";
import { STATUS_OPTIONS, STATUS } from "./orderStatusConfig";
import { useOrders } from "../../context/OrderContext";

export default function OrderDetailsModal({ open, onClose, order }) {
  const { updateStatus } = useOrders();

  const [newStatus, setNewStatus] = useState(order?.status || "");

  if (!open || !order) return null;

  const handleUpdate = () => {
    updateStatus(order._id, newStatus);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white p-8 rounded-3xl shadow-xl w-full max-w-lg">
        <h2 className="text-2xl font-semibold text-[#9C7696] mb-4">
          Detalles del Pedido
        </h2>

        {/* Cliente */}
        <div className="mb-4">
          <p><strong>Cliente:</strong> {order.customer.name}</p>
          <p><strong>Teléfono:</strong> {order.customer.phone}</p>
          <p><strong>Dirección:</strong> {order.customer.address}</p>
        </div>

        {/* Fecha */}
        <p className="mb-4">
          <strong>Fecha:</strong>{" "}
          {new Date(order.createdAt).toLocaleString()}
        </p>

        {/* Items */}
        <div className="mb-4">
          <strong>Platos:</strong>
          <ul className="mt-2 space-y-2">
            {order.items.map((item, i) => (
              <li
                key={i}
                className="px-3 py-2 rounded-lg bg-[#FFF9F7] flex justify-between"
              >
                <span>{item.title} × {item.quantity}</span>
                <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Total */}
        <p className="mb-6 text-lg font-semibold text-slate-700">
          Total: ${order.total.toFixed(2)}
        </p>

        {/* Estado */}
        <div className="mb-6">
          <label className="font-medium">Estado del pedido:</label>
          <select
            className="mt-2 w-full px-3 py-2 rounded-lg border bg-white"
            value={newStatus}
            onChange={e => setNewStatus(e.target.value)}
          >
            {STATUS_OPTIONS.map(s => (
              <option key={s} value={s}>
                {STATUS[s].label}
              </option>
            ))}
          </select>
        </div>

        {/* Botones */}
        <div className="flex justify-end gap-4">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300"
          >
            Cerrar
          </button>

          <button
            onClick={handleUpdate}
            className="px-4 py-2 rounded-lg bg-[#9C7696] text-white hover:bg-[#87627f]"
          >
            Actualizar Estado
          </button>
        </div>
      </div>
    </div>
  );
}
