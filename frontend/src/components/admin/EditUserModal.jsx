import { useState } from "react";
import ModalBase from "./ModalBase";

export default function EditUserModal({ user, onSave, onCancel }) {
  const [form, setForm] = useState({
    username: user.username,
    email: user.email,
    phone: user.phone || "",
    role: user.role
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(user._id, form);
  };

  return (
    <ModalBase onClose={onCancel}>
      <h2 className="text-xl font-semibold text-[#9C7696] mb-4">
        Editar usuario
      </h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        
        <div>
          <label className="text-sm font-medium">Nombre</label>
          <input
            type="text"
            name="username"
            value={form.username}
            onChange={handleChange}
            className="w-full mt-1 px-3 py-2 border rounded-md"
          />
        </div>

        <div>
          <label className="text-sm font-medium">Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className="w-full mt-1 px-3 py-2 border rounded-md"
          />
        </div>

        <div>
          <label className="text-sm font-medium">Teléfono</label>
          <input
            type="text"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            className="w-full mt-1 px-3 py-2 border rounded-md"
          />
        </div>

        <div>
          <label className="text-sm font-medium">Rol</label>
          <select
            name="role"
            value={form.role}
            onChange={handleChange}
            className="w-full mt-1 px-3 py-2 border rounded-md"
          >
            <option value="client">Cliente</option>
            <option value="employee">Empleado</option>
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
            Guardar cambios
          </button>
        </div>
      </form>
    </ModalBase>
  );
}
