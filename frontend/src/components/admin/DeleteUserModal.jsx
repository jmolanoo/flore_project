import ModalBase from "./ModalBase";

export default function DeleteUserModal({ user, onConfirm, onCancel }) {
  return (
    <ModalBase onClose={onCancel}>
      <h2 className="text-xl font-semibold text-[#9C7696] mb-4">
        ¿Eliminar usuario?
      </h2>

      <p className="text-sm text-slate-600 mb-6">
        Estás a punto de eliminar al usuario <strong>{user.username}</strong>.
        Esta acción no se puede deshacer.
      </p>

      <div className="flex justify-end gap-3">
        <button
          className="px-4 py-2 bg-gray-300 rounded-md"
          onClick={onCancel}
        >
          Cancelar
        </button>

        <button
          className="px-4 py-2 bg-red-500 text-white rounded-md"
          onClick={() => onConfirm(user._id)}
        >
          Eliminar
        </button>
      </div>
    </ModalBase>
  );
}
