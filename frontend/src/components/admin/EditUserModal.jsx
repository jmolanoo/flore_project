import { useState } from "react";
import { isValidAddress, isValidEmail, isValidWhatsApp } from "../../utils/validators";
import ModalBase from "../common/ModalBase";

export default function EditUserModal({ user, onSave, onCancel }) {
  const [form, setForm] = useState({
    username: user.username || "",
    email: user.email || "",
    phone: user.phone || "",
    address: user.address || "",
    role: user.role || "client",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};

    if (form.username.trim().length < 2) {
      nextErrors.username = "El nombre debe tener al menos 2 caracteres";
    }
    if (!isValidEmail(form.email)) {
      nextErrors.email = "Ingresa un correo electrónico válido";
    }
    if (form.phone.trim() && !isValidWhatsApp(form.phone)) {
      nextErrors.phone = "Ingresa un WhatsApp válido (10 a 15 dígitos)";
    }
    if (form.address.trim() && !isValidAddress(form.address)) {
      nextErrors.address = "La dirección debe tener al menos 6 caracteres";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onSave(user._id, {
      username: form.username.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      address: form.address.trim(),
      role: form.role,
    });
  };

  return (
    <ModalBase
      onClose={onCancel}
      title="Editar usuario"
      subtitle={user.email}
      icon={
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <circle cx="12" cy="7" r="4" />
          <path d="M5 21a7 7 0 0114 0" />
        </svg>
      }
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-3.5" noValidate>
        <div>
          <label className="text-sm font-medium text-slate-700">Nombre</label>
          <input
            type="text"
            name="username"
            value={form.username}
            onChange={handleChange}
            className={`w-full mt-1 px-3.5 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#9C7696] ${
              errors.username ? "border-red-400 bg-red-50/40" : "border-gray-300"
            }`}
          />
          {errors.username && <p className="text-red-500 text-xs mt-1">{errors.username}</p>}
        </div>

        <div>
          <label className="text-sm font-medium text-slate-700">Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className={`w-full mt-1 px-3.5 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#9C7696] ${
              errors.email ? "border-red-400 bg-red-50/40" : "border-gray-300"
            }`}
          />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
        </div>

        <div>
          <label className="text-sm font-medium text-slate-700">WhatsApp</label>
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            className={`w-full mt-1 px-3.5 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#9C7696] ${
              errors.phone ? "border-red-400 bg-red-50/40" : "border-gray-300"
            }`}
          />
          {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
        </div>

        <div>
          <label className="text-sm font-medium text-slate-700">Dirección</label>
          <input
            type="text"
            name="address"
            value={form.address}
            onChange={handleChange}
            className={`w-full mt-1 px-3.5 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#9C7696] ${
              errors.address ? "border-red-400 bg-red-50/40" : "border-gray-300"
            }`}
          />
          {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
        </div>

        <div>
          <label className="text-sm font-medium text-slate-700">Rol</label>
          <select
            name="role"
            value={form.role}
            onChange={handleChange}
            className="w-full mt-1 px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#9C7696]"
          >
            <option value="client">Cliente</option>
            <option value="employee">Empleado</option>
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
            Guardar cambios
          </button>
        </div>
      </form>
    </ModalBase>
  );
}
