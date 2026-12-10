import React, { useState } from "react";
import Header from "../store/common/Header";
import SpawnAnimation from "../store/common/SpawnAnimation";
import deliveryImg from "../../assets/img/delivery/delivery.png";
import { useUsers } from "../../context/UserContext";

// Modales:
import DeleteUserModal from "./DeleteUserModal";
import EditUserModal from "./EditUserModal";

export default function UsersPage() {
  const { users, loading, deleteUser, updateUser } = useUsers();

  const [modalDelete, setModalDelete] = useState(null);
  const [modalEdit, setModalEdit] = useState(null);

  if (loading)
    return (
      <div className="text-center py-20 text-xl text-[#9C7696]">
        Cargando usuarios...
      </div>
    );

  return (
    <>
      <div className="mt-5"></div>
      <Header imgSrc={deliveryImg} description="Gestión de usuarios y roles del sistema" />

      <SpawnAnimation>
        <section className="flex flex-col h-120 py-10">
          {/* Header + título */}
          <div className="flex items-center justify-between mb-6 flex-shrink-0">
            <h2 className="text-3xl font-semibold text-[#9C7696]">Usuarios</h2>
          </div>

          {/* Tabla con scroll */}
          <div className="flex-1 overflow-auto rounded-3xl bg-white ring-1 ring-[#9C7696]/10 shadow-sm">
            <table className="min-w-full text-sm">
              <thead className="bg-[#FFF9F7] text-slate-600 sticky top-0 z-10">
                <tr>
                  <Th>ID</Th>
                  <Th>Nombre</Th>
                  <Th>Rol</Th>
                  <Th>Email</Th>
                  <Th>Acciones</Th>
                </tr>
              </thead>

              <tbody>
                {users.map((u, index) => (
                  <tr key={u._id} className="border-t border-[#EAD9D5] hover:bg-[#FFF5F2]/60">
                    <Td>{index + 1}</Td>
                    <Td>{u.username}</Td>
                    <Td>{u.role}</Td>
                    <Td>{u.email}</Td>
                    <Td>
                      <div className="flex gap-3">
                        <button
                          className="px-3 py-1 rounded-md bg-[#9C7696] text-white text-xs"
                          onClick={() => setModalEdit(u)}
                        >
                          Editar
                        </button>

                        <button
                          className="px-3 py-1 rounded-md bg-red-500 text-white text-xs"
                          onClick={() => setModalDelete(u)}
                        >
                          Eliminar
                        </button>
                      </div>
                    </Td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </SpawnAnimation>

      {/* Modal eliminar */}
      {modalDelete && (
        <DeleteUserModal
          user={modalDelete}
          onConfirm={(id) => {
            deleteUser(id);
            setModalDelete(null);
          }}
          onCancel={() => setModalDelete(null)}
        />
      )}

      {/* Modal editar */}
      {modalEdit && (
        <EditUserModal
          user={modalEdit}
          onSave={(id, data) => {
            updateUser(id, data);
            setModalEdit(null);
          }}
          onCancel={() => setModalEdit(null)}
        />
      )}
    </>
  );
}

function Th({ children }) {
  return <th className="px-6 py-4 text-left font-semibold">{children}</th>;
}

function Td({ children }) {
  return <td className="px-6 py-4">{children}</td>;
}
