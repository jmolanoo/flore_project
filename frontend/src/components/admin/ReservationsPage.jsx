import React, { useState } from "react";
import Header from "../store/common/Header";
import SpawnAnimation from "../store/common/SpawnAnimation";
import deliveryImg from "../../assets/img/delivery/delivery.png";

import { useReservations } from "../../context/ReservationContext";

export default function ReservationsPage() {
  const {
    reservations,
    loading,
    updateReservationStatus,
    cancelReservation,
  } = useReservations();

  const [editStateId, setEditStateId] = useState(null);
  const [newState, setNewState] = useState("pendiente");

  const handleUpdate = async (id) => {
    const res = await updateReservationStatus(id, newState);
    if (!res.success) alert(res.error || "Error actualizando estado");
    setEditStateId(null);
  };

  const handleCancel = async (id) => {
    if (!confirm("¿Cancelar la reserva?")) return;
    const res = await cancelReservation(id);
    if (!res.success) alert(res.error || "Error cancelando reserva");
  };

  return (
    <>
      <div className="mt-5"></div>
      <Header imgSrc={deliveryImg} description="Administración de reservas de clientes" />

      <SpawnAnimation>
        <section className="flex flex-col h-120 py-10">
          {/* Título */}
          <div className="flex items-center justify-between mb-6 flex-shrink-0">
            <h2 className="text-3xl font-semibold text-[#9C7696]">Reservas</h2>
          </div>

          {/* Tabla scrollable */}
          <div className="flex-1 overflow-auto rounded-3xl bg-white ring-1 ring-[#9C7696]/10 shadow-sm">
            <table className="min-w-full text-sm">
              <thead className="bg-[#FFF9F7] text-slate-600 sticky top-0 z-10">
                <tr>
                  <Th>Cliente</Th>
                  <Th>Mesa</Th>
                  <Th>Fecha</Th>
                  <Th>Hora Inicio</Th>
                  <Th>Hora Fin</Th>
                  <Th>Personas</Th>
                  <Th>Estado</Th>
                  <Th>Acciones</Th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr><Td colSpan="8">Cargando...</Td></tr>
                ) : reservations.length === 0 ? (
                  <tr><Td colSpan="8">No hay reservas registradas</Td></tr>
                ) : (
                  reservations.map((r) => (
                    <tr
                      key={r._id}
                      className="border-t border-[#EAD9D5] hover:bg-[#FFF5F2]/60"
                    >
                      <Td>{r.cliente}</Td>
                      <Td>{r.mesa?.number || "Sin mesa"}</Td>
                      <Td>{new Date(r.fecha).toLocaleDateString()}</Td>
                      <Td>{r.horaInicio}</Td>
                      <Td>{r.horaFin}</Td>
                      <Td>-</Td>
                      <Td>
                        {editStateId === r._id ? (
                          <select
                            value={newState}
                            onChange={(e) => setNewState(e.target.value)}
                            className="px-2 py-1 border rounded-md text-xs"
                          >
                            <option value="pendiente">Pendiente</option>
                            <option value="confirmada">Confirmada</option>
                            <option value="cancelada">Cancelada</option>
                          </select>
                        ) : (
                          <span
                            className={`px-2 py-0.5 rounded-full text-xs font-medium capitalize ${
                              r.estado === "confirmada"
                                ? "bg-emerald-100 text-emerald-700"
                                : r.estado === "cancelada"
                                ? "bg-red-100 text-red-600"
                                : "bg-[#FFF7E6] text-[#C58B2E]"
                            }`}
                          >
                            {r.estado}
                          </span>
                        )}
                      </Td>
                      <Td>
                        <div className="flex gap-2">
                          {editStateId === r._id ? (
                            <>
                              <button
                                className="cursor-pointer px-3 py-1 bg-[#9C7696] text-white text-xs rounded-md"
                                onClick={() => handleUpdate(r._id)}
                              >
                                Guardar
                              </button>

                              <button
                                className="cursor-pointer px-3 py-1 bg-gray-400 text-white text-xs rounded-md"
                                onClick={() => setEditStateId(null)}
                              >
                                Cancelar
                              </button>
                            </>
                          ) : (
                            <button
                              className="cursor-pointer px-3 py-1 bg-[#9C7696] text-white text-xs rounded-md"
                              onClick={() => {
                                setEditStateId(r._id);
                                setNewState(r.estado);
                              }}
                            >
                              Cambiar estado
                            </button>
                          )}

                          <button
                            className="cursor-pointer px-3 py-1 bg-red-500 text-white text-xs rounded-md"
                            onClick={() => handleCancel(r._id)}
                          >
                            Eliminar
                          </button>
                        </div>
                      </Td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </SpawnAnimation>
    </>
  );
}

function Th({ children }) {
  return <th className="px-6 py-4 text-left font-semibold">{children}</th>;
}

function Td({ children, colSpan }) {
  return <td colSpan={colSpan} className="px-6 py-4">{children}</td>;
}
