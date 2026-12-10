// OrderTable.jsx
import React, { useState } from "react";
import { useOrders } from "../../context/OrderContext";
import OrderDetailsModal from "./OrderDetailsModal";
import { STATUS } from "./OrderStatusConfig";

const OrderTable = () => {
  const { orders, loading } = useOrders();
  const [selectedOrder, setSelectedOrder] = useState(null);

  if (loading)
    return <p className="text-center py-10 text-slate-600">Cargando órdenes...</p>;

  return (
    <section className="flex flex-col h-120 px-4 py-8 max-w-5xl mx-auto">
      {/* Título */}
      <div className="flex-shrink-0 mb-6">
        <h2 className="text-3xl font-semibold text-[#9C7696]">Historial de Pedidos</h2>
      </div>

      {/* Tabla scrollable */}
      <div className="flex-1 overflow-auto rounded-3xl bg-white shadow-md ring-1 ring-[#9C7696]/10">
        <table className="min-w-full text-sm text-slate-700">
          <thead className="bg-[#FFF9F7] sticky top-0 z-10">
            <tr>
              <Th>Cliente</Th>
              <Th>Fecha</Th>
              <Th className="text-right">Total</Th>
              <Th>Estado</Th>
              <Th className="text-center">Acción</Th>
            </tr>
          </thead>

          <tbody>
            {orders.length === 0 ? (
              <tr><Td colSpan="5">No hay órdenes registradas</Td></tr>
            ) : (
              orders.map(order => {
                const status = STATUS[order.status];
                return (
                  <tr
                    key={order._id}
                    className="border-t border-[#EAD9D5] hover:bg-[#FFF5F2]/60 transition"
                  >
                    <Td>{order.customer.name}</Td>
                    <Td>{new Date(order.createdAt).toLocaleDateString()}</Td>
                    <Td className="text-right">${order.total.toFixed(2)}</Td>
                    <Td>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${status.color}`}>
                        {status.label}
                      </span>
                    </Td>
                    <Td className="text-center">
                      <button
                        onClick={() => setSelectedOrder(order)}
                        className="cursor-pointer px-4 py-1 bg-[#9C7696] text-white rounded-lg text-xs hover:bg-[#87627f]"
                      >
                        Detalles
                      </button>
                    </Td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      <OrderDetailsModal
        open={selectedOrder !== null}
        order={selectedOrder}
        onClose={() => setSelectedOrder(null)}
      />
    </section>
  );
};

function Th({ children, className }) {
  return <th className={`px-6 py-4 text-left font-semibold ${className || ""}`}>{children}</th>;
}

function Td({ children, colSpan, className }) {
  return <td colSpan={colSpan} className={`px-6 py-4 ${className || ""}`}>{children}</td>;
}

export default OrderTable;
