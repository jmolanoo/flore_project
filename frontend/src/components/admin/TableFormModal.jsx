import { useEffect, useState } from "react";
import { TABLE_ZONE_OPTIONS } from "../../constants/tableZones";
import ModalBase from "../common/ModalBase";

export default function TableFormModal({ table = null, onSave, onCancel }) {
  const [form, setForm] = useState({
    number: "",
    capacity: "",
    zone: "principal",
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setErrors({});
    if (table) {
      setForm({
        number: String(table.number ?? ""),
        capacity: String(table.capacity ?? ""),
        zone: table.zone ?? "principal",
      });
    } else {
      setForm({ number: "", capacity: "", zone: "principal" });
    }
  }, [table]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const number = Number(form.number);
    const capacity = Number(form.capacity);
    const nextErrors = {};

    if (!Number.isInteger(number) || number < 1) {
      nextErrors.number = "Ingresa un número de mesa entero positivo";
    }
    if (!Number.isInteger(capacity) || capacity < 1) {
      nextErrors.capacity = "Ingresa una capacidad válida (mínimo 1)";
    }
    if (!form.zone) {
      nextErrors.zone = "Selecciona una zona";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const payload = { number, capacity, zone: form.zone };
    if (table) {
      onSave(table._id, payload);
    } else {
      onSave(payload);
    }
  };

  return (
    <ModalBase
      onClose={onCancel}
      title={table ? "Editar Mesa" : "Crear Mesa"}
      subtitle="Define número, capacidad y ubicación de la mesa"
      icon={
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M3 9h18M9 21V9" />
        </svg>
      }
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
        <div>
          <label className="text-sm font-medium text-slate-700">Número de mesa</label>
          <input
            type="number"
            name="number"
            value={form.number}
            onChange={handleChange}
            className={`w-full mt-1 px-3.5 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#9C7696] ${
              errors.number ? "border-red-400 bg-red-50/40" : "border-gray-300"
            }`}
            min={1}
          />
          {errors.number && <p className="text-red-500 text-xs mt-1">{errors.number}</p>}
        </div>

        <div>
          <label className="text-sm font-medium text-slate-700">Capacidad (personas)</label>
          <input
            type="number"
            name="capacity"
            value={form.capacity}
            onChange={handleChange}
            className={`w-full mt-1 px-3.5 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#9C7696] ${
              errors.capacity ? "border-red-400 bg-red-50/40" : "border-gray-300"
            }`}
            min={1}
          />
          {errors.capacity && <p className="text-red-500 text-xs mt-1">{errors.capacity}</p>}
        </div>

        <div>
          <label className="text-sm font-medium text-slate-700">Zona</label>
          <select
            name="zone"
            value={form.zone}
            onChange={handleChange}
            className="w-full mt-1 px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#9C7696]"
          >
            {TABLE_ZONE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex justify-end gap-3 mt-3 pt-3 border-t border-[#EAD9D5]/60">
          <button
            type="button"
            className="cursor-pointer px-4 py-2.5 bg-gray-100 text-slate-700 rounded-xl hover:bg-gray-200 text-sm font-medium transition"
            onClick={onCancel}
          >
            Cancelar
          </button>

          <button
            type="submit"
            className="cursor-pointer px-5 py-2.5 bg-[#9C7696] text-white rounded-xl hover:bg-[#865d7f] text-sm font-semibold transition"
          >
            {table ? "Guardar cambios" : "Crear mesa"}
          </button>
        </div>
      </form>
    </ModalBase>
  );
}
