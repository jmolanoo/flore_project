import { useState } from "react";
import Swal from "sweetalert2";
import Header from "../../components/common/Header";
import SpawnAnimation from "../../components/common/SpawnAnimation";
import { TableContainer, Td, Th } from "../../components/common/DataTable";
import PaginationControls from "../../components/admin/PaginationControls";
import { useUsers } from "../../context/UserContext";
import DeleteUserModal from "../../components/admin/DeleteUserModal";
import EditUserModal from "../../components/admin/EditUserModal";
import deliveryImg from "../../assets/img/delivery/delivery.webp";

export default function UsersPage() {
  const {
    users,
    pagination,
    filters,
    updateFilters,
    loading,
    deleteUser,
    updateUser,
  } = useUsers();

  const [modalDelete, setModalDelete] = useState(null);
  const [modalEdit, setModalEdit] = useState(null);

  const handleDelete = async (id) => {
    const res = await deleteUser(id);
    if (!res.success) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: res.error || "No se pudo eliminar el usuario",
      });
    }
    setModalDelete(null);
  };

  const handleSave = async (id, data) => {
    const res = await updateUser(id, data);
    if (!res.success) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: res.error || "No se pudo actualizar el usuario",
      });
      return;
    }
    setModalEdit(null);
  };

  return (
    <>
      <div className="mt-5" />
      <Header imgSrc={deliveryImg} description="Gestión de usuarios y roles del sistema" />

      <SpawnAnimation>
        <section className="flex flex-col py-10">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <h2 className="text-3xl font-semibold text-[#9C7696]">Usuarios</h2>

            <div className="flex flex-wrap gap-2">
              <input
                type="search"
                value={filters.search}
                onChange={(event) => updateFilters({ search: event.target.value })}
                placeholder="Buscar nombre o email..."
                className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#9C7696]"
              />

              <select
                value={filters.role}
                onChange={(event) => updateFilters({ role: event.target.value })}
                className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#9C7696]"
              >
                <option value="all">Todos los roles</option>
                <option value="client">Cliente</option>
                <option value="employee">Empleado</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div className="text-center py-12 text-lg text-[#9C7696]">
              Cargando usuarios...
            </div>
          ) : (
            <TableContainer>
              <thead className="bg-[#FFF9F7] text-slate-600 sticky top-0 z-10">
                <tr>
                  <Th>#</Th>
                  <Th>Nombre</Th>
                  <Th>Rol</Th>
                  <Th>Email</Th>
                  <Th>Acciones</Th>
                </tr>
              </thead>

              <tbody>
                {users.length === 0 ? (
                  <tr>
                    <Td colSpan={5}>No hay usuarios registrados</Td>
                  </tr>
                ) : (
                  users.map((user, index) => (
                    <tr
                      key={user._id}
                      className="border-t border-[#EAD9D5] hover:bg-[#FFF5F2]/60"
                    >
                      <Td>{(pagination.page - 1) * pagination.limit + index + 1}</Td>
                      <Td>{user.username}</Td>
                      <Td className="capitalize">{user.role}</Td>
                      <Td>{user.email}</Td>
                      <Td>
                        <div className="flex gap-3">
                          <button
                            type="button"
                            className="cursor-pointer px-3 py-1 rounded-md bg-[#9C7696] text-white text-xs"
                            onClick={() => setModalEdit(user)}
                          >
                            Editar
                          </button>

                          <button
                            type="button"
                            className="cursor-pointer px-3 py-1 rounded-md bg-red-500 text-white text-xs"
                            onClick={() => setModalDelete(user)}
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
          )}

          <PaginationControls
            pagination={pagination}
            onPageChange={(nextPage) => updateFilters({ page: nextPage })}
          />
        </section>
      </SpawnAnimation>

      {modalDelete && (
        <DeleteUserModal
          user={modalDelete}
          onConfirm={handleDelete}
          onCancel={() => setModalDelete(null)}
        />
      )}

      {modalEdit && (
        <EditUserModal
          user={modalEdit}
          onSave={handleSave}
          onCancel={() => setModalEdit(null)}
        />
      )}
    </>
  );
}
