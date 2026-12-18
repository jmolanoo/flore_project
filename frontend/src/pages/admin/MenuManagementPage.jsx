import { useState } from "react";
import Swal from "sweetalert2";
import Header from "../../components/common/Header";
import SpawnAnimation from "../../components/common/SpawnAnimation";
import { TableContainer, Td, Th } from "../../components/common/DataTable";
import DishFormModal from "../../components/admin/DishFormModal";
import { useDishes } from "../../context/DishContext";
import { formatCurrency } from "../../utils/format";
import deliveryImg from "../../assets/img/delivery/delivery.webp";

export default function MenuManagementPage() {
  const {
    dishes,
    loading,
    createDish,
    updateDish,
    toggleDishAvailability,
    deleteDish,
  } = useDishes();

  const [showForm, setShowForm] = useState(false);
  const [editingDish, setEditingDish] = useState(null);

  const handleSave = async (idOrPayload, maybePayload) => {
    const res = maybePayload
      ? await updateDish(idOrPayload, maybePayload)
      : await createDish(idOrPayload);

    if (!res.success) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: res.error || "No se pudo guardar el plato",
      });
      return;
    }

    setShowForm(false);
    setEditingDish(null);
  };

  const handleToggle = async (dish) => {
    const res = await toggleDishAvailability(dish._id, !dish.available);
    if (!res.success) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: res.error,
      });
    }
  };

  const handleDelete = async (dish) => {
    const confirmResult = await Swal.fire({
      icon: "warning",
      title: `¿Eliminar "${dish.title_es}"?`,
      text: "Esta acción eliminará el plato del catálogo.",
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
      confirmButtonText: "Eliminar",
      cancelButtonText: "Cancelar",
    });

    if (!confirmResult.isConfirmed) return;

    const res = await deleteDish(dish._id);
    if (!res.success) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: res.error,
      });
    }
  };

  return (
    <>
      <div className="mt-5" />
      <Header imgSrc={deliveryImg} description="Gestión de platos, precios y disponibilidad" />

      <SpawnAnimation>
        <section className="flex flex-col h-120 py-10">
          <div className="flex items-center justify-between mb-6 flex-shrink-0">
            <h2 className="text-3xl font-semibold text-[#9C7696]">Menú</h2>
            <button
              type="button"
              onClick={() => {
                setEditingDish(null);
                setShowForm(true);
              }}
              className="cursor-pointer px-4 py-2 bg-[#9C7696] text-white rounded-lg hover:bg-[#865d7f]"
            >
              Crear Plato
            </button>
          </div>

          <TableContainer>
            <thead className="bg-[#FFF9F7] text-slate-600 sticky top-0 z-10">
              <tr>
                <Th>Plato</Th>
                <Th>Categoría</Th>
                <Th className="text-right">Precio</Th>
                <Th>Estado</Th>
                <Th>Acciones</Th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <Td colSpan={5}>Cargando...</Td>
                </tr>
              ) : dishes.length === 0 ? (
                <tr>
                  <Td colSpan={5}>No hay platos registrados</Td>
                </tr>
              ) : (
                dishes.map((dish) => (
                  <tr
                    key={dish._id}
                    className="border-t border-[#EAD9D5] hover:bg-[#FFF5F2]/60"
                  >
                    <Td>
                      <div className="flex items-center gap-3">
                        <img
                          src={dish.image}
                          alt={dish.title_es}
                          className="w-10 h-10 rounded-lg object-cover shrink-0"
                        />
                        <span className="font-medium">{dish.title_es}</span>
                      </div>
                    </Td>
                    <Td>{dish.category}</Td>
                    <Td className="text-right font-medium">{formatCurrency(dish.price)}</Td>
                    <Td>
                      <button
                        type="button"
                        onClick={() => handleToggle(dish)}
                        className={`cursor-pointer px-2.5 py-1 rounded-full text-xs font-medium ${
                          dish.available
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-gray-200 text-gray-600"
                        }`}
                      >
                        {dish.available ? "Disponible" : "Agotado"}
                      </button>
                    </Td>
                    <Td>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingDish(dish);
                            setShowForm(true);
                          }}
                          className="cursor-pointer px-3 py-1 rounded-md bg-[#9C7696] text-white text-xs"
                        >
                          Editar
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(dish)}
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
        <DishFormModal
          dish={editingDish}
          onSave={handleSave}
          onCancel={() => {
            setShowForm(false);
            setEditingDish(null);
          }}
        />
      )}
    </>
  );
}
