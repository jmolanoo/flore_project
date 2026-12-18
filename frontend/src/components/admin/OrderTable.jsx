import { useState } from "react";
import { useOrders } from "../../context/OrderContext";
import { useSettings } from "../../context/SettingsContext";
import { ORDER_STATUS, ORDER_STATUS_OPTIONS } from "../../constants/orderStatus";
import { formatCurrency } from "../../utils/format";
import { buildOrderWhatsAppUrl } from "../../utils/whatsapp";
import { TableContainer, Td, Th } from "../common/DataTable";
import OrderDetailsModal from "./OrderDetailsModal";
import PaginationControls from "./PaginationControls";

const OrderTable = () => {
  const { orders, pagination, filters, updateFilters, loading } = useOrders();
  const { whatsappTemplate } = useSettings();
  const [selectedOrder, setSelectedOrder] = useState(null);

  return (
    <section className="flex flex-col px-4 py-8 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <h2 className="text-3xl font-semibold text-[#9C7696]">Historial de Pedidos</h2>

        <div className="flex flex-wrap gap-2">
          <input
            type="search"
            value={filters.search}
            onChange={(event) => updateFilters({ search: event.target.value })}
            placeholder="Buscar cliente, código o WhatsApp..."
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#9C7696]"
          />

          <select
            value={filters.status}
            onChange={(event) => updateFilters({ status: event.target.value })}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#9C7696]"
          >
            <option value="all">Todos los estados</option>
            {ORDER_STATUS_OPTIONS.map((statusKey) => (
              <option key={statusKey} value={statusKey}>
                {ORDER_STATUS[statusKey].label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <p className="text-center py-10 text-slate-600">Cargando órdenes...</p>
      ) : (
        <TableContainer>
          <thead className="bg-[#FFF9F7] sticky top-0 z-10">
            <tr>
              <Th>Código</Th>
              <Th>Cliente</Th>
              <Th>Fecha</Th>
              <Th className="text-right">Total</Th>
              <Th>Estado</Th>
              <Th className="text-center">Acciones</Th>
            </tr>
          </thead>

          <tbody>
            {orders.length === 0 ? (
              <tr>
                <Td colSpan={6}>No hay órdenes registradas</Td>
              </tr>
            ) : (
              orders.map((order) => {
                const status = ORDER_STATUS[order.status] || {
                  label: order.status,
                  color: "bg-gray-100 text-gray-700",
                };
                const whatsappUrl = buildOrderWhatsAppUrl(order, whatsappTemplate);

                return (
                  <tr
                    key={order._id}
                    className="border-t border-[#EAD9D5] hover:bg-[#FFF5F2]/60 transition"
                  >
                    <Td className="font-mono text-xs">{order.orderNumber || order._id.slice(-6)}</Td>
                    <Td>
                      <div>
                        <p className="font-medium text-slate-800">{order.customer?.name}</p>
                        <p className="text-xs text-slate-500">{order.customer?.phone}</p>
                      </div>
                    </Td>
                    <Td>{new Date(order.createdAt).toLocaleDateString()}</Td>
                    <Td className="text-right font-semibold">{formatCurrency(order.total)}</Td>
                    <Td>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${status.color}`}>
                        {status.label}
                      </span>
                    </Td>
                    <Td className="text-center">
                      <div className="flex items-center justify-center gap-2">
                        {whatsappUrl && (
                          <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            title="Confirmar pedido por WhatsApp"
                            className="inline-flex items-center gap-1 px-3 py-1 bg-emerald-600 text-white rounded-lg text-xs font-medium hover:bg-emerald-700 transition"
                          >
                            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                              <path d="M20.52 3.48A11.86 11.86 0 0012.06 0C5.47 0 .1 5.37.1 11.96c0 2.11.55 4.17 1.6 5.98L0 24l6.23-1.63a11.94 11.94 0 005.83 1.49h.01c6.59 0 11.96-5.37 11.96-11.96 0-3.2-1.25-6.21-3.51-8.42zM12.07 21.8h-.01a9.9 9.9 0 01-5.05-1.38l-.36-.22-3.7.97.99-3.61-.24-.37a9.92 9.92 0 01-1.52-5.23c0-5.47 4.45-9.92 9.93-9.92 2.65 0 5.14 1.03 7.01 2.91a9.86 9.86 0 012.91 7.02c0 5.47-4.46 9.93-9.96 9.93zm5.44-7.43c-.3-.15-1.76-.87-2.04-.97-.27-.1-.47-.15-.67.15s-.77.97-.94 1.17c-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.21 5.08 4.5.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35z" />
                            </svg>
                            WhatsApp
                          </a>
                        )}

                        <button
                          type="button"
                          onClick={() => setSelectedOrder(order)}
                          className="cursor-pointer px-3 py-1 bg-[#9C7696] text-white rounded-lg text-xs font-medium hover:bg-[#87627f] transition"
                        >
                          Detalles
                        </button>
                      </div>
                    </Td>
                  </tr>
                );
              })
            )}
          </tbody>
        </TableContainer>
      )}

      <PaginationControls
        pagination={pagination}
        onPageChange={(nextPage) => updateFilters({ page: nextPage })}
      />

      <OrderDetailsModal
        open={selectedOrder !== null}
        order={selectedOrder}
        onClose={() => setSelectedOrder(null)}
      />
    </section>
  );
};

export default OrderTable;
