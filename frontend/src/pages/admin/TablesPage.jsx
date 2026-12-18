import { useState } from "react";
import Swal from "sweetalert2";
import Header from "../../components/common/Header";
import SpawnAnimation from "../../components/common/SpawnAnimation";
import { TableContainer, Td, Th } from "../../components/common/DataTable";
import { TABLE_ZONE_LABELS } from "../../constants/tableZones";
import { useTables } from "../../context/TableContext";
import TableFormModal from "../../components/admin/TableFormModal";
import DeleteTableModal from "../../components/admin/DeleteTableModal";
import deliveryImg from "../../assets/img/delivery/delivery.webp";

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
    const res = maybePayload
      ? await updateTable(idOrPayload, maybePayload)
      : await createTable(idOrPayload);

    if (!res.success) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: res.error || "No se pudo guardar la mesa",
      });
      return;
    }

    setShowForm(false);
    setEditingTable(null);
  };

  const handleDelete = async (id) => {
    const res = await deleteTable(id);
    if (!res.success) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: res.error || "No se pudo eliminar la mesa",
      });
    }
    setDeletingTable(null);
  };

  return (
    <>
      <div className="mt-5" />
      <Header imgSrc={deliveryImg} description="Control de mesas y disponibilidad" />

      <SpawnAnimation>
        <section className="flex flex-col h-120 py-10">
          <div className="flex items-center justify-between mb-6 flex-shrink-0">
            <h2 className="text-3xl font-semibold text-[#9C7696]">Mesas</h2>
            <button
              type="button"
              onClick={openCreate}
              className="cursor-pointer px-4 py-2 bg-[#9C7696] text-white rounded-lg hover:bg-[#865d7f]"
            >
              Crear Mesa
            </button>
          </div>

          <TableContainer>
            <thead className="bg-[#FFF9F7] text-slate-600 sticky top-0 z-10">
              <tr>
                <Th>Número</Th>
                <Th>Capacidad</Th>
                <Th>Zona</Th>
                <Th>Acciones</Th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <Td colSpan={4}>Cargando...</Td>
                </tr>
              ) : tables.length === 0 ? (
                <tr>
                  <Td colSpan={4}>No hay mesas registradas</Td>
                </tr>
              ) : (
                tables.map((table) => (
                  <tr
                    key={table._id}
                    className="border-t border-[#EAD9D5] hover:bg-[#FFF5F2]/60"
                  >
                    <Td>{table.number}</Td>
                    <Td>{table.capacity} personas</Td>
                    <Td>{TABLE_ZONE_LABELS[table.zone] || table.zone}</Td>
                    <Td>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => openEdit(table)}
                          className="cursor-pointer px-3 py-1 rounded-md bg-[#9C7696] text-white text-xs"
                        >
                          Editar
                        </button>

                        <button
                          type="button"
                          onClick={() => setDeletingTable(table)}
                          className="cursor-pointer px-3 py-1 rounded-md bg-red-500 text-white text-xs"
                        >
                          Eliminar
                        </button>
                      </div>
                    </Td>
                  </tr>
                ))
              )}
            </tbody>
          </TableContainer>
        </section>
      </SpawnAnimation>

      {showForm && (
        <TableFormModal
          table={editingTable}
          onSave={handleSave}
          onCancel={() => {
            setShowForm(false);
            setEditingTable(null);
          }}
        />
      )}

      {deletingTable && (
        <DeleteTableModal
          table={deletingTable}
          onConfirm={handleDelete}
          onCancel={() => setDeletingTable(null)}
        />
      )}
    </>
  );
}
