import ModalBase from "../common/ModalBase";

export default function DeleteTableModal({ table, onConfirm, onCancel }) {
  if (!table) return null;

  return (
    <ModalBase
      onClose={onCancel}
      title="Eliminar mesa"
      subtitle={`Mesa #${table.number}`}
      icon={
        <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      }
    >
      <p className="text-sm text-slate-600 mb-6">
        ¿Estás seguro que quieres eliminar la mesa <strong>#{table.number}</strong>? Esta acción no se puede deshacer.
      </p>

      <div className="flex justify-end gap-3 pt-2 border-t border-[#EAD9D5]/60">
        <button
          type="button"
          className="cursor-pointer px-4 py-2.5 bg-gray-100 text-slate-700 rounded-xl hover:bg-gray-200 text-sm font-medium transition"
          onClick={onCancel}
        >
          Cancelar
        </button>
        <button
          type="button"
          className="cursor-pointer px-5 py-2.5 bg-red-600 text-white rounded-xl hover:bg-red-700 text-sm font-semibold transition"
          onClick={() => onConfirm(table._id)}
        >
          Eliminar
        </button>
      </div>
    </ModalBase>
  );
}
