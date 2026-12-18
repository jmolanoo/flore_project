import { useState } from "react";
import Swal from "sweetalert2";
import Header from "../../components/common/Header";
import SpawnAnimation from "../../components/common/SpawnAnimation";
import { TableContainer, Td, Th } from "../../components/common/DataTable";
import PaginationControls from "../../components/admin/PaginationControls";
import {
  RESERVATION_STATUS,
  RESERVATION_STATUS_OPTIONS,
} from "../../constants/reservationStatus";
import { useReservations } from "../../context/ReservationContext";
import deliveryImg from "../../assets/img/delivery/delivery.webp";

export default function ReservationsPage() {
  const {
    reservations,
    pagination,
    filters,
    updateFilters,
    loading,
    updateReservationStatus,
    cancelReservation,
  } = useReservations();

  const [editStateId, setEditStateId] = useState(null);
  const [newState, setNewState] = useState("pendiente");

  const handleUpdate = async (id) => {
    const res = await updateReservationStatus(id, newState);
    if (!res.success) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: res.error || "Error actualizando estado",
      });
    }
    setEditStateId(null);
  };

  const handleCancel = async (id) => {
    const confirmation = await Swal.fire({
      icon: "warning",
      title: "¿Eliminar reserva?",
      text: "Esta acción eliminará la reserva permanentemente.",
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
      cancelButtonText: "Cancelar",
      confirmButtonText: "Eliminar",
    });

    if (!confirmation.isConfirmed) return;

    const res = await cancelReservation(id);
    if (!res.success) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: res.error || "Error eliminando reserva",
      });
    }
  };

  return (
    <>
      <div className="mt-5" />
      <Header imgSrc={deliveryImg} description="Administración de reservas de clientes" />

      <SpawnAnimation>
        <section className="flex flex-col py-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <h2 className="text-3xl font-semibold text-[#9C7696]">Reservas</h2>

            <div className="flex flex-wrap gap-2">
              <input
                type="search"
                value={filters.search}
                onChange={(event) => updateFilters({ search: event.target.value })}
                placeholder="Buscar cliente o código..."
                className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#9C7696]"
              />

              <input
                type="date"
                value={filters.date}
                onChange={(event) => updateFilters({ date: event.target.value })}
                className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#9C7696]"
              />

              <select
                value={filters.estado}
                onChange={(event) => updateFilters({ estado: event.target.value })}
                className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#9C7696]"
              >
                <option value="all">Todos los estados</option>
                {RESERVATION_STATUS_OPTIONS.map((statusKey) => (
                  <option key={statusKey} value={statusKey}>
                    {RESERVATION_STATUS[statusKey].label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <TableContainer>
            <thead className="bg-[#FFF9F7] text-slate-600 sticky top-0 z-10">
              <tr>
                <Th>Código</Th>
                <Th>Cliente</Th>
                <Th>Mesa</Th>
                <Th>Fecha</Th>
                <Th>Horario</Th>
                <Th>Personas</Th>
                <Th>Estado</Th>
                <Th>Acciones</Th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <Td colSpan={8}>Cargando...</Td>
                </tr>
              ) : reservations.length === 0 ? (
                <tr>
                  <Td colSpan={8}>No hay reservas registradas</Td>
                </tr>
              ) : (
                reservations.map((reservation) => {
                  const statusMeta = RESERVATION_STATUS[reservation.estado] || {
                    label: reservation.estado,
                    color: "bg-gray-100 text-gray-700",
                  };

                  return (
                    <tr
                      key={reservation._id}
                      className="border-t border-[#EAD9D5] hover:bg-[#FFF5F2]/60"
                    >
                      <Td className="font-mono text-xs">
                        {reservation.confirmationCode || reservation._id.slice(-6)}
                      </Td>
                      <Td>{reservation.cliente}</Td>
                      <Td>{reservation.mesa?.number ?? "Sin mesa"}</Td>
                      <Td>{new Date(reservation.fecha).toLocaleDateString()}</Td>
                      <Td>{reservation.horaInicio} - {reservation.horaFin}</Td>
                      <Td>{reservation.guestCount ?? reservation.mesa?.capacity ?? "-"}</Td>
                      <Td>
                        {editStateId === reservation._id ? (
                          <select
                            value={newState}
                            onChange={(event) => setNewState(event.target.value)}
                            className="px-2 py-1 border rounded-md text-xs bg-white"
                          >
                            {RESERVATION_STATUS_OPTIONS.map((statusKey) => (
                              <option key={statusKey} value={statusKey}>
                                {RESERVATION_STATUS[statusKey].label}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <span
                            className={`px-2 py-0.5 rounded-full text-xs font-medium capitalize ${statusMeta.color}`}
                          >
                            {statusMeta.label}
                          </span>
                        )}
                      </Td>
                      <Td>
                        <div className="flex gap-2">
                          {editStateId === reservation._id ? (
                            <>
                              <button
                                type="button"
                                className="cursor-pointer px-3 py-1 bg-[#9C7696] text-white text-xs rounded-md"
                                onClick={() => handleUpdate(reservation._id)}
                              >
                                Guardar
                              </button>
                              <button
                                type="button"
                                className="cursor-pointer px-3 py-1 bg-gray-400 text-white text-xs rounded-md"
                                onClick={() => setEditStateId(null)}
                              >
                                Cancelar
                              </button>
                            </>
                          ) : (
                            <button
                              type="button"
                              className="cursor-pointer px-3 py-1 bg-[#9C7696] text-white text-xs rounded-md"
                              onClick={() => {
                                setEditStateId(reservation._id);
                                setNewState(reservation.estado);
                              }}
                            >
                              Cambiar estado
                            </button>
                          )}

                          <button
                            type="button"
                            className="cursor-pointer px-3 py-1 bg-red-500 text-white text-xs rounded-md"
                            onClick={() => handleCancel(reservation._id)}
                          >
                            Eliminar
                          </button>
                        </div>
                      </Td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </TableContainer>

          <PaginationControls
            pagination={pagination}
            onPageChange={(nextPage) => updateFilters({ page: nextPage })}
          />
        </section>
      </SpawnAnimation>
    </>
  );
}
