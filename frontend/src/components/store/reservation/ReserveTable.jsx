import { useState, useEffect } from "react";
import { useReservations } from "../../../context/ReservationContext";
import { useTables } from "../../../context/TableContext";
import { useTranslation } from "react-i18next";
import Swal from "sweetalert2";

const ReserveTable = () => {
  const { t } = useTranslation("common");
  const { createReservation, loadReservations } = useReservations();
  const { tables, loadTables } = useTables();

  const [formData, setFormData] = useState({
    cliente: "",
    mesa: "",
    fecha: "",
    horaInicio: "",
  });

  // Cargar mesas al montar el componente
  useEffect(() => {
    loadTables();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleConfirm = async () => {
  const { cliente, mesa, fecha, horaInicio } = formData;

  if (!cliente || !mesa || !fecha || !horaInicio) {
    Swal.fire({
      icon: "warning",
      title: t("reserveTable.modal.warningTitle") || "Campos incompletos",
      text: t("reserveTable.modal.warningText") || "Por favor completa todos los campos del formulario.",
      confirmButtonColor: "#9C7696",
    });
    return;
  }

  // Convertir fecha a ISO
  const fechaISO = new Date(fecha).toISOString(); // "2025-11-19T00:00:00.000Z"

  const res = await createReservation({ 
    cliente, 
    mesa, 
    fecha: fechaISO, 
    horaInicio 
  });

  if (res.success) {
    Swal.fire({
      icon: "success",
      title: t("reserveTable.modal.successTitle") || "¡Reserva realizada!",
      text: t("reserveTable.modal.successText") || "Tu mesa ha sido reservada exitosamente.",
      confirmButtonColor: "#9C7696",
    });
    setFormData({ cliente: "", mesa: "", fecha: "", horaInicio: "" });
    document.getElementById("reserve-modal").checked = false;
    loadReservations();
  } else {
    Swal.fire({
      icon: "error",
      title: t("reserveTable.modal.errorTitle") || "Error al crear la reserva",
      text: res.error || "Ocurrió un error inesperado",
      confirmButtonColor: "#9C7696",
    });
  }
};


  return (
    <>
      {/* Contenedor centrado con título, descripción y botón */}
      <div className="flex flex-col items-center justify-center w-full max-w-5xl mx-auto text-center py-8 mt-25">
        <h1 className="tittle mb-6">{t("reserveTable.title")}</h1>
        <h3 className="description mb-8">{t("reserveTable.description")}</h3>
        <label
          htmlFor="reserve-modal"
          className="btn px-6 py-3 bg-[#9C7696] border-[#9C7696] text-white font-bold hover-button-animation cursor-pointer"
        >
          {t("reserveTable.button")}
        </label>
      </div>

      {/* MODAL PARA RESERVAS */}
      <input type="checkbox" id="reserve-modal" className="modal-toggle" />
      <div className="modal bg-gray-200 bg-opacity-90">
        <div className="modal-box bg-gray-100">
          <h3 className="font-bold text-lg mb-4">{t("reserveTable.button")}</h3>

          <label className="block mb-1">Nombre del cliente</label>
          <input
            type="text"
            name="cliente"
            value={formData.cliente}
            onChange={handleChange}
            placeholder="Tu nombre"
            className="input w-full mb-3 bg-gray-300 border border-gray-500 text-black p-2 rounded"
          />

          <label className="block mb-1">Mesa</label>
          <select
            name="mesa"
            value={formData.mesa}
            onChange={handleChange}
            className="input w-full mb-3 bg-gray-300 border border-gray-500 text-black p-2 rounded"
          >
            <option value="">Selecciona una mesa</option>
            {tables.map((t) => (
              <option key={t._id} value={t._id}>
                Mesa {t.number || t.numeroMesa} ({t.capacity || t.capacidad} personas)
              </option>
            ))}
          </select>

          <label className="block mb-1">Fecha</label>
          <input
            type="date"
            name="fecha"
            value={formData.fecha}
            onChange={handleChange}
            className="input w-full mb-3 bg-gray-300 border border-gray-500 text-black p-2 rounded"
          />

          <label className="block mb-1">Hora</label>
          <input
            type="time"
            name="horaInicio"
            value={formData.horaInicio}
            onChange={handleChange}
            className="input w-full mb-4 bg-gray-300 border border-gray-500 text-black p-2 rounded"
          />

          <div className="modal-action">
            <button
              type="button"
              className="btn bg-[#9C7696] border-[#9C7696] text-white hover:bg-[#8a5c84]"
              onClick={handleConfirm}
            >
              {t("reserveTable.modal.confirm")}
            </button>
            <label
              htmlFor="reserve-modal"
              className="btn bg-gray-300 text-black hover:bg-gray-400 cursor-pointer"
            >
              Cancelar
            </label>
          </div>
        </div>
      </div>
    </>
  );
};

export default ReserveTable;

