import { useEffect, useState } from "react";
import ModalBase from "../common/ModalBase";

const INITIAL_FORM = {
  title_es: "",
  title_en: "",
  description_es: "",
  description_en: "",
  label_es: "",
  label_en: "",
  category: "Brunch & Breakfast",
  price: "",
  image: "",
  available: true,
  featured: false,
};

export default function DishFormModal({ dish = null, onSave, onCancel }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setErrors({});
    if (dish) {
      setForm({
        title_es: dish.title_es || "",
        title_en: dish.title_en || "",
        description_es: dish.description_es || "",
        description_en: dish.description_en || "",
        label_es: dish.label_es || "",
        label_en: dish.label_en || "",
        category: dish.category || "Brunch & Breakfast",
        price: String(dish.price ?? ""),
        image: dish.image || "",
        available: dish.available ?? true,
        featured: dish.featured ?? false,
      });
    } else {
      setForm(INITIAL_FORM);
    }
  }, [dish]);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const numericPrice = Number(form.price);
    const nextErrors = {};

    if (form.title_es.trim().length < 2) nextErrors.title_es = "Título ES obligatorio (mín. 2 caracteres)";
    if (form.title_en.trim().length < 2) nextErrors.title_en = "Título EN obligatorio (mín. 2 caracteres)";
    if (form.description_es.trim().length < 4) nextErrors.description_es = "Descripción ES obligatoria";
    if (form.description_en.trim().length < 4) nextErrors.description_en = "Descripción EN obligatoria";
    if (form.category.trim().length < 2) nextErrors.category = "Categoría obligatoria";
    if (!numericPrice || numericPrice <= 0) nextErrors.price = "Ingresa un precio mayor a 0";
    try {
      new URL(form.image.trim());
    } catch {
      nextErrors.image = "Ingresa una URL de imagen válida (https://...)";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const payload = {
      ...form,
      title_es: form.title_es.trim(),
      title_en: form.title_en.trim(),
      description_es: form.description_es.trim(),
      description_en: form.description_en.trim(),
      label_es: form.label_es.trim(),
      label_en: form.label_en.trim(),
      category: form.category.trim(),
      image: form.image.trim(),
      price: numericPrice,
    };

    if (dish) {
      onSave(dish._id, payload);
    } else {
      onSave(payload);
    }
  };

  return (
    <ModalBase
      onClose={onCancel}
      maxWidthClass="max-w-2xl"
      title={dish ? "Editar Plato" : "Crear Plato"}
      subtitle="Catálogo bilingüe disponible en tienda"
      icon={
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M4 6h16M4 12h16M4 18h10" />
        </svg>
      }
    >
      <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-3.5" noValidate>
        <div>
          <label className="text-xs font-medium text-slate-700">Título (ES)</label>
          <input
            type="text"
            name="title_es"
            value={form.title_es}
            onChange={handleChange}
            className={`w-full mt-1 px-3.5 py-2 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#9C7696] ${
              errors.title_es ? "border-red-400 bg-red-50/40" : "border-gray-300"
            }`}
          />
          {errors.title_es && <p className="text-red-500 text-xs mt-1">{errors.title_es}</p>}
        </div>

        <div>
          <label className="text-xs font-medium text-slate-700">Título (EN)</label>
          <input
            type="text"
            name="title_en"
            value={form.title_en}
            onChange={handleChange}
            className={`w-full mt-1 px-3.5 py-2 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#9C7696] ${
              errors.title_en ? "border-red-400 bg-red-50/40" : "border-gray-300"
            }`}
          />
          {errors.title_en && <p className="text-red-500 text-xs mt-1">{errors.title_en}</p>}
        </div>

        <div>
          <label className="text-xs font-medium text-slate-700">Descripción (ES)</label>
          <textarea
            name="description_es"
            value={form.description_es}
            onChange={handleChange}
            rows={2}
            className={`w-full mt-1 px-3.5 py-2 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#9C7696] ${
              errors.description_es ? "border-red-400 bg-red-50/40" : "border-gray-300"
            }`}
          />
          {errors.description_es && <p className="text-red-500 text-xs mt-1">{errors.description_es}</p>}
        </div>

        <div>
          <label className="text-xs font-medium text-slate-700">Descripción (EN)</label>
          <textarea
            name="description_en"
            value={form.description_en}
            onChange={handleChange}
            rows={2}
            className={`w-full mt-1 px-3.5 py-2 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#9C7696] ${
              errors.description_en ? "border-red-400 bg-red-50/40" : "border-gray-300"
            }`}
          />
          {errors.description_en && <p className="text-red-500 text-xs mt-1">{errors.description_en}</p>}
        </div>

        <div>
          <label className="text-xs font-medium text-slate-700">Categoría</label>
          <input
            type="text"
            name="category"
            value={form.category}
            onChange={handleChange}
            className={`w-full mt-1 px-3.5 py-2 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#9C7696] ${
              errors.category ? "border-red-400 bg-red-50/40" : "border-gray-300"
            }`}
          />
          {errors.category && <p className="text-red-500 text-xs mt-1">{errors.category}</p>}
        </div>

        <div>
          <label className="text-xs font-medium text-slate-700">Precio (COP)</label>
          <input
            type="number"
            name="price"
            min={100}
            value={form.price}
            onChange={handleChange}
            className={`w-full mt-1 px-3.5 py-2 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#9C7696] ${
              errors.price ? "border-red-400 bg-red-50/40" : "border-gray-300"
            }`}
          />
          {errors.price && <p className="text-red-500 text-xs mt-1">{errors.price}</p>}
        </div>

        <div>
          <label className="text-xs font-medium text-slate-700">Etiqueta (ES, opcional)</label>
          <input
            type="text"
            name="label_es"
            value={form.label_es}
            onChange={handleChange}
            placeholder="¡Destacado!"
            className="w-full mt-1 px-3.5 py-2 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#9C7696]"
          />
        </div>

        <div>
          <label className="text-xs font-medium text-slate-700">Etiqueta (EN, opcional)</label>
          <input
            type="text"
            name="label_en"
            value={form.label_en}
            onChange={handleChange}
            placeholder="Featured!"
            className="w-full mt-1 px-3.5 py-2 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#9C7696]"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="text-xs font-medium text-slate-700">URL de Imagen</label>
          <input
            type="url"
            name="image"
            value={form.image}
            onChange={handleChange}
            className={`w-full mt-1 px-3.5 py-2 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#9C7696] ${
              errors.image ? "border-red-400 bg-red-50/40" : "border-gray-300"
            }`}
          />
          {errors.image && <p className="text-red-500 text-xs mt-1">{errors.image}</p>}
        </div>

        <div className="sm:col-span-2 flex flex-wrap items-center gap-6 pt-1">
          <label className="flex items-center gap-2 text-sm cursor-pointer">
            <input
              type="checkbox"
              name="available"
              checked={form.available}
              onChange={handleChange}
              className="accent-[#9C7696]"
            />
            Disponible para la venta
          </label>

          <label className="flex items-center gap-2 text-sm cursor-pointer">
            <input
              type="checkbox"
              name="featured"
              checked={form.featured}
              onChange={handleChange}
              className="accent-[#9C7696]"
            />
            Destacado en Home
          </label>
        </div>

        <div className="sm:col-span-2 flex justify-end gap-3 mt-3 pt-3 border-t border-[#EAD9D5]/60">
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
            {dish ? "Guardar cambios" : "Crear plato"}
          </button>
        </div>
      </form>
    </ModalBase>
  );
}
