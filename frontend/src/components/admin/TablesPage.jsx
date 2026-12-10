// src/pages/dashboard/TablesPage.jsx
import React, { useState } from "react";
import Header from "../store/common/Header";
import SpawnAnimation from "../store/common/SpawnAnimation";
import deliveryImg from "../../assets/img/delivery/delivery.png";

import { useTables } from "../../context/TableContext";
import TableFormModal from "./TableFormModal";
import DeleteTableModal from "./DeleteTableModal";

export default function TablesPage() {
  const { tables, loading, createTable, updateTable, deleteTable } = useTables();

  const [showForm, setShowForm] = useState(false);
  const [editingTable, setEditingTable] = useState(null);
  const [deletingTable, setDeletingTable] = useState(null);

  const openCreate = () => {
    setEditingTable(null);
    setShowForm(true);
  };

  const openEdit = (table) => {
    setEditingTable(table);
    setShowForm(true);
  };

  const handleSave = async (idOrPayload, maybePayload) => {
    // if editing: called as (id, payload) else create called as (payload)
    if (maybePayload) {
      // edit
      const id = idOrPayload;
      const payload = maybePayload;
      const res = await updateTable(id, payload);
      if (!res.success) alert(res.error || "Error actualizando mesa");
    } else {
      const payload = idOrPayload;
      const res = await createTable(payload);
      if (!res.success) alert(res.error || "Error creando mesa");
    }
    setShowForm(false);
    setEditingTable(null);
  };

  const handleDelete = async (id) => {
    const res = await deleteTable(id);
    if (!res.success) {
      alert(res.error || "Error eliminando mesa");
    }
    setDeletingTable(null);
  };

  return (
    <>
    <div className="mt-5"></div>
      <Header imgSrc={deliveryImg} description="Control de mesas y disponibilidad" />

      <SpawnAnimation>
  <section className="flex flex-col h-120 py-10">
    {/* Header + botón */}
    <div className="flex items-center justify-between mb-6 flex-shrink-0">
      <h2 className="text-3xl font-semibold text-[#9C7696]">Mesas</h2>
      <button
        onClick={openCreate}
        className="px-4 py-2 bg-[#9C7696] text-white rounded-lg"
      >
        Crear Mesa
      </button>
    </div>

    {/* Tabla con scroll */}
    <div className="flex-1 overflow-auto rounded-3xl bg-white ring-1 ring-[#9C7696]/10 shadow-sm">
      <table className="min-w-full text-sm">
        <thead className="bg-[#FFF9F7] text-slate-600 sticky top-0">
          <tr>
            <Th>Número</Th>
            <Th>Capacidad</Th>
            <Th>Zona</Th>
            <Th>Acciones</Th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr><Td colSpan="4">Cargando...</Td></tr>
          ) : tables.length === 0 ? (
            <tr><Td colSpan="4">No hay mesas registradas</Td></tr>
          ) : (
            tables.map((m) => (
              <tr key={m._id} className="border-t border-[#EAD9D5] hover:bg-[#FFF5F2]/60">
                <Td>{m.number}</Td>
                <Td>{m.capacity} personas</Td>
                <Td className="capitalize">
                  {m.zone === "vip" ? "Zona VIP" : m.zone === "terraza" ? "Terraza" : "Zona Principal"}
                </Td>
                <Td>
                  <div className="flex gap-2">
                    <button
                      onClick={() => openEdit(m)}
                      className="px-3 py-1 rounded-md bg-[#9C7696] text-white text-xs"
                    >
                      Editar
                    </button>

                    <button
                      onClick={() => setDeletingTable(m)}
                      className="px-3 py-1 rounded-md bg-red-500 text-white text-xs"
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


      {/* Form Modal (create/edit) */}
      {showForm && (
        <TableFormModal
          table={editingTable}
          onSave={(...args) => handleSave(...args)}
          onCancel={() => { setShowForm(false); setEditingTable(null); }}
        />
      )}

      {/* Delete modal */}
      {deletingTable && (
        <DeleteTableModal
          table={deletingTable}
          onConfirm={(id) => handleDelete(id)}
          onCancel={() => setDeletingTable(null)}
        />
      )}
    </>
  );
}

function Th({ children }) { return <th className="px-6 py-4 text-left font-semibold">{children}</th>; }
function Td({ children, colSpan }) { return <td colSpan={colSpan} className="px-6 py-4">{children}</td>; }

