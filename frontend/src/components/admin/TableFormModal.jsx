// src/components/tables/TableFormModal.jsx
import { useState, useEffect } from "react";
import ModalBase from "./ModalBase";

const ZONE_OPTIONS = [
  { value: "vip", label: "Zona VIP" },
  { value: "terraza", label: "Terraza" },
  { value: "principal", label: "Zona Principal" }
];

export default function TableFormModal({ table = null, onSave, onCancel }) {
  // table === null => create, otherwise edit
  const [form, setForm] = useState({
    number: "",
    capacity: "",
    zone: "principal"
  });

  useEffect(() => {
    if (table) {
      setForm({
        number: table.number ?? "",
        capacity: table.capacity ?? "",
        zone: table.zone ?? "principal"
      });
    } else {
      setForm({ number: "", capacity: "", zone: "principal" });
    }
  }, [table]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: name === "number" || name === "capacity" ? Number(value) : value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // simple validation
    if (!form.number || !form.capacity || !form.zone) {
      alert("Completa los campos requeridos");
      return;
    }
    if (table) {
      onSave(table._id, form);
    } else {
      onSave(form);
    }
  };

  return (
    <ModalBase onClose={onCancel}>
      <h2 className="text-xl font-semibold text-[#9C7696] mb-4">
        {table ? "Editar Mesa" : "Crear Mesa"}
      </h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label className="text-sm font-medium">Número de mesa</label>
          <input
            type="number"
            name="number"
            value={form.number}
            onChange={handleChange}
            className="w-full mt-1 px-3 py-2 border rounded-md"
            min={1}
          />
        </div>

        <div>
          <label className="text-sm font-medium">Capacidad (personas)</label>
          <input
            type="number"
            name="capacity"
            value={form.capacity}
            onChange={handleChange}
            className="w-full mt-1 px-3 py-2 border rounded-md"
            min={1}
          />
        </div>

        <div>
          <label className="text-sm font-medium">Zona</label>
          <select
            name="zone"
            value={form.zone}
            onChange={handleChange}
            className="w-full mt-1 px-3 py-2 border rounded-md"
          >
            {ZONE_OPTIONS.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>

        <div className="flex justify-end gap-3 mt-4">
          <button
            type="button"
            className="px-4 py-2 bg-gray-300 rounded-md"
            onClick={onCancel}
          >
            Cancelar
          </button>

          <button
            type="submit"
            className="px-4 py-2 bg-[#9C7696] text-white rounded-md"
          >
            {table ? "Guardar cambios" : "Crear mesa"}
          </button>
        </div>
      </form>
    </ModalBase>
  );
}
